import { useState, type SubmitEvent } from 'react'
import { signIn } from '../api/auth'
import { startSession } from '../api/session'
import { EyeIcon, ShieldIcon } from './Icons'
import styles from './SignInForm.module.css'

// The page decides what happens after sign-in (it plays the splash).
export function SignInForm({ onSignedIn }: { onSignedIn: () => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const result = await signIn(email, password)

      if (result.totpRequired) {
        // No code screen on the web yet (not on the Kit board).
        setError(
          "This account needs a sign-in code. That isn't on the web yet.",
        )
      } else if (!result.access.allowed) {
        // Signed in, but not let into Site: show why and stop.
        setError(result.access.reason)
      } else {
        startSession(result)
        onSignedIn()
        return
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    }
    setIsSubmitting(false)
  }

  return (
    <form className={styles.card} onSubmit={handleSubmit}>
      <div className={styles.header}>
        <h1 className={styles.title}>Sign in</h1>
        <p className={styles.subtitle}>
          One be.me account for every Sherlock app.
        </p>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="email">
          Work email
        </label>
        <input
          className={styles.input}
          id="email"
          type="email"
          autoComplete="username"
          placeholder="name@agency.gov"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="password">
          Password
        </label>
        <div className={styles.passwordBox}>
          <input
            className={styles.input}
            id="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <button
            className={styles.eye}
            type="button"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowPassword(!showPassword)}
          >
            <EyeIcon crossed={showPassword} />
          </button>
        </div>
      </div>

      <div className={styles.row}>
        <input
          className={styles.checkbox}
          id="remember"
          type="checkbox"
          checked={remember}
          onChange={(event) => setRemember(event.target.checked)}
        />
        <label htmlFor="remember">Remember me</label>
        <a className={styles.link} href="#">
          Forgot password?
        </a>
      </div>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <button className={styles.button} type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Signing in…' : 'Sign in'}
      </button>

      <p className={styles.notice}>
        <ShieldIcon />
        <span>
          Restricted system. Authorized use only. Your activity is auditable by
          your agency or organization. <a href="#">Read the notice</a>
        </span>
      </p>

      <a className={`${styles.link} ${styles.create}`} href="#">
        Create a free account
      </a>

      <p className={styles.createdBy}>
        Created by <span className={styles.studio}>be. studios</span>
      </p>
    </form>
  )
}
