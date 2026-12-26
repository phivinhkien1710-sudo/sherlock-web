import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { Orb } from '../components/Orb'
import styles from './SplashPage.module.css'

// Each word starts as just its first letter (S I T E), then opens up.
const TAGLINE = [
  { initial: 'S', rest: 'ensory ' },
  { initial: 'I', rest: 'ntelligence ' },
  { initial: 'T', rest: 'o ' },
  { initial: '', rest: 'the ' },
  { initial: 'E', rest: 'dge' },
]

const HOLD_MS = 4000
const FADE_MS = 500

export function SplashPage() {
  const navigate = useNavigate()
  const [isLeaving, setIsLeaving] = useState(false)

  useEffect(() => {
    const fadeTimer = setTimeout(() => setIsLeaving(true), HOLD_MS)
    const leaveTimer = setTimeout(
      () => navigate('/yard', { replace: true }),
      HOLD_MS + FADE_MS,
    )

    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(leaveTimer)
    }
  }, [navigate])

  return (
    <main
      className={isLeaving ? `${styles.page} ${styles.leaving}` : styles.page}
    >
      <h1 className={styles.wordmark} aria-label="site">
        s
        <span className={styles.i}>
          ı
          <span className={styles.dot}>
            <Orb />
          </span>
        </span>
        te
      </h1>

      <div className={styles.rule} />

      <p className={styles.tagline}>
        {TAGLINE.map((word) => (
          <span
            key={word.rest}
            className={word.initial ? undefined : styles.muted}
          >
            <span className={styles.initial}>{word.initial}</span>
            <span className={styles.rest}>
              <span className={styles.restText}>{word.rest}</span>
            </span>
          </span>
        ))}
      </p>
    </main>
  )
}
