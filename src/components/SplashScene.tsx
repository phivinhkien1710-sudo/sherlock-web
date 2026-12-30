import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { sponsorsAreOn, type Sponsor } from '../api/sponsors'
import { Orb } from './Orb'
import { SponsorLogo } from './SponsorLogo'
import styles from './SplashScene.module.css'

// Where the orb was on the sign-in page when the officer signed in.
export type OrbStart = {
  x: number // center, in pixels from the left of the window
  y: number // center, in pixels from the top of the window
  size: number
  angle: number // its swing angle at that moment, in degrees
}

// Each word starts as just its first letter (S I T E), then opens up.
const TAGLINE = [
  { initial: 'S', rest: 'ensory ' },
  { initial: 'I', rest: 'ntelligence ' },
  { initial: 'T', rest: 'o ' },
  { initial: '', rest: 'the ' },
  { initial: 'E', rest: 'dge' },
]

// Rob's timeline, counted from the moment sign-in succeeds (27 Dec 2026)
const ORB_FLIGHT_MS = 900
const FADE_START_MS = 5000
const FADE_END_MS = 5600

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function SplashScene({
  orbFrom,
  sponsor,
}: {
  orbFrom?: OrbStart
  sponsor?: Sponsor // the first in the list, so a premier one if any
}) {
  const navigate = useNavigate()
  const [isLeaving, setIsLeaving] = useState(false)
  const flyRef = useRef<HTMLSpanElement>(null)

  // Fly the orb from its sign-in spot to the i. We measure where it ends up,
  // then play a movement from the start spot back to there.
  useLayoutEffect(() => {
    const orb = flyRef.current
    if (!orbFrom || !orb || prefersReducedMotion()) return

    const end = orb.getBoundingClientRect()
    const dx = orbFrom.x - (end.left + end.width / 2)
    const dy = orbFrom.y - (end.top + end.height / 2)
    const scale = orbFrom.size / end.width

    const flight = orb.animate(
      [
        {
          transform: `translate(${dx}px, ${dy}px) scale(${scale}) rotate(${orbFrom.angle}deg)`,
        },
        { transform: 'none' },
      ],
      {
        duration: ORB_FLIGHT_MS,
        easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
        fill: 'backwards',
      },
    )

    // Cleanup: stop the flight if the scene goes away (or React re-runs this)
    return () => flight.cancel()
  }, [orbFrom])

  useEffect(() => {
    const fadeTimer = setTimeout(() => setIsLeaving(true), FADE_START_MS)
    const leaveTimer = setTimeout(
      () => navigate('/yard', { replace: true }),
      FADE_END_MS,
    )

    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(leaveTimer)
    }
  }, [navigate])

  return (
    <div
      className={isLeaving ? `${styles.scene} ${styles.leaving}` : styles.scene}
    >
      <div className={styles.lockup}>
        <h1 className={styles.wordmark} aria-label="site">
          s
          <span className={styles.i}>
            ı
            <span className={styles.dot}>
              <span
                ref={flyRef}
                className={
                  orbFrom ? styles.fly : `${styles.fly} ${styles.arrive}`
                }
              >
                <span className={styles.bounce}>
                  <Orb />
                </span>
              </span>
            </span>
          </span>
          te
        </h1>

        <p className={styles.tagline}>
          {TAGLINE.map((word) => (
            <span key={word.rest}>
              <span className={styles.initial}>{word.initial}</span>
              <span className={styles.rest}>
                <span className={styles.restText}>{word.rest}</span>
              </span>
            </span>
          ))}
        </p>
      </div>

      {sponsorsAreOn() && (
        <div className={styles.sponsor}>
          {sponsor && (
            <>
              <p className={styles.sponsorHeading}>Sponsored by</p>
              <SponsorLogo sponsor={sponsor} onDark />
              <p className={styles.sponsorName}>{sponsor.name}</p>
            </>
          )}
        </div>
      )}
    </div>
  )
}
