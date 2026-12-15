import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { RefreshCw } from 'lucide-react'
import { api } from '../../../lib/api'
import { Button } from '@/components/ui/button'

interface LedgerEntry {
  id: string
  bookingId?: string
  vendorId?: string
  type: string
  amount: number
  direction: string
  paystackReference?: string
  pagaReferenceNumber?: string
  pagaSubAccountId?: string
  status: string
  createdAt: string
}

interface DisputeItem {
  id: string
  bookingId: string
  reason: string
  status: string
  createdAt: string
}

export default function AdminPortalView() {
  const [activeTab, setActiveTab] = useState<'ledger' | 'disputes'>('ledger')
  const [entries, setEntries] = useState<LedgerEntry[]>([])
  const [disputes, setDisputes] = useState<DisputeItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [activeTab])

  const fetchData = () => {
    setLoading(true)
    if (activeTab === 'ledger') {
      api
        .get<{ data: LedgerEntry[] }>('/admin/ledger')
        .then((res) => setEntries(res.data || []))
        .catch(() => setEntries([]))
        .finally(() => setLoading(false))
    } else {
      api
        .get<{ data: DisputeItem[] }>('/admin/disputes')
        .then((res) => setDisputes(res.data || []))
        .catch(() => setDisputes([]))
        .finally(() => setLoading(false))
    }
  }

  return (
    <div className="min-h-screen bg-surface p-6 font-satoshi">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-ink">
              Admin Management Portal
            </h1>
            <p className="text-xs text-muted-foreground mt-1">
              Platform double-entry financial ledger & dispute control
            </p>
          </div>
          <Button
            variant="neutral"
            size="sm"
            icon={<RefreshCw className={loading ? 'animate-spin' : ''} />}
            iconPosition="left"
            onClick={fetchData}
            className="rounded-xl shadow-sm"
          >
            Refresh Audit Data
          </Button>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-border mb-6">
          <button
            onClick={() => setActiveTab('ledger')}
            className={`pb-3 px-5 font-semibold text-sm border-b-2 transition-colors ${
              activeTab === 'ledger'
                ? 'border-violet-normal text-violet-normal'
                : 'border-transparent text-muted-foreground hover:text-ink/70'
            }`}
          >
            Financial Ledger Audit
          </button>
          <button
            onClick={() => setActiveTab('disputes')}
            className={`pb-3 px-5 font-semibold text-sm border-b-2 transition-colors ${
              activeTab === 'disputes'
                ? 'border-violet-normal text-violet-normal'
                : 'border-transparent text-muted-foreground hover:text-ink/70'
            }`}
          >
            Active Disputes & Payout Freezes
          </button>
        </div>

        {/* Tab Content */}
        {loading ? (
          <div className="flex items-center justify-center p-12">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              className="w-6 h-6 border-2 border-violet-normal border-t-transparent rounded-full"
            />
          </div>
        ) : activeTab === 'ledger' ? (
          <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
            <div className="p-4 border-b border-border bg-surface/50 flex items-center justify-between text-xs text-muted-foreground">
              <span className="font-semibold uppercase tracking-wider">
                System Audit Trail
              </span>
              <span>Showing last recorded double-entry events</span>
            </div>
            {entries.length === 0 ? (
              <div className="p-12 text-center text-muted-foreground text-sm">
                No ledger audit entries recorded yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-surface text-muted-foreground uppercase tracking-wider font-semibold">
                    <tr>
                      <th className="p-4">Type</th>
                      <th className="p-4">Amount</th>
                      <th className="p-4">Direction</th>
                      <th className="p-4">Reference (Paystack / Paga)</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Timestamp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-ink/70 font-mono">
                    {entries.map((entry) => (
                      <tr key={entry.id} className="hover:bg-surface/50">
                        <td className="p-4 font-semibold text-violet-dark font-satoshi">
                          {entry.type}
                        </td>
                        <td className="p-4 font-bold text-ink">
                          ₦{Number(entry.amount).toLocaleString()}
                        </td>
                        <td className="p-4">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              entry.direction === 'CREDIT'
                                ? 'bg-success/10 text-success'
                                : 'bg-warning/10 text-warning'
                            }`}
                          >
                            {entry.direction}
                          </span>
                        </td>
                        <td className="p-4 text-muted-foreground">
                          {entry.paystackReference ||
                            entry.pagaReferenceNumber ||
                            '—'}
                        </td>
                        <td className="p-4">
                          <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-success/10 text-success">
                            {entry.status}
                          </span>
                        </td>
                        <td className="p-4 text-muted-foreground font-satoshi">
                          {new Date(entry.createdAt).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
            <h3 className="text-sm font-bold text-ink mb-4">
              Dispute Cases & Escrow Freeze Signals
            </h3>
            {disputes.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground text-sm">
                No active dispute freezes reported.
              </div>
            ) : (
              <div className="space-y-4">
                {disputes.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl border border-border flex justify-between items-center"
                  >
                    <div>
                      <p className="font-semibold text-sm text-ink">
                        Booking: {item.bookingId}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Reason: {item.reason}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-destructive/10 text-destructive">
                      FROZEN
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
