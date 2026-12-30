// Shaped like POST /auth/login in the Site API doc (always product "SITE").
// The answers below are fake. When the real API is connected, only the
// inside of signIn changes: the types and the pages stay the same.

export type Tokens = {
  idToken: string
  accessToken: string
  refreshToken: string
  expiresIn: number // seconds the access token lives (3600)
  tokenType: 'Bearer'
}

// The doc shows agencyName and organizationCode, "+ the rest of the be.me
// profile". We keep only what the web app uses so far.
export type Profile = {
  id: string
  email: string
  firstName: string
  lastName: string
  agencyName: string | null
  organizationCode: string | null // the agency's ORI, null until be. sets one
}

// allowed: false = the officer is real but can't open Site (no agency or no
// seat). The doc says "show the reason"; the field name is our guess.
export type Access = { allowed: true } | { allowed: false; reason: string }

export type SignedIn = {
  totpRequired: false
  tokens: Tokens
  profile: Profile
  access: Access
  session: { endsAt: string } // 11 hours after sign-in, set by the server
  serverTimeMs: number
}

// The agency wants a 6-digit code before tokens are given.
export type TotpRequired = {
  totpRequired: true
  challengeToken: string
  serverTimeMs: number
}

export type LoginResponse = SignedIn | TotpRequired

// The API answers errors as { statusCode, error, message, code? }.
export class ApiError extends Error {
  status: number
  code: string | undefined

  constructor(status: number, message: string, code?: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

const SESSION_HOURS = 11

type FakeAccount = {
  password: string
  profile: Profile
  access: Access
}

const FAKE_ACCOUNTS: FakeAccount[] = [
  {
    password: 'fake-password',
    profile: {
      id: 'fake-officer-1',
      email: 'j.ramos@example.gov',
      firstName: 'Jordan',
      lastName: 'Ramos',
      agencyName: 'Phoenix Police Department',
      organizationCode: 'AZ0072300',
    },
    access: { allowed: true },
  },
  {
    // Signs in, but the agency has no Sherlock Site seat.
    password: 'fake-password',
    profile: {
      id: 'fake-officer-2',
      email: 'no.seat@example.gov',
      firstName: 'Casey',
      lastName: 'Lee',
      agencyName: 'Riverside PD',
      organizationCode: null,
    },
    access: {
      allowed: false,
      reason: "Your agency doesn't have Sherlock Site yet.",
    },
  },
]

export async function signIn(
  email: string,
  password: string,
): Promise<LoginResponse> {
  // Real version: POST /auth/login with { email, password, product: 'SITE' }.
  await new Promise((resolve) => setTimeout(resolve, 800))

  const account = FAKE_ACCOUNTS.find(
    (a) => a.profile.email === email.trim().toLowerCase(),
  )

  // The server never says which part was wrong (no account guessing).
  if (!account || account.password !== password) {
    throw new ApiError(401, "That email and password don't match.")
  }

  const now = Date.now()
  return {
    totpRequired: false,
    tokens: {
      idToken: 'fake-id-token',
      accessToken: 'fake-access-token',
      refreshToken: 'fake-refresh-token',
      expiresIn: 3600,
      tokenType: 'Bearer',
    },
    profile: account.profile,
    access: account.access,
    session: {
      endsAt: new Date(now + SESSION_HOURS * 60 * 60 * 1000).toISOString(),
    },
    serverTimeMs: now,
  }
}
