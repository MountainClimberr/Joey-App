import { createContext, useContext } from 'react'

// open: the employee chose to talk to Joey (Check-in → Talk now → A bot)
// messages: [{ id, from: 'joey' | 'user', text }]
export const JoeyChatContext = createContext({
  open: false,
  messages: [],
  sending: false,
  start: () => {},
  send: () => {},
})
export const useJoeyChat = () => useContext(JoeyChatContext)