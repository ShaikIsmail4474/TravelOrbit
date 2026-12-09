
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

import {
  ArrowRight,
  Eye,
  EyeOff,
  Plane,
  MapPin,
  Compass,
  ShieldCheck
} from 'lucide-react'

import { useAuth } from '../context/AuthContext'
import api from '../services/api'

import './Login.css'

function Login() {

  const { login } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {

    e.preventDefault()

    setMessage('')
    setLoading(true)

    try {

      const response = await api.post('/auth/login', {
        email,
        password
      })

      login(response.data)

      setMessage('Login successful!')

      setTimeout(() => {
        navigate('/')
      }, 800)

    } catch (error) {

      console.error('Login failed:', error)

      if (error.response?.status === 401) {
        setMessage('Invalid email or password')
      } else {
        setMessage('Unable to connect to server')
      }

      setLoading(false)
    }
  }

  return (

    <div className="login-page">

      <div className="login-container">

        {/* LEFT SIDE */}

        <div className="login-info">

          <div className="login-info-overlay"></div>

          <div className="login-info-content">

            <Link to="/" className="login-brand">
              Travel<span>Orbit</span>
              <Plane size={24} />
            </Link>

            <div className="login-welcome">

              <span className="login-tagline">
                <span></span>
                YOUR JOURNEY STARTS HERE
              </span>

              <h1>
                Explore the world,
                <br />
                <span>one journey</span>
                <br />
                at a time.
              </h1>

              <p>
                Discover beautiful destinations, exciting travel
                packages, and unforgettable experiences.
                Your next adventure is just one step away.
              </p>

            </div>

            {/* FEATURES */}

            <div className="login-features">

              <div className="login-feature">

                <div className="login-feature-icon">
                  <MapPin size={21} />
                </div>

                <div>
                  <strong>Discover Destinations</strong>
                  <small>Find your next perfect getaway.</small>
                </div>

              </div>

              <div className="login-feature">

                <div className="login-feature-icon">
                  <Compass size={21} />
                </div>

                <div>
                  <strong>Easy Travel Planning</strong>
                  <small>Choose packages that suit your journey.</small>
                </div>

              </div>

              <div className="login-feature">

                <div className="login-feature-icon">
                  <ShieldCheck size={21} />
                </div>

                <div>
                  <strong>Manage Your Bookings</strong>
                  <small>Keep your travel plans organized.</small>
                </div>

              </div>

            </div>

            <div className="login-info-footer">
              Discover more. Travel better. Live unforgettable.
            </div>

          </div>

        </div>


        {/* RIGHT SIDE - LOGIN FORM */}

        <div className="login-card">

          <Link to="/" className="login-mobile-brand">
            Travel<span>Orbit</span>
            <Plane size={21} />
          </Link>

          <div className="login-header">

            <span className="login-heading-label">
              WELCOME BACK
            </span>

            <h2>Sign in to your account</h2>

            <p>
              Continue your journey with TravelOrbit.
            </p>

          </div>


          <form onSubmit={handleLogin} autoComplete="on">

            {/* EMAIL */}

            <div className="form-group">

              <label htmlFor="email">
                Email Address
              </label>

              <div className="login-input-wrapper">

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  autoComplete="username"
                  required
                />

              </div>

            </div>


            {/* PASSWORD */}

            <div className="form-group">

              <label htmlFor="password">
                Password
              </label>

              <div className="login-input-wrapper">

                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />
                  }
                </button>

              </div>

            </div>


            {/* MESSAGE */}

            {message && (

              <div
                role="alert"
                className={
                  message === 'Login successful!'
                    ? 'login-message success'
                    : 'login-message error'
                }
              >
                {message}
              </div>

            )}


            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >

              {loading ? (
                'Signing in...'
              ) : (
                <>
                  Sign In
                  <ArrowRight size={19} />
                </>
              )}

            </button>

          </form>


          {/* REGISTER */}

          <div className="login-footer">

            <p>
              Don't have an account?{' '}
              <Link to="/register">
                Create an account
              </Link>
            </p>

          </div>


          {/* SECURITY */}

          <div className="login-security">
            <ShieldCheck size={16} />
            Secure login powered by TravelOrbit
          </div>

        </div>

      </div>

    </div>

  )
}

export default Login
