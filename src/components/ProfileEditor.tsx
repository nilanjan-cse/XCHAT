import type { FormEvent } from 'react'
import type { User, Visibility } from '../types'

type ProfileEditorProps = {
  currentUser: User
  profileDraft: {
    name: string
    phone: string
    status: string
    visibility: Visibility
  }
  onChange: (field: 'name' | 'phone' | 'status' | 'visibility', value: string) => void
  onSubmit: (event: FormEvent) => void
  onOpenProfile: (id: string) => void
}

export function ProfileEditor({ currentUser, profileDraft, onChange, onSubmit, onOpenProfile }: ProfileEditorProps) {
  return (
    <div className="mt-6 rounded-3xl border border-white/10 bg-slate-950/70 p-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onOpenProfile(currentUser.id)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500 font-semibold text-slate-950"
        >
          {currentUser.avatar}
        </button>
        <div>
          <p className="font-semibold">{currentUser.name}</p>
          <p className="text-sm text-slate-400">{currentUser.status}</p>
        </div>
      </div>
      <form onSubmit={onSubmit} className="mt-4 space-y-3">
        <label className="block text-sm text-slate-300">
          <span className="mb-1 block">Status</span>
          <input
            value={profileDraft.status}
            onChange={(event) => onChange('status', event.target.value)}
            className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-cyan-400"
          />
        </label>
        <label className="block text-sm text-slate-300">
          <span className="mb-1 block">Phone</span>
          <input
            value={profileDraft.phone}
            onChange={(event) => onChange('phone', event.target.value)}
            className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-cyan-400"
          />
        </label>
        <label className="block text-sm text-slate-300">
          <span className="mb-1 block">Visibility</span>
          <select
            value={profileDraft.visibility}
            onChange={(event) => onChange('visibility', event.target.value)}
            className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-cyan-400"
          >
            <option value="public">Public</option>
            <option value="contacts-only">Contacts only</option>
          </select>
        </label>
        <button type="submit" className="w-full rounded-2xl bg-white/10 px-3 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/20">
          Save profile
        </button>
      </form>
    </div>
  )
}
