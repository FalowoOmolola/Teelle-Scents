import { useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAdminAuth } from '../context/AdminAuthContext'

export default function AdminSignIn() {
  const { isSignedIn, loading, signIn } = useAdminAuth()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  if (isSignedIn) return <Navigate to={location.state?.from || '/admin'} replace/>

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')
    signIn(email.trim(), password).catch((authError) => {
      const messages = {
        'auth/invalid-credential': 'Email or password is incorrect.',
        'auth/invalid-email': 'Enter a valid email address.',
        'auth/too-many-requests': 'Too many attempts. Wait a moment and try again.',
      }
      setError(messages[authError.code] || authError.message || 'Could not sign in. Try again.')
    })
  }
  if (loading) return <main className="inner-page grid min-h-[72vh] place-items-center text-[#B98578]">Checking admin session…</main>

  return <main className="inner-page grid min-h-[72vh] place-items-center px-5 py-16">
    <section className="w-full max-w-md border border-[#641B2D] bg-[#390B18]/45 p-7 sm:p-10">
      <span className="eyebrow">TEELLE SCENT HOUSE</span>
      <h1 className="mt-4 font-serif text-4xl">Admin <em>sign in.</em></h1>
      <p className="mt-3 text-sm text-[#B98578]">Sign in to manage fragrances and checkout settings.</p>
      <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
        <label className="flex flex-col gap-2 text-xs text-[#B98578]">Email address<input className="w-full border border-[#641B2D] bg-[#120D0E] px-3 py-3 text-sm text-[#E8D6C5] outline-[#B98578] placeholder:text-[#B98578]" autoComplete="username" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="admin@example.com"/></label>
        <label className="flex flex-col gap-2 text-xs text-[#B98578]">Password<input className="w-full border border-[#641B2D] bg-[#120D0E] px-3 py-3 text-sm text-[#E8D6C5] outline-[#B98578]" autoComplete="current-password" type="password" required value={password} onChange={(event) => setPassword(event.target.value)}/></label>
        {error && <p role="alert" className="text-sm text-[#E8D6C5]">{error}</p>}
        <button className="button button-dark mt-1" type="submit">Sign in <span aria-hidden="true">↗</span></button>
      </form>
    </section>
  </main>
}
