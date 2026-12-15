import React, { useState, useEffect, useRef } from 'react'
import { io, Socket } from 'socket.io-client'
import { storage } from '../../../lib/storage'
import { Send, User, CheckCheck } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

// Types
interface Message {
  id: string
  threadId: string
  senderId: string
  content: string
  createdAt: string
  readAt?: string
}

interface Thread {
  id: string
  participantId: string
  participantName: string
  lastMessage?: Message
  unreadCount: number
}

export default function ChatView() {
  const [socket, setSocket] = useState<Socket | null>(null)
  const [threads, setThreads] = useState<Thread[]>([])
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [typingParticipant, setTypingParticipant] = useState<string | null>(
    null,
  )

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const currentUserId = storage.getUser()?.id || 'temp-user'

  useEffect(() => {
    // Initialize WebSocket connection
    const newSocket = io(
      import.meta.env.VITE_API_URL || 'http://localhost:3000/chat',
      {
        auth: { token: storage.getUser()?.token },
        transports: ['websocket'],
      },
    )

    setSocket(newSocket)

    newSocket.on('connect', () => {
      console.log('Connected to chat namespace')
    })

    // Mock data for initial UI
    setThreads([
      {
        id: 'thread-1',
        participantId: 'vendor-123',
        participantName: 'Catering by Sarah',
        unreadCount: 2,
        lastMessage: {
          id: 'msg-1',
          threadId: 'thread-1',
          senderId: 'vendor-123',
          content: 'We can definitely do a custom menu for your event.',
          createdAt: new Date(Date.now() - 3600000).toISOString(),
        },
      },
      {
        id: 'thread-2',
        participantId: 'vendor-456',
        participantName: 'Elegant Decorators',
        unreadCount: 0,
        lastMessage: {
          id: 'msg-2',
          threadId: 'thread-2',
          senderId: currentUserId,
          content: 'Thanks, I will review the quote.',
          createdAt: new Date(Date.now() - 86400000).toISOString(),
        },
      },
    ])

    return () => {
      newSocket.close()
    }
  }, [currentUserId])

  // Set up message listeners when active thread changes
  useEffect(() => {
    if (!socket || !activeThreadId) return

    // Load initial mock messages for thread
    setMessages([
      {
        id: 'msg-0',
        threadId: activeThreadId,
        senderId: 'vendor-123',
        content: 'Hi there! How can I help you with your upcoming event?',
        createdAt: new Date(Date.now() - 3605000).toISOString(),
      },
      {
        id: 'msg-1',
        threadId: activeThreadId,
        senderId: 'vendor-123',
        content: 'We can definitely do a custom menu for your event.',
        createdAt: new Date(Date.now() - 3600000).toISOString(),
      },
    ])

    const handleNewMessage = (msg: Message) => {
      if (msg.threadId === activeThreadId) {
        setMessages((prev) => [...prev, msg])
        scrollToBottom()
      } else {
        // Update thread unread count
        setThreads((prev) =>
          prev.map((t) =>
            t.id === msg.threadId
              ? { ...t, unreadCount: t.unreadCount + 1, lastMessage: msg }
              : t,
          ),
        )
      }
    }

    const handleTyping = ({
      threadId,
      participantName,
    }: {
      threadId: string
      participantName: string
    }) => {
      if (threadId === activeThreadId) {
        setTypingParticipant(participantName)
        setTimeout(() => setTypingParticipant(null), 3000)
      }
    }

    socket.on('newMessage', handleNewMessage)
    socket.on('typing', handleTyping)

    return () => {
      socket.off('newMessage', handleNewMessage)
      socket.off('typing', handleTyping)
    }
  }, [socket, activeThreadId])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || !activeThreadId || !socket) return

    const msgData = {
      threadId: activeThreadId,
      content: newMessage,
    }

    // Optimistically add message
    const tempMessage: Message = {
      id: Date.now().toString(),
      threadId: activeThreadId,
      senderId: currentUserId,
      content: newMessage,
      createdAt: new Date().toISOString(),
    }

    setMessages((prev) => [...prev, tempMessage])

    // Update thread list with last message
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThreadId ? { ...t, lastMessage: tempMessage } : t,
      ),
    )

    socket.emit('sendMessage', msgData)
    setNewMessage('')
    scrollToBottom()
  }

  const handleTypingEvent = () => {
    if (!socket || !activeThreadId) return
    socket.emit('typing', { threadId: activeThreadId })
  }

  const activeThread = threads.find((t) => t.id === activeThreadId)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-80px)]">
      <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden h-full flex">
        {/* Sidebar - Thread List */}
        <div className="w-1/3 border-r border-border flex flex-col bg-surface/50">
          <div className="p-4 border-b border-border bg-white">
            <h2 className="text-xl font-semibold text-ink">Messages</h2>
          </div>

          <div className="overflow-y-auto flex-1 p-2 space-y-1">
            {threads.map((thread) => (
              <button
                key={thread.id}
                onClick={() => {
                  setActiveThreadId(thread.id)
                  // Mark as read locally
                  setThreads((prev) =>
                    prev.map((t) =>
                      t.id === thread.id ? { ...t, unreadCount: 0 } : t,
                    ),
                  )
                }}
                className={`w-full text-left p-3 rounded-xl transition-colors flex items-start gap-3
                  ${
                    activeThreadId === thread.id
                      ? 'bg-violet-light border border-violet-light'
                      : 'hover:bg-muted border border-transparent'
                  }`}
              >
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                  <User className="w-6 h-6 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-sm font-semibold text-ink truncate">
                      {thread.participantName}
                    </h3>
                    {thread.lastMessage && (
                      <span className="text-[10px] text-muted-foreground">
                        {new Date(
                          thread.lastMessage.createdAt,
                        ).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-sm truncate ${thread.unreadCount > 0 ? 'font-medium text-ink' : 'text-muted-foreground'}`}
                  >
                    {thread.lastMessage?.content || 'No messages yet'}
                  </p>
                </div>
                {thread.unreadCount > 0 && (
                  <div className="bg-violet-normal text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    {thread.unreadCount}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col bg-white">
          {activeThread ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-border flex items-center gap-3 bg-white">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                  <User className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-ink">
                    {activeThread.participantName}
                  </h3>
                  {typingParticipant && (
                    <p className="text-xs text-violet-normal animate-pulse">
                      {typingParticipant} is typing...
                    </p>
                  )}
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-surface/30">
                {messages.map((msg) => {
                  const isMe = msg.senderId === currentUserId
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[70%] rounded-2xl px-4 py-2 shadow-sm ${
                          isMe
                            ? 'bg-violet-normal text-white rounded-tr-sm'
                            : 'bg-white border border-border text-ink rounded-tl-sm'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">
                          {msg.content}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 mt-1 px-1">
                        <span className="text-[10px] text-muted-foreground">
                          {new Date(msg.createdAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                        {isMe && (
                          <CheckCheck className="w-3 h-3 text-violet-normal" />
                        )}
                      </div>
                    </div>
                  )
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-4 border-t border-border bg-white">
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <Input
                    type="text"
                    value={newMessage}
                    onChange={(e) => {
                      setNewMessage(e.target.value)
                      handleTypingEvent()
                    }}
                    placeholder="Type a message..."
                    className="flex-1"
                  />
                  <Button
                    type="submit"
                    size="icon"
                    disabled={!newMessage.trim()}
                    aria-label="Send message"
                    className="rounded-full shadow-sm"
                  >
                    <Send />
                  </Button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center bg-surface/50">
              <div className="text-center">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm border border-border">
                  <Send className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-medium text-ink">Your Messages</h3>
                <p className="text-muted-foreground mt-1">
                  Select a conversation to start chatting
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
