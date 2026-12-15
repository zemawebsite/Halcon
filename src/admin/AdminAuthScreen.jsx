import React, { useState, useEffect } from 'react'
import { Eye, EyeOff, ShieldCheck, Lock, Mail, RefreshCw, ArrowLeft } from 'lucide-react'
import { halconApi, setAuthSession } from '../lib/api'

export default function AdminAuthScreen({ onAuthenticated }) {
  const [step, setStep] = useState('credentials') // 'credentials' | 'otp'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [otpCode, setOtpCode] = useState('')
  const [secondsLeft, setSecondsLeft] = useState(300)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')

  useEffect(() => {
    if (step !== 'otp' || secondsLeft <= 0) return
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [step, secondsLeft])

  const formatTimer = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0')
    const s = String(sec % 60).padStart(2, '0')
    return `${m}:${s}`
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setInfo('')
    setLoading(true)
    try {
      const res = await halconApi.login(email.trim(), password)
      if (res.requiresOtp) {
        setStep('otp')
        setSecondsLeft(res.expiresInSeconds || 300)
        setInfo(`A 6-digit verification code has been dispatched to ${res.email}.`)
      } else if (res.token) {
        setAuthSession(res.token, res.admin)
        onAuthenticated(res.admin)
      }
    } catch (err) {
      setError(err.message || 'Invalid credentials. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOtp = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await halconApi.verifyOtp(email.trim(), otpCode.trim())
      if (res.token) {
        setAuthSession(res.token, res.admin)
        onAuthenticated(res.admin)
      }
    } catch (err) {
      setError(err.message || 'Verification failed. Please check the 6-digit code.')
    } finally {
      setLoading(false)
    }
  }

  const handleResendOtp = async () => {
    setError('')
    setInfo('')
    setLoading(true)
    try {
      const res = await halconApi.resendOtp(email.trim())
      setSecondsLeft(res.expiresInSeconds || 300)
      setOtpCode('')
      setInfo('A fresh 6-digit verification code has been sent to your inbox.')
    } catch (err) {
      setError(err.message || 'Could not resend verification code.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-steel-100 bg-blueprint-grid flex items-center justify-center p-4">
      <div className="w-full max-w-md neo-card overflow-hidden">
        {/* Brand Header */}
        <div className="bg-halcon-navy text-white px-7 py-6 border-b-[3px] border-halcon-deep flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src="../halcon-logo.png"
              alt="HALCON"
              className="h-10 w-auto object-contain rounded bg-white p-1"
            />
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-steel-300 font-bold">
                HALCON Portal
              </p>
              <h1 className="text-lg font-extrabold tracking-tight">Admin Sign In</h1>
            </div>
          </div>
          <a
            href="../"
            className="text-xs font-semibold text-steel-200 hover:text-white underline underline-offset-4"
          >
            Public Site
          </a>
        </div>

        <div className="p-7 bg-white">
          {error && (
            <div className="mb-4 rounded-xl bg-red-50 border-2 border-red-600 text-red-800 text-xs font-semibold px-4 py-3">
              {error}
            </div>
          )}
          {info && (
            <div className="mb-4 rounded-xl bg-halcon-ice border-2 border-halcon-blue text-halcon-navy text-xs font-semibold px-4 py-3">
              {info}
            </div>
          )}

          {step === 'credentials' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="admin-email" className="block text-xs font-bold uppercase tracking-wider text-steel-700 mb-1.5">
                  Admin Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-steel-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="admin-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@halconengineering.com"
                    className="neo-input w-full pl-10 pr-4 py-2.5 text-sm text-steel-900"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="admin-password" className="block text-xs font-bold uppercase tracking-wider text-steel-700 mb-1.5">
                  Password
                </label>
                <div className="neo-password-wrap">
                  <Lock className="w-4 h-4 text-steel-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="neo-input w-full pl-10 py-2.5 text-sm text-steel-900"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 text-steel-500 hover:text-halcon-navy p-1"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="neo-btn w-full bg-halcon-blue hover:bg-halcon-navy text-white font-bold text-sm py-3 rounded-xl flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{loading ? 'Signing In...' : 'Sign In to Dashboard'}</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="flex items-center justify-between bg-halcon-deep text-white rounded-xl px-4 py-3 border-2 border-halcon-navy">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-steel-300 font-semibold">
                    6-Digit Verification Code
                  </p>
                  <p className="text-xs text-steel-200 mt-0.5 truncate max-w-[200px]">{email}</p>
                </div>
                <span className="font-mono text-base font-extrabold px-2.5 py-1 rounded-lg bg-halcon-blue text-white">
                  {formatTimer(secondsLeft)}
                </span>
              </div>

              <div>
                <label htmlFor="admin-otp" className="block text-xs font-bold uppercase tracking-wider text-steel-700 mb-1.5">
                  Enter 6-Digit Code
                </label>
                <input
                  id="admin-otp"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="000000"
                  className="neo-input w-full text-center font-mono text-2xl font-extrabold tracking-[0.4em] py-3 text-halcon-navy"
                />
              </div>

              <button
                type="submit"
                disabled={loading || otpCode.length !== 6}
                className="neo-btn w-full bg-halcon-blue hover:bg-halcon-navy text-white font-bold text-sm py-3 rounded-xl disabled:opacity-60"
              >
                {loading ? 'Verifying...' : 'Verify & Open Dashboard'}
              </button>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setStep('credentials')
                    setOtpCode('')
                    setError('')
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-steel-600 hover:text-halcon-navy"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-halcon-blue hover:text-halcon-navy"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Resend 6-Digit Code</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
