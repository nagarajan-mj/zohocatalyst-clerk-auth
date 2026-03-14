import { z } from 'zod'
import {
  catalystAuthContentSchema,
  catalystUserSchema,
  type CatalystAuthContent,
  type CatalystJwtPayload,
  type CatalystUser,
} from '@/types/catalyst/catalyst'
import { getCatalyst } from './client'

const authResponseSchema = z.object({ content: catalystAuthContentSchema })
const userResponseSchema = z.object({ content: catalystUserSchema })

/**
 * Performs the Catalyst SDK auth status check and returns the validated payload.
 */
export async function catalystIsUserAuthenticated(): Promise<CatalystAuthContent> {
  const sdk = getCatalyst()
  const response = await sdk.auth.isUserAuthenticated()
  const parsed = authResponseSchema.safeParse(response)

  if (!parsed.success) {
    throw new Error('Invalid response received from Catalyst auth status check')
  }

  return parsed.data.content
}
/**
 * Performs third-party authentication with the Catalyst SDK.
 * Accepts a callback that is invoked by the SDK to fetch JWT credentials.
 */
export async function catalystSigninWithJwt(
  cb: () => Promise<CatalystJwtPayload>
): Promise<void> {
  const sdk = getCatalyst()
  try {
    await sdk.auth.signinWithJwt(cb)
  } catch (err) {
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.error('[catalystSigninWithJwt] Third-party auth failed', err)
    }
    throw new Error('Invalid response received from Catalyst thirdparty auth')
  }
}

/**
 * Fetches the current project user via the Catalyst SDK and validates the shape.
 */
export async function catalystGetCurrentUser(): Promise<CatalystUser> {
  const sdk = getCatalyst()
  const response = await sdk.userManagement.getCurrentProjectUser()

  const parsed = userResponseSchema.safeParse(response)

  if (!parsed.success) {
    throw new Error('Invalid response received from Catalyst user endpoint')
  }

  return parsed.data.content
}

/**
 * Signs the current user in the Catalyst and redirects to the provided URL.
 * Validates that the redirect URL is a relative path to prevent open-redirect attacks.
 */
export function catalystSignInRedirect(redirectUrl: string) {
  const safeUrl = redirectUrl.startsWith('/') ? redirectUrl : '/'
  window.location.href = `${window.origin}/__catalyst/auth/login?redirect_url=${encodeURIComponent(safeUrl)}`
}

/**
 * Signs the current user out of Catalyst and redirects to the provided URL.
 */
export async function catalystSignOut(redirectUrl: string): Promise<void> {
  const sdk = getCatalyst()
  await sdk.auth.signOut(redirectUrl)
}

// Cross-domain access token management
export interface CatalystAuthToken {
  access_token: string
  expires_in?: number
  token_type?: string
}

class CatalystAuthService {
  private accessToken: string | null = null
  private tokenExpiry: number | null = null

  /**
   * Get a valid access token for Catalyst API calls
   * Generates a new token if current one is expired or missing
   */
  async getAccessToken(): Promise<string> {
    // Check if we have a valid token
    if (this.accessToken && this.tokenExpiry && Date.now() < this.tokenExpiry) {
      return this.accessToken
    }

    try {
      // Generate new token using Catalyst SDK
      const sdk = getCatalyst()
      const res = await sdk.auth.generateAuthToken()
      this.accessToken = res.access_token

      // Set expiry (default to 1 hour if not provided)
      const expiresIn = res.expires_in || 3600
      this.tokenExpiry = Date.now() + expiresIn * 1000

      if (!this.accessToken) {
        throw new Error('No access token received')
      }

      return this.accessToken
    } catch (error) {
      if (import.meta.env.DEV) {
        // eslint-disable-next-line no-console
        console.error('Failed to generate Catalyst access token:', error)
      }
      throw new Error('Authentication failed')
    }
  }

  /**
   * Clear the current token (useful for logout)
   */
  clearToken(): void {
    this.accessToken = null
    this.tokenExpiry = null
  }
}

// Singleton instance
export const catalystAuth = new CatalystAuthService()
