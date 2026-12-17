import { useState, type FormEvent } from 'react'
import { isEmail } from '../lib/format'
import { Button } from './ui'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return setError('Enter your email address to subscribe.')
    if (!isEmail(email)) return setError('Check the address. It should look like name@example.com.')
    setError(''); setDone(true)
  }
  if (done)
    return <p role="status" className="max-w-md text-lead">You’re subscribed. This is a demo, so no email will arrive, but your 10% code works now: <strong className="font-semibold">PELLEA10</strong>.</p>
  return (
    <form onSubmit={submit} noValidate className="w-full max-w-xl">
      <label htmlFor="nl-email" className="mb-2 block text-[0.95rem] font-medium">Email address</label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input id="nl-email" type="email" autoComplete="email" className="field sm:flex-1" value={email}
          onChange={(e) => { setEmail(e.target.value); if (error) setError('') }}
          aria-invalid={!!error} aria-describedby={error ? 'nl-err' : 'nl-note'} />
        <Button type="submit">Subscribe</Button>
      </div>
      {error ? <p id="nl-err" role="alert" className="mt-3 text-[0.95rem] text-[#8a2d1f]">{error}</p>
        : <p id="nl-note" className="mt-3 text-[0.95rem] text-stone-deep">Two letters a month. Unsubscribe whenever you like.</p>}
    </form>
  )
}
