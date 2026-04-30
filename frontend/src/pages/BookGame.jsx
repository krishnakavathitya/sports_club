import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { gamesAPI, bookingsAPI, paymentsAPI } from '../api'
import { useAuth } from '../context/AuthContext'
import { SPORT_META, TIME_SLOTS } from '../utils/constants'
import toast from 'react-hot-toast'
import { Calendar, Clock, User, CreditCard, CheckCircle } from 'lucide-react'

export default function BookGame() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [game, setGame]       = useState(null)
  const [step, setStep]       = useState(1)
  const [form, setForm]       = useState({ trainer_id: '', booking_date: '', booking_time: '' })
  const [bookingId, setBookingId] = useState(null)
  const [loading, setLoading] = useState(false)

  const today = new Date().toISOString().split('T')[0]

  useEffect(() => { gamesAPI.getOne(id).then(setGame) }, [id])

  // Get price from SPORT_META, fallback 500
  const price = game ? (SPORT_META[game.name]?.price ?? 500) : 500
  const accent = game ? (SPORT_META[game.name]?.accent ?? '#8b5cf6') : '#8b5cf6'
  const emoji  = game ? (SPORT_META[game.name]?.emoji ?? '🏆') : '🏆'

  const handleBook = async (e) => {
    e.preventDefault()
    if (!form.booking_date || !form.booking_time) return toast.error('Please select date and time')
    setLoading(true)
    const res = await bookingsAPI.create({
      user_id: user.id, game_id: id,
      trainer_id: form.trainer_id || null,
      booking_date: form.booking_date,
      booking_time: form.booking_time,
    })
    setLoading(false)
    if (res.error) return toast.error(res.error)
    setBookingId(res.booking_id)
    setStep(2)
  }

  const handlePayment = async () => {
    setLoading(true)
    const res = await paymentsAPI.pay({ booking_id: bookingId, amount: price, method: 'card' })
    setLoading(false)
    if (res.error) return toast.error(res.error)
    setStep(3)
    toast.success('Payment successful!')
  }

  if (!game) return (
    <div className="min-h-screen pt-14 flex items-center justify-center">
      <div className="w-8 h-8 border border-white/10 border-t-white/40 rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="min-h-screen pt-20 pb-16 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none"
        style={{background:`radial-gradient(circle at 50% 0%, ${accent}08, transparent 60%)`}} />

      <div className="max-w-lg mx-auto px-4 relative">

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-3 mb-8">
          {[['Book', 1], ['Pay', 2], ['Done', 3]].map(([label, s]) => (
            <div key={s} className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black transition-all"
                  style={step >= s
                    ? {background: accent, color: '#000'}
                    : {background:'rgba(255,255,255,0.05)', color:'rgba(255,255,255,0.2)', border:'1px solid rgba(255,255,255,0.08)'}}>
                  {step > s ? '✓' : s}
                </div>
                <span className="text-xs font-semibold" style={{color: step >= s ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.2)'}}>{label}</span>
              </div>
              {s < 3 && <div className="w-8 h-px" style={{background: step > s ? accent : 'rgba(255,255,255,0.08)'}} />}
            </div>
          ))}
        </div>

        {/* Step 1 — Book */}
        {step === 1 && (
          <div className="glass p-6" style={{borderTop:`2px solid ${accent}50`}}>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">{emoji}</span>
              <div>
                <h1 className="text-xl font-black text-white">{game.name}</h1>
                <p className="text-xs font-bold mt-0.5" style={{color: accent}}>Session fee: ₹{price}</p>
              </div>
            </div>

            <form onSubmit={handleBook} className="space-y-5">
              <div>
                <label className="label flex items-center gap-1"><User size={11} /> Trainer (optional)</label>
                <select className="input" value={form.trainer_id} onChange={e => setForm({ ...form, trainer_id: e.target.value })} style={{colorScheme:"dark",background:"#111",color:"white"}}>
                  <option value="" style={{background:"#111",color:"white"}}>Auto-assign trainer</option>
                  {game.trainers?.map(t => (
                    <option key={t.id} value={t.id}>{t.name} — {t.specialty}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label flex items-center gap-1"><Calendar size={11} /> Date</label>
                <input type="date" required min={today} className="input"
                  value={form.booking_date}
                  onChange={e => setForm({ ...form, booking_date: e.target.value })} />
              </div>

              <div>
                <label className="label flex items-center gap-1"><Clock size={11} /> Time Slot</label>
                <div className="grid grid-cols-3 gap-2">
                  {TIME_SLOTS.map(t => (
                    <button key={t} type="button"
                      onClick={() => setForm({ ...form, booking_time: t })}
                      className="py-2 rounded-xl text-xs font-semibold transition-all"
                      style={form.booking_time === t
                        ? {background: accent, color: '#000', border:`1px solid ${accent}`}
                        : {background:'rgba(255,255,255,0.03)', color:'rgba(255,255,255,0.4)', border:'1px solid rgba(255,255,255,0.08)'}}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <button type="submit" disabled={loading}
                className="w-full font-bold py-3.5 rounded-xl text-sm transition-all hover:opacity-90 hover:scale-[1.01] disabled:opacity-40"
                style={{background: accent, color: '#000'}}>
                {loading ? 'Booking...' : 'Confirm Booking →'}
              </button>
            </form>
          </div>
        )}

        {/* Step 2 — Payment */}
        {step === 2 && (
          <div className="glass p-6 text-center" style={{borderTop:`2px solid ${accent}50`}}>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{background:`${accent}15`, border:`1px solid ${accent}25`}}>
              <CreditCard size={24} style={{color: accent}} />
            </div>
            <h2 className="text-xl font-black text-white mb-1">Complete Payment</h2>
            <p className="text-white/30 text-sm mb-6">One-time session fee for {game.name}</p>

            <div className="glass p-4 mb-6 text-left space-y-3">
              {[
                ['Sport',    `${emoji} ${game.name}`],
                ['Date',     form.booking_date],
                ['Time',     form.booking_time],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between text-sm py-1.5"
                  style={{borderBottom:'1px solid rgba(255,255,255,0.04)'}}>
                  <span className="text-white/30">{k}</span>
                  <span className="text-white/70 font-medium">{v}</span>
                </div>
              ))}
              <div className="flex justify-between font-black text-base pt-1">
                <span className="text-white/50">Total</span>
                <span style={{color: accent}}>₹{price}</span>
              </div>
            </div>

            <button onClick={handlePayment} disabled={loading}
              className="w-full font-bold py-3.5 rounded-xl text-sm transition-all hover:opacity-90 disabled:opacity-40"
              style={{background: accent, color: '#000'}}>
              {loading ? 'Processing...' : `Pay ₹${price} →`}
            </button>
          </div>
        )}

        {/* Step 3 — Confirmed */}
        {step === 3 && (
          <div className="glass p-8 text-center" style={{borderTop:'2px solid rgba(16,185,129,0.5)'}}>
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{background:'rgba(16,185,129,0.1)', border:'1px solid rgba(16,185,129,0.2)'}}>
              <CheckCircle size={30} className="text-green-400" />
            </div>
            <h2 className="text-xl font-black text-white mb-1">Booking Confirmed!</h2>
            <p className="text-white/30 text-sm mb-6">Your session is booked and payment received.</p>

            <div className="glass p-4 mb-6 text-left space-y-3">
              {[
                ['Sport',      `${emoji} ${game.name}`],
                ['Date & Time',`${form.booking_date} at ${form.booking_time}`],
                ['Amount Paid',`₹${price}`],
                ['Booking ID', `#${bookingId}`],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between text-sm py-1.5"
                  style={{borderBottom:'1px solid rgba(255,255,255,0.04)'}}>
                  <span className="text-white/30">{k}</span>
                  <span className={`font-medium ${k === 'Amount Paid' ? 'text-green-400' : 'text-white/70'}`}>{v}</span>
                </div>
              ))}
            </div>

            <button onClick={() => navigate('/dashboard')}
              className="w-full font-bold py-3.5 rounded-xl text-sm bg-white text-black hover:bg-white/90 transition-all">
              Go to Dashboard →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}


