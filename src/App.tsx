import { useEffect, useState } from 'react'
import { useMessagingApp } from './hooks/useMessagingApp'
import { LoginScreen } from './components/LoginScreen'
import { Sidebar } from './components/Sidebar'
import { ChatPanel } from './components/ChatPanel'
import { ContactModal } from './components/ContactModal'
import { ProfileModal } from './components/ProfileModal'

function App() {
  const [isMobileView, setIsMobileView] = useState(() => (typeof window !== 'undefined' ? window.innerWidth < 1024 : false))
  const [mobileChatOpen, setMobileChatOpen] = useState(false)
  const {
    currentUser,
    contacts,
    messages,
    draft,
    setDraft,
    loginForm,
    setLoginForm,
    loginError,
    showAddContact,
    setShowAddContact,
    newContact,
    setNewContact,
    profileDraft,
    setProfileDraft,
    setProfileViewId,
    orderedContacts,
    activeContact,
    conversation,
    profileView,
    canViewContactDetails,
    handleLogin,
    handleSendMessage,
    handleProfileSave,
    handleAddContact,
    handleLogout,
    setSelectedContactId,
  } = useMessagingApp()

  useEffect(() => {
    const updateViewport = () => {
      const nextIsMobile = window.innerWidth < 1024
      setIsMobileView(nextIsMobile)
      if (!nextIsMobile) {
        setMobileChatOpen(false)
      }
    }

    updateViewport()
    window.addEventListener('resize', updateViewport)

    return () => window.removeEventListener('resize', updateViewport)
  }, [])

  const handleSelectContact = (id: string) => {
    setSelectedContactId(id)
    if (isMobileView) {
      setMobileChatOpen(true)
    }
  }

  const handleBackToContacts = () => {
    setMobileChatOpen(false)
  }

  if (!currentUser) {
    return (
      <LoginScreen
        loginForm={loginForm}
        loginError={loginError}
        onChange={(field, value) => setLoginForm((previous) => ({ ...previous, [field]: value }))}
        onSubmit={handleLogin}
      />
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col lg:flex-row">
        {(!isMobileView || !mobileChatOpen) ? (
          <Sidebar
            currentUser={currentUser}
            contacts={contacts}
            messages={messages}
            orderedContacts={orderedContacts}
            activeContactId={activeContact?.id ?? null}
            onSelectContact={handleSelectContact}
            onOpenProfile={setProfileViewId}
            onAddContact={() => setShowAddContact(true)}
            onLogout={handleLogout}
          />
        ) : null}

        {!isMobileView ? (
          <div className="flex flex-1 flex-col">
            <ChatPanel
              currentUser={currentUser}
              activeContact={activeContact}
              conversation={conversation}
              draft={draft}
              onDraftChange={setDraft}
              onSendMessage={handleSendMessage}
              onOpenProfile={setProfileViewId}
              isMobile={isMobileView}
              onBack={handleBackToContacts}
            />
          </div>
        ) : null}
      </div>

      {isMobileView && mobileChatOpen && activeContact ? (
        <div className="fixed inset-0 z-20 bg-slate-950">
          <ChatPanel
            currentUser={currentUser}
            activeContact={activeContact}
            conversation={conversation}
            draft={draft}
            onDraftChange={setDraft}
            onSendMessage={handleSendMessage}
            onOpenProfile={setProfileViewId}
            isMobile={isMobileView}
            onBack={handleBackToContacts}
          />
        </div>
      ) : null}

      {showAddContact ? (
        <ContactModal
          newContact={newContact}
          onChange={(field, value) => setNewContact((previous) => ({ ...previous, [field]: value }))}
          onSubmit={handleAddContact}
          onClose={() => setShowAddContact(false)}
        />
      ) : null}

      <ProfileModal
        profileView={profileView}
        currentUser={currentUser}
        profileDraft={profileDraft}
        onChange={(field, value) => setProfileDraft((previous) => ({ ...previous, [field]: value }))}
        onSubmit={handleProfileSave}
        canViewContactDetails={canViewContactDetails(profileView)}
        onClose={() => setProfileViewId(null)}
      />
    </div>
  )
}

export default App
