import type { Message, User } from '../types'

export const demoUser: User = {
  id: 'me',
  name: 'Alicia Chen',
  email: 'alicia@example.com',
  password: 'demo123',
  phone: '+1 415 555 0188',
  status: 'Designing calm interfaces for tomorrow.',
  avatar: 'AC',
  isOnline: true,
  visibility: 'contacts-only',
}

export const initialContacts: User[] = [
  {
    id: 'jules',
    name: 'Jules Carter',
    email: 'jules@example.com',
    phone: '+1 415 555 0166',
    status: 'On a coffee run',
    avatar: 'JC',
    isOnline: true,
    visibility: 'public',
  },
  {
    id: 'maya',
    name: 'Maya Singh',
    email: 'maya@example.com',
    phone: '+1 415 555 0191',
    status: 'Reviewing the launch plan',
    avatar: 'MS',
    isOnline: false,
    visibility: 'contacts-only',
  },
  {
    id: 'niko',
    name: 'Niko Alvarez',
    email: 'niko@example.com',
    phone: '+1 415 555 0144',
    status: 'Away for a bit',
    avatar: 'NA',
    isOnline: true,
    visibility: 'public',
  },
]

export const initialMessages: Message[] = [
  {
    id: 'm1',
    senderId: 'jules',
    recipientId: 'me',
    text: 'Morning! Want to review the onboarding flow?',
    timestamp: Date.now() - 1000 * 60 * 50,
    seen: true,
  },
  {
    id: 'm2',
    senderId: 'me',
    recipientId: 'jules',
    text: 'Absolutely. I have a few tweaks ready.',
    timestamp: Date.now() - 1000 * 60 * 40,
    seen: true,
  },
  {
    id: 'm3',
    senderId: 'maya',
    recipientId: 'me',
    text: 'I shared the updated roadmap.',
    timestamp: Date.now() - 1000 * 60 * 20,
    seen: false,
  },
]
