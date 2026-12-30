import type { Sponsor } from '../api/sponsors'
import { SponsorLogo } from './SponsorLogo'
import styles from './SponsorRail.module.css'

// The right-hand rail on the web sign-in (SS-531, Kit board "Site · Web
// sign-in"). Shows as many whole cards as fit the height, premier first.
export function SponsorRail({ sponsors }: { sponsors: Sponsor[] }) {
  return (
    <aside className={styles.rail} aria-labelledby="sponsored-by">
      <h2 className={styles.heading} id="sponsored-by">
        Sponsored by
      </h2>

      <ul className={styles.list}>
        {sponsors.map((sponsor) => (
          <li key={sponsor.id} className={styles.card}>
            <SponsorLogo sponsor={sponsor} />
            <div className={styles.text}>
              {sponsor.premier && (
                <span className={styles.badge}>Premier sponsor</span>
              )}
              <span className={styles.name}>{sponsor.name}</span>
              <span className={styles.line}>{sponsor.line}</span>
            </div>
          </li>
        ))}
      </ul>

      <a className={styles.how} href="#">
        How sponsorship works
      </a>
    </aside>
  )
}
