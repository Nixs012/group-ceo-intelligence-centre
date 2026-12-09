'use client'

import { FormEvent, useState } from 'react'

export default function ChangePasswordPage() {
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setMessage('')

    if (newPassword !== confirmPassword) {
      setError('New password and confirmation do not match')
      return
    }

    setSubmitting(true)
    try {
      const apiBaseUrl =
        process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1'
      const response = await fetch(`${apiBaseUrl.replace(/\/$/, '')}/auth/password`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          Origin: window.location.origin,
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      })

      if (!response.ok) {
        setError('Password could not be changed')
        return
      }

      setMessage('Password changed. Sign in with your new password.')
      window.setTimeout(() => window.location.assign('/login'), 800)
    } catch {
      setError('Unable to change password')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-xl">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-400">Account security</p>
        <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Change password</h1>
      </header>

      <form onSubmit={submit} className="mt-6 space-y-5 rounded-xl border border-slate-800 bg-[#161B26] p-5 sm:p-6">
        {[
          ['Current password', currentPassword, setCurrentPassword, 'current-password'],
          ['New password', newPassword, setNewPassword, 'new-password'],
          ['Confirm new password', confirmPassword, setConfirmPassword, 'new-password'],
        ].map(([label, value, setter, autocomplete]) => (
          <label key={label as string} className="block">
            <span className="text-sm text-slate-300">{label as string}</span>
            <input
              type="password"
              autoComplete={autocomplete as string}
              required
              minLength={12}
              value={value as string}
              onChange={(event) => (setter as (value: string) => void)(event.target.value)}
              className="mt-2 h-11 w-full rounded-lg border border-slate-700 bg-slate-950/50 px-3 text-sm text-white outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20"
            />
          </label>
        ))}

        {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
        {message && <p role="status" className="text-sm text-teal-300">{message}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="h-11 rounded-lg bg-teal-500 px-5 text-sm font-bold text-[#0D111A] hover:bg-teal-400 disabled:opacity-60"
        >
          {submitting ? 'Changing...' : 'Change password'}
        </button>
      </form>
    </div>
  )
}
