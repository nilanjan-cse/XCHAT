import type { FormEvent } from 'react'
import type { User, Visibility } from '../types'

type ProfileModalProps = {
  profileView: User | null
  currentUser: User | null
  profileDraft: {
    name: string
    phone: string
    status: string
    visibility: Visibility
  }
  onChange: (field: 'name' | 'phone' | 'status' | 'visibility', value: string) => void
  onSubmit: (event: FormEvent) => void
  canViewContactDetails: boolean
  onClose: () => void
}

export function ProfileModal({
  profileView,
  currentUser,
  profileDraft,
  onChange,
  onSubmit,
  canViewContactDetails,
  onClose,
}: ProfileModalProps) {
  if (!profileView) return null

  const isOwnProfile = profileView.id === currentUser?.id

  return (
    <div className="fixed inset-0 z-20 bg-slate-950/80 backdrop-blur-sm">
      <div className="ml-auto flex h-full w-full max-w-md flex-col border-l border-white/10 bg-slate-900/95 p-6 shadow-2xl shadow-black/40">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Profile</p>
            <h3 className="text-xl font-semibold">{isOwnProfile ? 'Your profile' : profileView.name}</h3>
          </div>
          <button type="button" onClick={onClose} className="rounded-full border border-white/10 px-3 py-1 text-sm text-slate-300 transition hover:bg-white/10">
            Close
          </button>
        </div>

        <div className="flex items-center gap-3 rounded-3xl border border-white/10 bg-slate-950/70 p-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cyan-500 font-semibold text-slate-950">
            {profileView.avatar}
          </div>
          <div>
            <p className="font-semibold">{profileView.name}</p>
            <p className="text-sm text-slate-400">{profileView.status}</p>
          </div>
        </div>

        {isOwnProfile ? (
          <form onSubmit={onSubmit} className="mt-6 space-y-3">
            <label className="block text-sm text-slate-300">
              <span className="mb-1 block">Name</span>
              <input
                value={profileDraft.name}
                onChange={(event) => onChange('name', event.target.value)}
                className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm outline-none focus:border-cyan-400"
              />
            </label>
            <label className="block text-sm text-slate-300">
              <span className="mb-1 block">Status</span>
              <input
                value={profileDraft.status}
                onChange={(event) => onChange('status', event.target.value)}
                className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm outline-none focus:border-cyan-400"
              />
            </label>
            <label className="block text-sm text-slate-300">
              <span className="mb-1 block">Phone</span>
              <input
                value={profileDraft.phone}
                onChange={(event) => onChange('phone', event.target.value)}
                className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm outline-none focus:border-cyan-400"
              />
            </label>
            <label className="block text-sm text-slate-300">
              <span className="mb-1 block">Visibility</span>
              <select
                value={profileDraft.visibility}
                onChange={(event) => onChange('visibility', event.target.value)}
                className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm outline-none focus:border-cyan-400"
              >
                <option value="public">Public</option>
                <option value="contacts-only">Contacts only</option>
              </select>
            </label>
            <button type="submit" className="w-full rounded-2xl bg-cyan-500 px-3 py-2 font-semibold text-slate-950 transition hover:bg-cyan-400">
              Save profile
            </button>
          </form>
        ) : (
          <div className="mt-6 rounded-3xl border border-white/10 bg-slate-950/70 p-4 text-sm text-slate-300">
            <p>
              <span className="font-medium text-slate-100">Status:</span> {profileView.status}
            </p>
            {canViewContactDetails ? (
              <>
                <p className="mt-2">
                  <span className="font-medium text-slate-100">Phone:</span> {profileView.phone}
                </p>
                <p className="mt-2">
                  <span className="font-medium text-slate-100">Email:</span> {profileView.email}
                </p>
              </>
            ) : (
              <p className="mt-2 text-slate-400">Contact details are hidden for this profile.</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
