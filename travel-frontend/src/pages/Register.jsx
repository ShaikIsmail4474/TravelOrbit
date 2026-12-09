
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

import {
  ArrowRight,
  Eye,
  EyeOff,
  Plane,
  MapPin,
  Compass,
  ShieldCheck,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'

import api from '../services/api'
import './Register.css'

function Register() {

  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const passwordsMatch =
    confirmPassword.length > 0 &&
    password === confirmPassword

  const passwordsDoNotMatch =
    confirmPassword.length > 0 &&
    password !== confirmPassword

  const handleRegister = async (e) => {

    e.preventDefault()

    setMessage('')

    if (password !== confirmPassword) {
      setMessage('Passwords do not match')
      return
    }

    setLoading(true)

    try {

      const response = await api.post(
        '/auth/register',
        {
          name,
          email,
          password
        }
      )

      console.log('Registration response:', response.data)

      setMessage(
        'Registration successful! Redirecting to sign in...'
      )

      setTimeout(() => {
        navigate('/login')
      }, 1500)

    } catch (error) {

      console.error('Registration failed:', error)

      if (error.response?.status === 409) {

        setMessage('Email already exists')

      } else if (error.response?.data?.message) {

        setMessage(error.response.data.message)

      } else {

        setMessage('Unable to register. Please try again.')

      }

      setLoading(false)
    }
  }

  return (

    <div className="register-page">

      <div className="register-container">

        {/* LEFT SIDE - TRAVEL INTRODUCTION */}

        <div className="register-info">

          <div className="register-info-overlay"></div>

          <div className="register-info-content">

            <Link to="/" className="register-brand">
              Travel<span>Orbit</span>
              <Plane size={24} />
            </Link>

            <div className="register-welcome">

              <span className="register-tagline">
                <span></span>
                YOUR JOURNEY STARTS HERE
              </span>

              <h1>
                Start your next
                <br />
                <span>adventure</span>
                <br />
                today.
              </h1>

              <p>
                Create your account and discover beautiful destinations,
                exciting travel packages, and unforgettable experiences.
                Your next adventure begins with TravelOrbit.
              </p>

            </div>

            {/* FEATURES */}

            <div className="register-features">

              <div className="register-feature">

                <div className="register-feature-icon">
                  <MapPin size={21} />
                </div>

                <div>
                  <strong>Explore Destinations</strong>
                  <small>Discover amazing places around the world.</small>
                </div>

              </div>

              <div className="register-feature">

                <div className="register-feature-icon">
                  <Compass size={21} />
                </div>

                <div>
                  <strong>Plan Your Journey</strong>
                  <small>Find travel packages made for you.</small>
                </div>

              </div>

              <div className="register-feature">

                <div className="register-feature-icon">
                  <ShieldCheck size={21} />
                </div>

                <div>
                  <strong>Create Memories</strong>
                  <small>Make every journey special.</small>
                </div>

              </div>

            </div>

            <div className="register-info-footer">
              Discover more. Travel better. Live unforgettable.
            </div>

          </div>

        </div>


        {/* RIGHT SIDE - REGISTRATION FORM */}

        <div className="register-card">

          <Link to="/" className="register-mobile-brand">
            Travel<span>Orbit</span>
            <Plane size={21} />
          </Link>

          <div className="register-header">

            <span className="register-heading-label">
              JOIN TRAVELORBIT
            </span>

            <h2>Create Your Account</h2>

            <p>
              Sign up today and start exploring the world.
            </p>

          </div>


          <form onSubmit={handleRegister} autoComplete="on">

            {/* FULL NAME */}

            <div className="register-form-group">

              <label htmlFor="name">
                Full Name
              </label>

              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                autoComplete="name"
                required
              />

            </div>


            {/* EMAIL */}

            <div className="register-form-group">

              <label htmlFor="email">
                Email Address
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                autoComplete="email"
                required
              />

            </div>


            {/* PASSWORD */}

            <div className="register-form-group">

              <label htmlFor="password">
                Password
              </label>

              <div className="register-password-wrapper">

                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  required
                  minLength={6}
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? 'Hide password' : 'Show password'
                  }
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />
                  }
                </button>

              </div>

              <small className="register-input-hint">
                Password must contain at least 6 characters.
              </small>

            </div>


            {/* CONFIRM PASSWORD */}

            <div className="register-form-group">

              <label htmlFor="confirmPassword">
                Confirm Password
              </label>

              <div className="register-password-wrapper">

                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                  required
                  minLength={6}
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword
                      ? 'Hide confirm password'
                      : 'Show confirm password'
                  }
                >
                  {showConfirmPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />
                  }
                </button>

              </div>


              {/* PASSWORD MATCH STATUS */}

              {passwordsDoNotMatch && (

                <div className="register-password-status error">
                  <AlertCircle size={15} />
                  Passwords do not match
                </div>

              )}

              {passwordsMatch && (

                <div className="register-password-status success">
                  <CheckCircle2 size={15} />
                  Passwords match
                </div>

              )}

            </div>


            {/* GENERAL MESSAGE */}

            {message && (

              <div
                role="alert"
                aria-live="polite"
                className={
                  message.startsWith('Registration successful')
                    ? 'register-message success'
                    : 'register-message error'
                }
              >
                {message}
              </div>

            )}


            {/* REGISTER BUTTON */}

            <button
              type="submit"
              className="register-button"
              disabled={loading || passwordsDoNotMatch}
            >

              {loading ? (
                'Creating Account...'
              ) : (
                <>
                  Create Account
                  <ArrowRight size={19} />
                </>
              )}

            </button>

          </form>


          {/* LOGIN LINK */}

          <div className="register-footer">

            <p>
              Already have an account?{' '}

              <Link to="/login">
                Sign In
              </Link>
            </p>

          </div>


          {/* SECURITY */}

          <div className="register-security">
            <ShieldCheck size={16} />
            Your account is protected with secure authentication.
          </div>

        </div>

      </div>

    </div>

  )
}

export default Register
