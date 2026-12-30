import type { Profile, SignedIn, Tokens } from './auth'

// Who is signed in, kept in memory only: a page reload signs you out.
// Where tokens should live for real (memory, storage, cookie) is a
// security choice to make with the backend team before the real sign-in.

export type Session = {
  tokens: Tokens
  profile: Profile
  endsAt: string // from the server; use it for "your session is ending"
}

let current: Session | null = null

export function startSession(result: SignedIn) {
  current = {
    tokens: result.tokens,
    profile: result.profile,
    endsAt: result.session.endsAt,
  }
}

export function getSession(): Session | null {
  return current
}

export function endSession() {
  current = null
}
