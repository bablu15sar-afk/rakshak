import { useState } from 'react'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import { Link, useNavigate } from 'react-router-dom'
import { auth, db } from '../firebase/config'
import { getFirebaseErrorMessage } from '../utils/firebaseErrors'
import './Auth.css'

function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    orgName: '',
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  const update = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (message.text) setMessage({ type: '', text: '' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage({ type: '', text: '' })

    if (form.password !== form.confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match.' })
      return
    }

    setLoading(true)

    try {
      const email = form.email.trim()
      const { user } = await createUserWithEmailAndPassword(auth, email, form.password)

      await setDoc(doc(db, 'users', user.uid), {
        fullName: form.fullName.trim(),
        email,
        organizationName: form.orgName.trim(),
        role: 'user',
      })

      setMessage({
        type: 'success',
        text: 'Account created successfully. Redirecting to sign in…',
      })

      setTimeout(() => {
        navigate('/login', { state: { registered: true, email } })
      }, 1500)
    } catch (err) {
      setMessage({
        type: 'error',
        text: getFirebaseErrorMessage(err, 'Registration failed. Please try again.'),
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

      <div className="auth__card auth__card--wide">
        <div className="auth__header">
          <Link to="/" className="auth__brand">
            <span className="auth__logo" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none">
                <path
                  d="M16 2L4 8v8c0 7.2 5.1 13.9 12 15.5C23 29.9 28 23.2 28 16V8L16 2z"
                  fill="url(#reg-shield)"
                />
                <defs>
                  <linearGradient id="reg-shield" x1="4" y1="2" x2="28" y2="26">
                    <stop stopColor="#06b6d4" />
                    <stop offset="1" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            Rakshak
          </Link>
          <h1 className="auth__title">Create your account</h1>
          <p className="auth__subtitle">
            Register your hospital or health system to get started
          </p>
        </div>

        {message.text && (
          <div
            className={`auth__alert auth__alert--${message.type}`}
            role={message.type === 'error' ? 'alert' : 'status'}
          >
            {message.text}
          </div>
        )}

        <form className="auth__form" onSubmit={handleSubmit}>
          <div className="auth__field">
            <label htmlFor="reg-org">Organization name</label>
            <input
              id="reg-org"
              type="text"
              name="organization"
              placeholder="Metro General Hospital"
              value={form.orgName}
              onChange={update('orgName')}
              disabled={loading}
              required
            />
          </div>

          <div className="auth__row">
            <div className="auth__field">
              <label htmlFor="reg-name">Full name</label>
              <input
                id="reg-name"
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Dr. Jane Smith"
                value={form.fullName}
                onChange={update('fullName')}
                disabled={loading}
                required
              />
            </div>

            <div className="auth__field">
              <label htmlFor="reg-email">Work email</label>
              <input
                id="reg-email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@hospital.org"
                value={form.email}
                onChange={update('email')}
                disabled={loading}
                required
              />
            </div>
          </div>

          <div className="auth__row">
            <div className="auth__field">
              <label htmlFor="reg-password">Password</label>
              <input
                id="reg-password"
                type="password"
                name="password"
                autoComplete="new-password"
                placeholder="Min. 12 characters"
                value={form.password}
                onChange={update('password')}
                minLength={12}
                disabled={loading}
                required
              />
            </div>

            <div className="auth__field">
              <label htmlFor="reg-confirm">Confirm password</label>
              <input
                id="reg-confirm"
                type="password"
                name="confirmPassword"
                autoComplete="new-password"
                placeholder="••••••••"
                value={form.confirmPassword}
                onChange={update('confirmPassword')}
                disabled={loading}
                required
              />
            </div>
          </div>

          <label className="auth__checkbox">
            <input type="checkbox" name="terms" disabled={loading} required />
            <span>
              I agree to the{' '}
              <a href="#" className="auth__link">Terms of Service</a> and{' '}
              <a href="#" className="auth__link">Privacy Policy</a>, including
              HIPAA Business Associate requirements
            </span>
          </label>

          <button type="submit" className="auth__submit" disabled={loading}>
            {loading ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className="auth__footer">
          Already have an account?{' '}
          <Link to="/login" className="auth__link auth__link--bold">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Register
