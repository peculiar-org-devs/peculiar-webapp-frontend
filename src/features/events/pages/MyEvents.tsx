import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calendar, MapPin, Edit2, Trash2 } from 'lucide-react'
import { api } from '../../../lib/api'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'

interface Event {
  id: string
  title: string
  description: string
  startDate: string
  locationName: string
  eventType: { id: string; name: string }
}

export default function MyEvents() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editData, setEditData] = useState({
    title: '',
    description: '',
    locationName: '',
    startDate: '',
  })
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)
  const limit = 20

  const fetchEvents = () => {
    setLoading(true)
    api
      .get<any>(`/events/my?page=${page}&limit=${limit}`)
      .then((response) => {
        setEvents(response.data || response)
        if (response.meta) {
          setTotalPages(response.meta.totalPages)
          setTotal(response.meta.total)
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchEvents()
  }, [page])

  const handleEdit = (event: Event) => {
    setEditingId(event.id)
    setEditData({
      title: event.title,
      description: event.description || '',
      locationName: event.locationName || '',
      startDate: event.startDate
        ? new Date(event.startDate).toISOString().slice(0, 16)
        : '',
    })
  }

  const handleSave = async (eventId: string) => {
    try {
      await api.put(`/events/${eventId}`, editData)
      setEditingId(null)
      fetchEvents()
    } catch (err: any) {
      alert(err.message || 'Failed to update event')
    }
  }

  const handleDelete = async (eventId: string) => {
    if (!confirm('Delete this event? This cannot be undone.')) return

    try {
      await api.delete(`/events/${eventId}`)
      fetchEvents()
    } catch (err: any) {
      alert(err.message || 'Failed to delete event')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
          className="w-8 h-8 border-3 rounded-full border-t-transparent border-violet-normal border-t-transparent"
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-surface font-satoshi">
      <div className="py-10 px-6 bg-yellow-normal">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-violet-normal">My Events</h1>
          <p className="text-sm opacity-70 mt-1 text-violet-normal">
            Manage your event details.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">
        {events.length === 0 ? (
          <div className="py-20 text-center">
            <Calendar
              size={48}
              className="mx-auto mb-4 text-muted-foreground/60"
            />
            <h3 className="text-lg font-bold text-muted-foreground mb-1">
              No events yet
            </h3>
            <p className="text-sm text-muted-foreground">
              Your events will appear here.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-2xl shadow-sm p-5"
              >
                {editingId === event.id ? (
                  <div className="space-y-3">
                    <Input
                      type="text"
                      value={editData.title}
                      onChange={(e) =>
                        setEditData({ ...editData, title: e.target.value })
                      }
                      placeholder="Event title"
                    />
                    <Input
                      type="text"
                      value={editData.locationName}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          locationName: e.target.value,
                        })
                      }
                      placeholder="Location"
                    />
                    <Input
                      type="datetime-local"
                      value={editData.startDate}
                      onChange={(e) =>
                        setEditData({ ...editData, startDate: e.target.value })
                      }
                    />
                    <Textarea
                      value={editData.description}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          description: e.target.value,
                        })
                      }
                      rows={2}
                      placeholder="Description"
                    />
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleSave(event.id)}
                        className="flex-1"
                      >
                        Save
                      </Button>
                      <Button
                        variant="neutral"
                        size="sm"
                        onClick={() => setEditingId(null)}
                        className="flex-1"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-ink">{event.title}</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {event.eventType?.name}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(event)}
                          aria-label="Edit event"
                          className="size-8"
                        >
                          <Edit2 />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(event.id)}
                          aria-label="Delete event"
                          className="size-8 text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 />
                        </Button>
                      </div>
                    </div>
                    {event.description && (
                      <p className="text-sm text-ink/70 mb-3">
                        {event.description}
                      </p>
                    )}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {event.startDate
                          ? new Date(event.startDate).toLocaleDateString(
                              'en-NG',
                              {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                              },
                            )
                          : '—'}
                      </span>
                      {event.locationName && (
                        <span className="flex items-center gap-1">
                          <MapPin size={14} />
                          {event.locationName}
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-8">
            <Button
              variant="neutral"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Previous
            </Button>
            <span className="text-sm text-ink/70">
              Page {page} of {totalPages} ({total} total)
            </span>
            <Button
              variant="neutral"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
