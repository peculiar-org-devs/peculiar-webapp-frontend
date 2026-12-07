import { useState, useEffect } from 'react';
import { Bell, Check, Trash2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../lib/api';

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export default function NotificationBell() {
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchUnreadCount();
    const interval = setInterval(fetchUnreadCount, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchUnreadCount = () => {
    api.get<{ count: number }>('/notifications/unread-count')
      .then((res) => setUnreadCount(res.count || 0))
      .catch(() => setUnreadCount(0));
  };

  const fetchNotifications = () => {
    setLoading(true);
    api.get<{ data: NotificationItem[] }>('/notifications')
      .then((res) => setNotifications(res.data || []))
      .catch(() => setNotifications([]))
      .finally(() => setLoading(false));
  };

  const toggleDropdown = () => {
    if (!isOpen) {
      fetchNotifications();
    }
    setIsOpen(!isOpen);
  };

  const markAsRead = (id: string) => {
    api.put(`/notifications/${id}/read`, {}).then(() => {
      setNotifications((prev) =>
        prev.map((item) => (item.id === id ? { ...item, isRead: true } : item))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    });
  };

  return (
    <div className="relative font-satoshi">
      <button
        onClick={toggleDropdown}
        className="p-2 hover:bg-gray-100 rounded-xl transition-colors relative"
        style={{ color: '#3A2256' }}
        aria-label="Notifications"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden"
            >
              <div className="p-4 border-b border-gray-100 flex items-center justify-between" style={{ backgroundColor: '#F7E6CA' }}>
                <div className="flex items-center gap-2">
                  <Bell size={16} style={{ color: '#3A2256' }} />
                  <span className="font-bold text-sm" style={{ color: '#3A2256' }}>Notifications</span>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-gray-700">
                  <X size={16} />
                </button>
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-gray-50">
                {loading ? (
                  <div className="p-6 text-center text-xs text-gray-400">Loading notifications...</div>
                ) : notifications.length === 0 ? (
                  <div className="p-6 text-center text-xs text-gray-400">No notifications found.</div>
                ) : (
                  notifications.map((item) => (
                    <div
                      key={item.id}
                      className={`p-3.5 flex items-start justify-between gap-3 text-xs transition-colors ${
                        item.isRead ? 'bg-white' : 'bg-purple-50/50 font-medium'
                      }`}
                    >
                      <div className="flex-1">
                        <p className="font-bold text-gray-900">{item.title}</p>
                        <p className="text-gray-600 mt-0.5 leading-relaxed">{item.message}</p>
                        <span className="text-[10px] text-gray-400 mt-1 block">
                          {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      {!item.isRead && (
                        <button
                          onClick={() => markAsRead(item.id)}
                          className="p-1 text-purple-700 hover:bg-purple-100 rounded-md transition-colors"
                          title="Mark as read"
                        >
                          <Check size={14} />
                        </button>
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
  );
}
