import { useEffect, useState } from 'react'
import { getSponsors, type Sponsor } from '../api/sponsors'

// Loads the sponsor list once. Gives an empty list while loading, if the
// list fails, and while sponsors are off: then nothing sponsor-related shows.
export function useSponsors() {
  const [sponsors, setSponsors] = useState<Sponsor[]>([])

  useEffect(() => {
    let isCurrent = true
    getSponsors()
      .then((list) => {
        if (isCurrent) setSponsors(list)
      })
      .catch(() => {
        // No sponsors is fine: the page works without them.
      })
    return () => {
      isCurrent = false
    }
  }, [])

  return sponsors
}
