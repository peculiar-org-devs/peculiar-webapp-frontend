import { useState, useEffect } from 'react'
import { Bell, Check, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { api } from '../lib/api'
import { Button } from '@/components/ui/button'

interface NotificationItem {
  id: string
  title: string
  message: string
  isRead: boolean
  createdAt: string
}

export default function NotificationBell() {
  const [isOpen, setIsOpen] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)
  const [notifications, setNotifications] = useState<NotificationItem[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchUnreadCount()
    const interval = setInterval(fetchUnreadCount, 30000)
    return () => clearInterval(interval)
  }, [])

  const fetchUnreadCount = () => {
    api
      .get<{ count: number }>('/notifications/unread-count')
      .then((res) => setUnreadCount(res.count || 0))
      .catch(() => setUnreadCount(0))
  }

  const fetchNotifications = () => {
    setLoading(true)
    api
      .get<{ data: NotificationItem[] }>('/notifications')
      .then((res) => setNotifications(res.data || []))
      .catch(() => setNotifications([]))
      .finally(() => setLoading(false))
  }

  const toggleDropdown = () => {
    if (!isOpen) {
      fetchNotifications()
    }
    setIsOpen(!isOpen)
  }

  const markAsRead = (id: string) => {
    api.put(`/notifications/${id}/read`, {}).then(() => {
      setNotifications((prev) =>
        prev.map((item) => (item.id === id ? { ...item, isRead: true } : item)),
      )
      setUnreadCount((prev) => Math.max(0, prev - 1))
    })
  }

  return (
    <div className="relative font-satoshi">
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleDropdown}
        className="relative text-violet-normal"
        aria-label="Notifications"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-4 h-4 bg-destructive text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </Button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-border z-50 overflow-hidden"
            >
              <div className="p-4 border-b border-border flex items-center justify-between bg-yellow-normal">
                <div className="flex items-center gap-2">
                  <Bell className="text-violet-normal" size={16} />
                  <span className="font-bold text-sm text-violet-normal">
                    Notifications
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="size-7 text-muted-foreground"
                  aria-label="Close notifications"
                >
                  <X size={16} />
                </Button>
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-border">
                {loading ? (
                  <div className="p-6 text-center text-xs text-muted-foreground">
                    Loading notifications...
                  </div>
                ) : notifications.length === 0 ? (
                  <div className="p-6 text-center text-xs text-muted-foreground">
                    No notifications found.
                  </div>
                ) : (
                  notifications.map((item) => (
                    <div
                      key={item.id}
                      className={`p-3.5 flex items-start justify-between gap-3 text-xs transition-colors ${
                        item.isRead
                          ? 'bg-white'
                          : 'bg-violet-light/50 font-medium'
                      }`}
                    >
                      <div className="flex-1">
                        <p className="font-bold text-ink">{item.title}</p>
                        <p className="text-ink/70 mt-0.5 leading-relaxed">
                          {item.message}
                        </p>
                        <span className="text-[10px] text-muted-foreground mt-1 block">
                          {new Date(item.createdAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                      {!item.isRead && (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => markAsRead(item.id)}
                          className="size-7 text-violet-normal"
                          title="Mark as read"
                          aria-label="Mark as read"
                        >
                          <Check size={14} />
                        </Button>
                      )}
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
