// Sponsors for the sign-in rail and the splash line (SS-531).
// Rob, 27 Dec 2026: sponsors come from the shared sponsor list, never
// hard-coded in a page, and stay hidden until sponsors are live.
// The Site API doc has no sponsor endpoint yet, so this list is fake.

export type Sponsor = {
  id: string
  name: string
  line: string // one line from the sponsor
  logoUrl: string | null
  premier: boolean
}

// Off until sponsors are live. Turn on for a build with VITE_SPONSORS=on,
// or while developing by adding ?sponsors=on to the address.
export function sponsorsAreOn() {
  if (import.meta.env.VITE_SPONSORS === 'on') return true
  return (
    import.meta.env.DEV &&
    new URLSearchParams(window.location.search).get('sponsors') === 'on'
  )
}

// The board's placeholders, until the real list exists
const FAKE_SPONSORS: Sponsor[] = [
  {
    id: 'fake-2',
    name: '[Sponsor name]',
    line: '[One line from the sponsor]',
    logoUrl: null,
    premier: false,
  },
  {
    id: 'fake-1',
    name: '[Premier sponsor]',
    line: '[One line from the sponsor]',
    logoUrl: null,
    premier: true,
  },
  {
    id: 'fake-3',
    name: '[Sponsor name]',
    line: '[One line from the sponsor]',
    logoUrl: null,
    premier: false,
  },
  {
    id: 'fake-4',
    name: '[Sponsor name]',
    line: '[One line from the sponsor]',
    logoUrl: null,
    premier: false,
  },
  {
    id: 'fake-5',
    name: '[Sponsor name]',
    line: '[One line from the sponsor]',
    logoUrl: null,
    premier: false,
  },
  {
    id: 'fake-6',
    name: '[Sponsor name]',
    line: '[One line from the sponsor]',
    logoUrl: null,
    premier: false,
  },
]

// Premier sponsors first. Empty while sponsors are off.
export async function getSponsors(): Promise<Sponsor[]> {
  if (!sponsorsAreOn()) return []
  await new Promise((resolve) => setTimeout(resolve, 300))

  return [...FAKE_SPONSORS].sort(
    (a, b) => Number(b.premier) - Number(a.premier),
  )
}
