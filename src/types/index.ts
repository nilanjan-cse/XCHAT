export type Visibility = 'public' | 'contacts-only'

export interface User {
  id: string
  name: string
  email: string
  password?: string
  phone: string
  status: string
  avatar: string
  isOnline: boolean
  visibility: Visibility
}

export interface Message {
  id: string
  senderId: string
  recipientId: string
  text: string
  timestamp: number
  seen: boolean
}

export interface PersistedState {
  currentUser: User | null
  contacts: User[]
  messages: Message[]
  selectedContactId: string | null
}
