import type { Sponsor } from '../api/sponsors'
import styles from './SponsorLogo.module.css'

// The sponsor's logo, or the board's dashed "LOGO" box while there is none.
// The name is always written next to it, so the logo is decorative.
export function SponsorLogo({
  sponsor,
  onDark = false,
}: {
  sponsor: Sponsor
  onDark?: boolean
}) {
  if (sponsor.logoUrl) {
    return <img className={styles.logo} src={sponsor.logoUrl} alt="" />
  }

  return (
    <span
      className={onDark ? `${styles.empty} ${styles.onDark}` : styles.empty}
      aria-hidden="true"
    >
      LOGO
    </span>
  )
}
