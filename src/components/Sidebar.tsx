import type { User, Message } from '../types'

type SidebarProps = {
  currentUser: User
  contacts: User[]
  messages: Message[]
  orderedContacts: User[]
  activeContactId: string | null
  onSelectContact: (id: string) => void
  onOpenProfile: (id: string) => void
  onAddContact: () => void
  onLogout: () => void
}

export function Sidebar({
  currentUser,
  messages,
  orderedContacts,
  activeContactId,
  onSelectContact,
  onOpenProfile,
  onAddContact,
  onLogout,
}: SidebarProps) {
  return (
    <aside className="w-full border-b border-white/10 bg-slate-900/80 p-4 lg:w-90 lg:border-b-0 lg:border-r">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">Signed in as</p>
          <h2 className="text-xl font-semibold">{currentUser.name}</h2>
        </div>
        <button
          className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-300"
          onClick={onLogout}
        >
          Logout
        </button>
      </div>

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
      </div>

      <div className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Contacts</h3>
          <button
            type="button"
            onClick={onAddContact}
            className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-300"
          >
            + Add
          </button>
        </div>
        <div className="space-y-2">
          {orderedContacts.map((contact) => {
            const lastMessage = messages
              .filter((message) => message.senderId === contact.id || message.recipientId === contact.id)
              .at(-1)

            return (
              <button
                key={contact.id}
                type="button"
                onClick={() => onSelectContact(contact.id)}
                className={`flex w-full items-center gap-3 rounded-2xl border px-3 py-3 text-left transition ${
                  activeContactId === contact.id
                    ? 'border-cyan-400/40 bg-cyan-400/10 shadow-lg shadow-cyan-950/20'
                    : 'border-white/10 bg-slate-950/70 hover:border-cyan-400/20'
                }`}
              >
                <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-slate-800 font-semibold text-slate-100">
                  {contact.avatar}
                  {contact.isOnline ? <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-slate-900 bg-emerald-500" /> : null}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate font-semibold">{contact.name}</p>
                    {contact.isOnline ? <span className="text-xs text-emerald-400">Online</span> : null}
                  </div>
                  <p className="truncate text-sm text-slate-400">{lastMessage?.text ?? contact.status}</p>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </aside>
  )
}
