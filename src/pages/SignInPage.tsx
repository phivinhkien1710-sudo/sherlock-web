import { SignInForm } from '../components/SignInForm'
import styles from './SignInPage.module.css'
import { Orb } from '../components/Orb'

export function SignInPage() {
  return (
    <main className={styles.page}>
      <div className={styles.orb}>
        <Orb />
      </div>
      <SignInForm />
      <footer className={styles.footer}>
        <a href="#">Privacy Policy</a>
        <span aria-hidden="true">·</span>
        <a href="#">Terms of Use</a>
      </footer>
    </main>
  )
}
