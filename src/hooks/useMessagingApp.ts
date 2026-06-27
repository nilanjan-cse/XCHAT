import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { demoUser, initialContacts, initialMessages } from '../services/mockData'
import { loadSavedState, saveState } from '../services/storage'
import type { Message, PersistedState, User, Visibility } from '../types'

const createId = () => Math.random().toString(36).slice(2, 10)

export function useMessagingApp() {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [contacts, setContacts] = useState<User[]>(initialContacts)
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [selectedContactId, setSelectedContactId] = useState<string>(initialContacts[0].id)
  const [draft, setDraft] = useState('')
  const [loginForm, setLoginForm] = useState({ email: 'alicia@example.com', password: 'demo123' })
  const [loginError, setLoginError] = useState('')
  const [showAddContact, setShowAddContact] = useState(false)
  const [newContact, setNewContact] = useState({
    name: '',
    email: '',
    phone: '',
    status: '',
    visibility: 'contacts-only' as Visibility,
  })
  const [profileDraft, setProfileDraft] = useState({
    name: demoUser.name,
    phone: demoUser.phone,
    status: demoUser.status,
    visibility: demoUser.visibility,
  })
  const [profileViewId, setProfileViewId] = useState<string | null>(null)

  useEffect(() => {
    const saved = loadSavedState()
    if (!saved) return

    setCurrentUser(saved.currentUser)
    setContacts(saved.contacts)
    setMessages(saved.messages)
    if (saved.selectedContactId) {
      setSelectedContactId(saved.selectedContactId)
    }
  }, [])

  useEffect(() => {
    const payload: PersistedState = {
      currentUser,
      contacts,
      messages,
      selectedContactId,
    }

    saveState(payload)
  }, [currentUser, contacts, messages, selectedContactId])

  useEffect(() => {
    if (!currentUser) return

    setProfileDraft({
      name: currentUser.name,
      phone: currentUser.phone,
      status: currentUser.status,
      visibility: currentUser.visibility,
    })
  }, [currentUser])

  const orderedContacts = useMemo(() => {
    return [...contacts].sort((a, b) => {
      const aLast = messages
        .filter((message) => message.senderId === a.id || message.recipientId === a.id)
        .at(-1)
      const bLast = messages
        .filter((message) => message.senderId === b.id || message.recipientId === b.id)
        .at(-1)

      return (bLast?.timestamp ?? 0) - (aLast?.timestamp ?? 0)
    })
  }, [contacts, messages])

  const activeContact = orderedContacts.find((contact) => contact.id === selectedContactId) ?? orderedContacts[0] ?? null

  const conversation = useMemo(() => {
    if (!activeContact || !currentUser) return []

    return messages.filter((message) => {
      const isToActive = message.senderId === currentUser.id && message.recipientId === activeContact.id
      const isFromActive = message.senderId === activeContact.id && message.recipientId === currentUser.id
      return isToActive || isFromActive
    })
  }, [activeContact, currentUser, messages])

  const profileView = useMemo(() => {
    if (!profileViewId) return null

    return contacts.find((contact) => contact.id === profileViewId) ?? (currentUser?.id === profileViewId ? currentUser : null)
  }, [contacts, currentUser, profileViewId])

  const canViewContactDetails = (user: User | null | undefined) => {
    if (!user || !currentUser) return false
    if (user.id === currentUser.id) return true
    if (user.visibility === 'public') return true
    return contacts.some((contact) => contact.id === user.id)
  }

  const handleLogin = (event: FormEvent) => {
    event.preventDefault()

    if (loginForm.email === demoUser.email && loginForm.password === demoUser.password) {
      setCurrentUser(demoUser)
      setContacts(initialContacts)
      setMessages(initialMessages)
      setSelectedContactId(initialContacts[0].id)
      setLoginError('')
      return
    }

    setLoginError('Use the demo account: alicia@example.com / demo123')
  }

  const handleSendMessage = (event: FormEvent) => {
    event.preventDefault()
    if (!activeContact || !currentUser || !draft.trim()) return

    const sentMessage: Message = {
      id: createId(),
      senderId: currentUser.id,
      recipientId: activeContact.id,
      text: draft.trim(),
      timestamp: Date.now(),
      seen: true,
    }

    setMessages((previous) => [...previous, sentMessage])
    setDraft('')
  }

  const handleProfileSave = (event: FormEvent) => {
    event.preventDefault()
    if (!currentUser) return

    setCurrentUser((previous) =>
      previous
        ? {
            ...previous,
            name: profileDraft.name.trim() || previous.name,
            phone: profileDraft.phone.trim() || previous.phone,
            status: profileDraft.status.trim() || previous.status,
            visibility: profileDraft.visibility,
          }
        : previous,
    )
    setProfileViewId(null)
  }

  const handleAddContact = (event: FormEvent) => {
    event.preventDefault()
    if (!newContact.name.trim()) return

    const contact: User = {
      id: createId(),
      name: newContact.name.trim(),
      email: newContact.email.trim() || `${newContact.name.trim().toLowerCase().replace(/\s+/g, '.')}@xchat.app`,
      phone: newContact.phone.trim() || 'Hidden',
      status: newContact.status.trim() || 'Say hello 👋',
      avatar: newContact.name
        .trim()
        .split(' ')
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase(),
      isOnline: true,
      visibility: newContact.visibility,
    }

    setContacts((previous) => [contact, ...previous])
    setSelectedContactId(contact.id)
    setShowAddContact(false)
    setNewContact({ name: '', email: '', phone: '', status: '', visibility: 'contacts-only' })
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setSelectedContactId(initialContacts[0].id)
    setProfileViewId(null)
  }

  return {
    currentUser,
    contacts,
    messages,
    selectedContactId,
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
    profileViewId,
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
  }
}
