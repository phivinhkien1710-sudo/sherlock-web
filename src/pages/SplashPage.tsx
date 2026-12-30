import { SplashScene } from '../components/SplashScene'
import { useSponsors } from '../hooks/useSponsors'

// /splash opened directly (for example from the marketing page):
// the same splash, with the orb appearing at the i instead of flying in.
export function SplashPage() {
  const sponsors = useSponsors()
  return <SplashScene sponsor={sponsors[0]} />
}
