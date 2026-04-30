import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { bookingsAPI } from '../api'
import { useBookings } from '../hooks/useBookings'
import { SPORT_META } from '../utils/constants'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Calendar, User, XCircle, Clock, CheckCircle, AlertCircle, TrendingUp, CreditCard, ArrowUpRight } from 'lucide-react'

const statusStyle = {
  confirmed: { icon: <CheckCircle size={11} />, cls: 'text-green-400',  bg: 'rgba(16,185,129,0.08)',  border: 'rgba(16,185,129,0.2)' },
  pending:   { icon: <AlertCircle  size={11} />, cls: 'text-yellow-400', bg: 'rgba(245,158,11,0.08)',  border: 'rgba(245,158,11,0.2)' },
  cancelled: { icon: <XCircle      size={11} />, cls: 'text-red-400',    bg: 'rgba(239,68,68,0.08)',   border: 'rgba(239,68,68,0.2)' },
}

const sportAccent = Object.fromEntries(Object.entries(SPORT_META).map(([k, v]) => [k, v.accent]))
const sportEmoji  = Object.fromEntries(Object.entries(SPORT_META).map(([k, v]) => [k, v.emoji]))

export default function Dashboard() {
  const { user } = useAuth()
  const { bookings, loading, refetch } = useBookings(user.id)
  const [tab, setTab] = useState('all')

  const handleCancel = async (id) => {
    if (!confirm('Cancel this booking?')) return
    const res = await bookingsAPI.cancel(id)
    if (res.error) return toast.error(res.error)
    toast.success('Booking cancelled')
    refetch()
  }

  const active   = bookings.filter(b => b.status !== 'cancelled')
  const paid     = bookings.filter(b => b.payment_status === 'paid')
  const sports   = [...new Set(active.map(b => b.game_name).filter(Boolean))]

  const filtered = tab === 'active'    ? active
    : tab === 'cancelled' ? bookings.filter(b => b.status === 'cancelled')
    : bookings

  return (
    <div className="min-h-screen pt-20 pb-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-64 pointer-events-none"
        style={{background:'linear-gradient(180deg, rgba(139,92,246,0.03) 0%, transparent 100%)'}} />

      <div className="max-w-5xl mx-auto px-4 relative">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-12">
          <div>
            <p className="text-xs font-black tracking-widest text-white/15 uppercase mb-2">Dashboard</p>
            <h1 className="text-3xl font-black text-white">
              {user.name.split(' ')[0]}<span className="text-white/20">.</span>
            </h1>
            <p className="text-white/20 text-xs mt-1">{user.email}</p>
          </div>
          <Link to="/" className="btn-ghost flex items-center gap-2 self-start text-xs py-2.5 px-4">
            Browse Sports <ArrowUpRight size={13} />
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {[
            { icon: Calendar,   label: 'Active',  value: active.length,   accent: '#8b5cf6' },
            { icon: TrendingUp, label: 'Total',   value: bookings.length, accent: '#3b82f6' },
            { icon: User,       label: 'Sports',  value: sports.length,   accent: '#10b981' },
            { icon: CreditCard, label: 'Paid',    value: paid.length,     accent: '#f59e0b' },
          ].map(({ icon: Icon, label, value, accent }) => (
            <div key={label} className="glass p-5">
              <Icon size={14} className="mb-3" style={{color:accent}} />
              <p className="text-2xl font-black text-white">{value}</p>
              <p className="text-white/20 text-xs mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Sport tags */}
        {sports.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {sports.map(s => {
              const accent = sportAccent[s] || '#8b5cf6'
              return (
                <span key={s} className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full"
                  style={{background:`${accent}12`,color:accent,border:`1px solid ${accent}25`}}>
                  {sportEmoji[s]} {s}
                </span>
              )
            })}
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-0 mb-6 p-1 rounded-xl w-fit"
          style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.06)'}}>
          {[['all','All'], ['active','Active'], ['cancelled','Cancelled']].map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${tab === key ? 'bg-white text-black' : 'text-white/30 hover:text-white/60'}`}>
              {label}
            </button>
          ))}
        </div>

        {/* Bookings */}
        {loading ? (
          <div className="space-y-2">
            {[...Array(3)].map((_, i) => <div key={i} className="glass animate-pulse h-16 rounded-xl" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="glass p-16 text-center">
            <p className="text-4xl mb-3">🏆</p>
            <p className="text-white/20 text-sm">No bookings yet.</p>
            <Link to="/" className="text-white/40 hover:text-white text-xs mt-2 inline-block transition-colors">Browse sports →</Link>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map(b => {
              const accent = sportAccent[b.game_name] || '#8b5cf6'
              const s = statusStyle[b.status] || statusStyle.pending
              return (
                <div key={b.id} className={`glass-hover p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${b.status === 'cancelled' ? 'opacity-40' : ''}`}>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                      style={{background:`${accent}12`,border:`1px solid ${accent}20`}}>
                      {sportEmoji[b.game_name] || '🏆'}
                    </div>
                    <div>
                      <p className="font-bold text-white text-sm">{b.game_name}</p>
                      <div className="flex flex-wrap gap-3 text-xs text-white/25 mt-0.5">
                        <span className="flex items-center gap-1"><Calendar size={10} /> {b.booking_date}</span>
                        <span className="flex items-center gap-1"><Clock size={10} /> {b.booking_time}</span>
                        {b.trainer_name && <span className="flex items-center gap-1"><User size={10} /> {b.trainer_name}</span>}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold"
                      style={{background:s.bg, border:`1px solid ${s.border}`}}>
                      {s.icon}
                      <span className={s.cls}>{b.status}</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold"
                      style={b.payment_status === 'paid'
                        ? {background:'rgba(16,185,129,0.08)',color:'#10b981',border:'1px solid rgba(16,185,129,0.2)'}
                        : {background:'rgba(255,255,255,0.03)',color:'rgba(255,255,255,0.2)',border:'1px solid rgba(255,255,255,0.06)'}}>
                      {b.payment_status === 'paid' ? '✓ Paid' : 'Unpaid'}
                    </span>
                    {b.status !== 'cancelled' && (
                      <button onClick={() => handleCancel(b.id)} className="btn-danger flex items-center gap-1">
                        <XCircle size={11} /> Cancel
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
