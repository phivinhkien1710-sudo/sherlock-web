export function SignInForm() {
    return (
        <form>
            <h1>Sign in</h1>
            <div>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" autoComplete="username" />
            </div>

            <div>
                <label htmlFor="password">Password</label>
                <input type="password" id="password" autoComplete="current-password" />
            </div>

            <div>
                <input id="remember" type="checkbox" />
                <label htmlFor="remember">Remember me</label>
                <a href="#">Forgot password?</a>
            </div>

            <button type="submit">Sign in</button>

            <p>
                Restricted system. Authorized use only. Your activity is auditable by your agency. <a href="#">Notice</a>
            </p>

            <p>
                New to Sherlock? <a href="#">Request access</a>
            </p>
        </form>
    )
}