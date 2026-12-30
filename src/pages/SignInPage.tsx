import { useEffect, useRef, useState } from 'react'
import { Orb } from '../components/Orb'
import { SignInForm } from '../components/SignInForm'
import { SplashScene, type OrbStart } from '../components/SplashScene'
import styles from './SignInPage.module.css'

// The orb's current swing angle, read from the browser's running animation
function currentAngle(element: HTMLElement) {
  const transform = getComputedStyle(element).transform
  if (transform === 'none') return 0
  const matrix = new DOMMatrix(transform)
  return (Math.atan2(matrix.b, matrix.a) * 180) / Math.PI
}

const CARD_FADE_MS = 300

export function SignInPage() {
  const orbRef = useRef<HTMLDivElement>(null)
  const [orbStart, setOrbStart] = useState<OrbStart | null>(null)
  const [isCardGone, setIsCardGone] = useState(false)

  // Once the card has faded, take it off the page completely. Chrome can keep
  // drawing a filled password box even when it is invisible.
  useEffect(() => {
    if (!orbStart) return
    const timer = setTimeout(() => setIsCardGone(true), CARD_FADE_MS)
    return () => clearTimeout(timer)
  }, [orbStart])

  // Signed in: note where the orb is, then play the splash on top of this page.
  function handleSignedIn() {
    const orb = orbRef.current
    if (!orb) return

    const box = orb.getBoundingClientRect()
    setOrbStart({
      x: box.left + box.width / 2,
      y: box.top + box.height / 2,
      size: orb.offsetWidth,
      angle: currentAngle(orb),
    })
  }

  return (
    <>
      {!isCardGone && (
        <main
          className={
            orbStart ? `${styles.page} ${styles.leaving}` : styles.page
          }
        >
          <div ref={orbRef} className={styles.orb}>
            <Orb />
          </div>
          <SignInForm onSignedIn={handleSignedIn} />
          <footer className={styles.footer}>
            <a href="#">Privacy Policy</a>
            <span aria-hidden="true">·</span>
            <a href="#">Terms of Use</a>
          </footer>
        </main>
      )}

      {orbStart && <SplashScene orbFrom={orbStart} />}
    </>
  )
}
