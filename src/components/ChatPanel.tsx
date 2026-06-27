import type { Message, User } from '../types'

type ChatPanelProps = {
  currentUser: User
  activeContact: User | null
  conversation: Message[]
  draft: string
  onDraftChange: (value: string) => void
  onSendMessage: (event: React.FormEvent) => void
  onOpenProfile: (id: string) => void
  isMobile?: boolean
  onBack?: () => void
}

export function ChatPanel({
  currentUser,
  activeContact,
  conversation,
  draft,
  onDraftChange,
  onSendMessage,
  onOpenProfile,
  isMobile = false,
  onBack,
}: ChatPanelProps) {
  if (!activeContact) {
    return (
      <section className="flex min-h-[60vh] flex-1 items-center justify-center bg-slate-900/60 p-6 text-center text-slate-400">
        Select a contact to start chatting.
      </section>
    )
  }

  return (
    <section className={`flex min-h-[60vh] flex-1 flex-col ${isMobile ? 'h-screen' : ''}`}>
      <header className="flex flex-wrap items-center justify-between border-b border-white/10 bg-slate-900/70 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          {isMobile && onBack ? (
            <button
              type="button"
              aria-label="Back to contacts"
              onClick={onBack}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-slate-800 text-lg text-slate-100"
            >
              ←
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => onOpenProfile(activeContact.id)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-800 font-semibold text-slate-100"
          >
            {activeContact.avatar}
          </button>
          <div>
            <p className="font-semibold">{activeContact.name}</p>
            <p className="text-sm text-slate-400">{activeContact.isOnline ? 'Online now' : 'Away'}</p>
          </div>
        </div>
        <div className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300">
          {activeContact.isOnline ? 'Online' : 'Offline'}
        </div>
      </header>

      <div className={`flex-1 space-y-3 overflow-y-auto bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.06),transparent_35%),linear-gradient(180deg,rgba(2,6,23,0.95),rgba(15,23,42,0.92))] p-4 sm:p-6 ${isMobile ? 'pb-24' : ''}`}>
        {conversation.map((message) => {
          const isMine = message.senderId === currentUser.id
          return (
            <div key={message.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-lg ${isMine ? 'bg-cyan-500 text-slate-950' : 'bg-slate-900/90 text-slate-100'}`}>
                <p>{message.text}</p>
                <div className={`mt-1 flex items-center justify-end gap-1 text-[11px] ${isMine ? 'text-slate-900/80' : 'text-slate-400'}`}>
                  <span>{new Date(message.timestamp).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</span>
                  {isMine ? <span className={`text-sm ${message.seen ? 'text-slate-900' : 'text-slate-700'}`}>✓✓</span> : null}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <form onSubmit={onSendMessage} className={`border-t border-white/10 bg-slate-900/80 p-4 sm:p-6 ${isMobile ? 'mt-auto' : ''}`}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            value={draft}
            onChange={(event) => onDraftChange(event.target.value)}
            className="flex-1 rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm outline-none focus:border-cyan-400"
            placeholder={`Message ${activeContact.name}`}
          />
          <button type="submit" className="rounded-2xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400">
            Send
          </button>
        </div>
      </form>
    </section>
  )
}
