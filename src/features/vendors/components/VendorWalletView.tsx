import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wallet, ShieldCheck, ArrowUpRight, Lock, CreditCard, Clock } from 'lucide-react';
import { api } from '../../../lib/api';

interface WalletData {
  availableBalance: number;
  lockedBalance: number;
  totalEarnings: number;
}

interface PagaAccountData {
  pagaSubAccountId: string;
  pagaNuban: string;
  pagaPhone: string;
  isActive: boolean;
}

interface WithdrawalItem {
  id: string;
  amount: number;
  status: string;
  createdAt: string;
}

export default function VendorWalletView() {
  const [wallet, setWallet] = useState<WalletData | null>(null);
  const [pagaAccount, setPagaAccount] = useState<PagaAccountData | null>(null);
  const [withdrawals, setWithdrawals] = useState<WithdrawalItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([
      api.get<WalletData>('/vendors/me/wallet'),
      api.get<PagaAccountData>('/vendors/me/paga-account'),
      api.get<{ data: WithdrawalItem[] }>('/vendors/me/withdrawals'),
    ]).then(([walletRes, pagaRes, withdrawalsRes]) => {
      if (walletRes.status === 'fulfilled') setWallet(walletRes.value);
      if (pagaRes.status === 'fulfilled') setPagaAccount(pagaRes.value);
      if (withdrawalsRes.status === 'fulfilled' && withdrawalsRes.value.data) {
        setWithdrawals(withdrawalsRes.value.data);
      }
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
          className="w-6 h-6 border-2 rounded-full border-t-transparent border-purple-900"
        />
      </div>
    );
  }

  return (
    <div className="space-y-6 font-satoshi">
      {/* Wallet Balance Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Available Balance */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm"
        >
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Available Balance</span>
            <Wallet size={18} className="text-emerald-500" />
          </div>
          <div className="text-2xl font-bold text-gray-900">
            ₦{wallet?.availableBalance?.toLocaleString() || '0.00'}
          </div>
          <p className="text-xs text-gray-400 mt-1">Ready for withdrawal to bank</p>
        </motion.div>

        {/* Locked Escrow Balance */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm"
        >
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Locked Escrow</span>
            <Lock size={18} className="text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-gray-900">
            ₦{wallet?.lockedBalance?.toLocaleString() || '0.00'}
          </div>
          <div className="flex items-center gap-1 text-xs text-amber-600 mt-1">
            <ShieldCheck size={12} />
            <span>Secured in Paga Sub-Account</span>
          </div>
        </motion.div>

        {/* Total Earnings */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm"
        >
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Earnings</span>
            <ArrowUpRight size={18} className="text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">
            ₦{wallet?.totalEarnings?.toLocaleString() || '0.00'}
          </div>
          <p className="text-xs text-gray-400 mt-1">Lifetime platform payout total</p>
        </motion.div>
      </div>

      {/* Paga Dedicated Virtual NUBAN Account Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="p-6 rounded-2xl text-white shadow-lg relative overflow-hidden"
        style={{ backgroundColor: '#3A2256' }}
      >
        <div className="flex justify-between items-start mb-6">
          <div>
            <span className="text-xs font-medium text-purple-200 uppercase tracking-widest">
              Dedicated Settlement Account
            </span>
            <h4 className="text-lg font-bold text-white mt-1">Paga Subsidiary Account</h4>
          </div>
          <CreditCard className="text-purple-300 opacity-80" size={28} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white/10 p-4 rounded-xl backdrop-blur-md">
          <div>
            <span className="text-xs text-purple-200">Virtual NUBAN</span>
            <p className="text-xl font-mono font-bold tracking-wider text-amber-300">
              {pagaAccount?.pagaNuban || 'Provisioning...'}
            </p>
          </div>
          <div>
            <span className="text-xs text-purple-200">Account ID</span>
            <p className="text-sm font-mono text-purple-100">{pagaAccount?.pagaSubAccountId || 'PAGA_SUB_—'}</p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-purple-200">
          <span className="flex items-center gap-1">
            <ShieldCheck size={14} className="text-emerald-400" />
            CBN-Compliant Fund Holding
          </span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-medium text-[10px]">
            Active
          </span>
        </div>
      </motion.div>

      {/* Recent Withdrawal History */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h4 className="text-sm font-bold text-gray-900 mb-4">Recent Withdrawals</h4>
        {withdrawals.length === 0 ? (
          <div className="text-center py-6 text-gray-400 text-sm">
            <Clock size={32} className="mx-auto mb-2 opacity-50" />
            No withdrawal history recorded yet.
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {withdrawals.map((item) => (
              <div key={item.id} className="py-3 flex justify-between items-center text-sm">
                <div>
                  <p className="font-semibold text-gray-800">₦{item.amount.toLocaleString()}</p>
                  <p className="text-xs text-gray-400">{new Date(item.createdAt).toLocaleDateString()}</p>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    item.status === 'COMPLETED'
                      ? 'bg-emerald-100 text-emerald-700'
                      : item.status === 'PENDING'
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
