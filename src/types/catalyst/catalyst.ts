import { z } from 'zod'

/**
 * Runtime schema matching the minimal fields returned by Catalyst auth checks.
 */
export const catalystAuthContentSchema = z.object({
  user_id: z.string().min(1).optional().nullable(),
})

export type CatalystAuthContent = z.infer<typeof catalystAuthContentSchema>

/**
 * Runtime schema describing the project user shape returned by Catalyst.
 */
export const catalystUserSchema = z.object({
  user_id: z.string().min(1),
  email_id: z.string().email().optional().nullable(),
  first_name: z.string().optional().nullable(),
  last_name: z.string().optional().nullable(),
  display_name: z.string().optional().nullable(),
  role_details: z
    .object({ role_id: z.string(), role_name: z.string() })
    .optional(),
  status: z.string().optional().nullable(),
  is_confirmed: z.boolean().nullable(),
  org_id: z.string().optional().nullable(),
  locale: z.string().optional().nullable(),
  time_zone: z.string().optional().nullable(),
})

export type CatalystUser = z.infer<typeof catalystUserSchema>

/**
 * Runtime schema describing the bucket shape returned by Catalyst.
 */
export const catalystBucketSchema = z.object({
  bucket_name: z.string(),
  // Add other fields as needed
})

export type CatalystBucket = z.infer<typeof catalystBucketSchema>

/**
 * Minimal surface of the Catalyst Auth API used by the app.
 */
export interface CatalystJwtPayload {
  client_id: string
  scopes: string
  jwt_token: string
}

export interface CatalystAuthAPI {
  isUserAuthenticated: () => Promise<{ content: CatalystAuthContent }>
  signOut: (redirectUrl: string) => Promise<void>
  signinWithJwt: (cb: () => Promise<CatalystJwtPayload>) => Promise<void>
  generateAuthToken: () => Promise<{
    access_token: string
    expires_in?: number
    token_type?: string
  }>
}

/**
 * Minimal surface of the Catalyst User Management API used by the app.
 */
export interface CatalystUserManagementAPI {
  getCurrentProjectUser: () => Promise<{ content: CatalystUser }>
}

/**
 * Minimal surface of the Catalyst Data Store API used by the app.
 */
export interface CatalystDataStoreAPI {
  tableId: (tableId: string) => CatalystDataStoreTable
}

export interface CatalystDataStoreTable {
  addRow: (rows: Record<string, unknown>[]) => Promise<unknown>
  getPagedRows: (
    params?: CatalystPagedRowsParams
  ) => Promise<CatalystPagedRowsResponse>
  rowId: (rowId: string) => CatalystDataStoreRow
  updateRow: (data: Array<Record<string, unknown>>) => Promise<unknown>
}

export interface CatalystDataStoreRow {
  delete: () => Promise<unknown>
  // Some SDK endpoints return the row directly; some return { content: row }.
  // Allow both shapes and null when not found.
  get?: () => Promise<
    Record<string, unknown> | { content: Record<string, unknown> } | null
  >
}

export interface CatalystPagedRowsResponse {
  content: Record<string, unknown>[]
  more_records?: boolean
  next_token?: string
}

export interface CatalystPagedRowsParams {
  max_rows?: number
  next_token?: string
}

/**
 * Minimal surface of the Catalyst Stratus Bucket API used by the app.
 */
export interface CatalystStratusBucket {
  listPagedObjects: (
    options?: Record<string, unknown>
  ) => Promise<Record<string, unknown>>
  putObject: (
    key: string,
    file: File,
    options?: Record<string, unknown>,
    progressCb?: (progress: { loaded: number; total: number }) => void
  ) => Promise<{ start: () => Promise<unknown>; abort: () => Promise<unknown> }>
}

/**
 * Minimal surface of the Catalyst Stratus API used by the app.
 */
export interface CatalystStratusAPI {
  bucket: (bucketName: string) => CatalystStratusBucket
}

/**
 * Minimal surface of the Catalyst ZCQL API used by the app.
 */
export interface CatalystZCQLAPI {
  executeQuery: (
    query: string
  ) => Promise<{ content: Record<string, unknown>[] }>
}

/**
 * Narrowed Catalyst SDK contract used via wrappers.
 */
export interface CatalystSDK {
  auth: CatalystAuthAPI
  userManagement: CatalystUserManagementAPI
  table: CatalystDataStoreAPI
  stratus: CatalystStratusAPI
  ZCatalystQL: CatalystZCQLAPI
}

declare global {
  interface Window {
    catalyst?: CatalystSDK
  }
}

export type { CatalystSDK as CatalystClient }
