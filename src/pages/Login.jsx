import { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { auth } from '../firebase/config'
import { getFirebaseErrorMessage } from '../utils/firebaseErrors'
import './Auth.css'

function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const registered = location.state?.registered
  const [email, setEmail] = useState(location.state?.email ?? '')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage({ type: '', text: '' })
    setLoading(true)

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password,
      )

      console.log('Login success', {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
      })

      navigate('/dashboard', { replace: true })
    } catch (err) {
      console.log('Login error', err)

      setMessage({
        type: 'error',
        text: getFirebaseErrorMessage(err, 'Sign in failed. Please try again.'),
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth">
      <div className="auth__bg" aria-hidden="true">
        <div className="auth__glow" />
      </div>

      <div className="auth__card">
        <div className="auth__header">
          <Link to="/" className="auth__brand">
            <span className="auth__logo" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none">
                <path
                  d="M16 2L4 8v8c0 7.2 5.1 13.9 12 15.5C23 29.9 28 23.2 28 16V8L16 2z"
                  fill="url(#auth-shield)"
                />
                <defs>
                  <linearGradient id="auth-shield" x1="4" y1="2" x2="28" y2="26">
                    <stop stopColor="#06b6d4" />
                    <stop offset="1" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            Rakshak
          </Link>
          <h1 className="auth__title">Welcome back</h1>
          <p className="auth__subtitle">Sign in to your security dashboard</p>
        </div>

        {registered && !message.text && (
          <div className="auth__alert auth__alert--success" role="status">
            Account created. Sign in with your email and password.
          </div>
        )}

        {message.text && (
          <div
            className={`auth__alert auth__alert--${message.type}`}
            role="alert"
          >
            {message.text}
          </div>
        )}

        <form className="auth__form" onSubmit={handleSubmit}>
          <div className="auth__field">
            <label htmlFor="login-email">Work email</label>
            <input
              id="login-email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@hospital.org"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (message.text) setMessage({ type: '', text: '' })
              }}
              disabled={loading}
              required
            />
          </div>

          <div className="auth__field">
            <div className="auth__label-row">
              <label htmlFor="login-password">Password</label>
              <a href="#" className="auth__link">Forgot password?</a>
            </div>
            <input
              id="login-password"
              type="password"
              name="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                if (message.text) setMessage({ type: '', text: '' })
              }}
              disabled={loading}
              required
            />
          </div>

          <label className="auth__checkbox">
            <input type="checkbox" name="remember" disabled={loading} />
            <span>Keep me signed in on this device</span>
          </label>

          <button type="submit" className="auth__submit" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="auth__footer">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="auth__link auth__link--bold">
            Register your organization
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login
