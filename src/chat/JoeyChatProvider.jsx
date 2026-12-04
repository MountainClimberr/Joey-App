import { useCallback, useMemo, useRef, useState } from 'react'
import { sendJoeyMessage } from '../api.js'
import { JoeyChatContext } from './context.js'

let nextId = 0
const msg = (from, text, extra = {}) => ({ id: `m${++nextId}`, from, text, ...extra })

const OPENING = "I'm glad you reached out. What's been making today hard?"
const SEND_FAILED = "Sorry, I couldn't send that. Please try again in a moment."

export default function JoeyChatProvider({ employeeId, children }) {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [sending, setSending] = useState(false)
  const conversationId = useRef(null)

  const start = useCallback(() => {
    setOpen(true)
    setMessages((m) => (m.length ? m : [msg('joey', OPENING)]))
  }, [])

  const send = useCallback(async (text) => {
    const message = text.trim()
    if (!message || sending) return
    setMessages((m) => [...m, msg('user', message)])
    setSending(true)
    try {
      const res = await sendJoeyMessage(employeeId, message, conversationId.current)
      conversationId.current = res.conversationId
      setMessages((m) => [...m, msg('joey', res.reply)])
    } catch (err) {
      // An ended or missing conversation: start a fresh one on the next message.
      if (err.status === 404) conversationId.current = null
      setMessages((m) => [...m, msg('joey', err.reply || SEND_FAILED, { error: true })])
    } finally {
      setSending(false)
    }
  }, [employeeId, sending])

  const value = useMemo(() => ({ open, messages, sending, start, send }), [open, messages, sending, start, send])
  return <JoeyChatContext.Provider value={value}>{children}</JoeyChatContext.Provider>
}