import type { CatalystSDK } from '@/types/catalyst/catalyst'

let cachedClient: CatalystSDK | null = null

/**
 * Returns the Catalyst SDK instance from the browser global.
 * Throws a descriptive error when the SDK is not yet loaded.
 */
export function getCatalyst(): CatalystSDK {
  if (cachedClient) return cachedClient

  if (typeof window === 'undefined' || !window.catalyst) {
    throw new Error('Catalyst SDK is not available on the window object')
  }

  cachedClient = window.catalyst
  return cachedClient!
}

/** @deprecated Use getCatalyst instead - async version not needed since SDK loads sync */
export const getCatalystAsync = getCatalyst
