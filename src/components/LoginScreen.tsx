import type { FormEvent } from 'react'

type LoginScreenProps = {
  loginForm: {
    email: string
    password: string
  }
  loginError: string
  onChange: (field: 'email' | 'password', value: string) => void
  onSubmit: (event: FormEvent) => void
}

export function LoginScreen({ loginForm, loginError, onChange, onSubmit }: LoginScreenProps) {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.2),transparent_35%),linear-gradient(135deg,#020617,#0f172a)] px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 rounded-4xl border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-cyan-950/20 backdrop-blur sm:p-10">
        <div className="space-y-3 text-center">
          <span className="inline-flex rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-sm font-medium text-cyan-300">
            Responsive messaging app
          </span>
          <h1 className="text-3xl font-semibold sm:text-5xl">Welcome back to XChat</h1>
          <p className="max-w-2xl text-base text-slate-300 sm:text-lg">
            Log in to view conversations, manage contacts, and keep your presence visible on any device.
          </p>
        </div>

        <form onSubmit={onSubmit} className="w-full max-w-md space-y-4 rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-lg shadow-black/20">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm text-slate-300">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={loginForm.email}
              onChange={(event) => onChange('email', event.target.value)}
              className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm outline-none ring-0 transition focus:border-cyan-400"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-2 block text-sm text-slate-300">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={loginForm.password}
              onChange={(event) => onChange('password', event.target.value)}
              className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm outline-none transition focus:border-cyan-400"
              placeholder="••••••••"
            />
          </div>
          {loginError ? <p className="text-sm text-rose-400">{loginError}</p> : null}
          <button type="submit" className="w-full rounded-2xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400">
            Sign in
          </button>
        </form>
      </div>
    </main>
  )
}
