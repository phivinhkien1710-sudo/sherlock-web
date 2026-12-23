import styles from './SignInForm.module.css'

export function SignInForm() {
  return (
    <form className={styles.card}>
      <h1 className={styles.title}>Sign in</h1>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="email">
          Email
        </label>
        <input
          className={styles.input}
          id="email"
          type="email"
          autoComplete="username"
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="password">
          Password
        </label>
        <input
          className={styles.input}
          id="password"
          type="password"
          autoComplete="current-password"
        />
      </div>

      <div className={styles.row}>
        <input className={styles.checkbox} id="remember" type="checkbox" />
        <label htmlFor="remember">Remember me</label>
        <a className={styles.forgot} href="#">
          Forgot password?
        </a>
      </div>

      <button className={styles.button} type="submit">
        Sign in
      </button>

      <p className={styles.notice}>
        Restricted system. Authorized use only. Your activity is auditable by
        your agency. <a href="#">Notice</a>
      </p>

      <p className={styles.access}>
        New to Sherlock? <a href="#">Request access</a>
      </p>
    </form>
  )
}