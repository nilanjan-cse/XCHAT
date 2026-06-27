import type { FormEvent } from 'react'
import type { Visibility } from '../types'

type ContactModalProps = {
  newContact: {
    name: string
    email: string
    phone: string
    status: string
    visibility: Visibility
  }
  onChange: (field: 'name' | 'email' | 'phone' | 'status' | 'visibility', value: string) => void
  onSubmit: (event: FormEvent) => void
  onClose: () => void
}

export function ContactModal({ newContact, onChange, onSubmit, onClose }: ContactModalProps) {
  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-slate-950/80 p-4">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-2xl shadow-black/30">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xl font-semibold">Add a new contact</h3>
          <button type="button" onClick={onClose} className="text-sm text-slate-400">
            Close
          </button>
        </div>
        <form onSubmit={onSubmit} className="space-y-3">
          <input
            value={newContact.name}
            onChange={(event) => onChange('name', event.target.value)}
            className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm outline-none focus:border-cyan-400"
            placeholder="Name"
          />
          <input
            value={newContact.email}
            onChange={(event) => onChange('email', event.target.value)}
            className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm outline-none focus:border-cyan-400"
            placeholder="Email"
          />
          <input
            value={newContact.phone}
            onChange={(event) => onChange('phone', event.target.value)}
            className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm outline-none focus:border-cyan-400"
            placeholder="Phone"
          />
          <input
            value={newContact.status}
            onChange={(event) => onChange('status', event.target.value)}
            className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm outline-none focus:border-cyan-400"
            placeholder="Status"
          />
          <select
            value={newContact.visibility}
            onChange={(event) => onChange('visibility', event.target.value)}
            className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm outline-none focus:border-cyan-400"
          >
            <option value="contacts-only">Contacts only</option>
            <option value="public">Public</option>
          </select>
          <button type="submit" className="w-full rounded-2xl bg-cyan-500 px-3 py-2 font-semibold text-slate-950">
            Create contact
          </button>
        </form>
      </div>
    </div>
  )
}
