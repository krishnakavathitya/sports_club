import { useParams, useNavigate } from 'react-router-dom'
import { useGame } from '../hooks/useGames'
import { useAuth } from '../context/AuthContext'
import { SPORT_META } from '../utils/constants'
import Spinner from '../components/ui/Spinner'
import Badge from '../components/ui/Badge'
import { ArrowLeft, Users, Star, Package, Calendar, CheckCircle, Clock } from 'lucide-react'

const learns = ['Core Fundamentals', 'Advanced Techniques', 'Physical Conditioning', 'Mental Toughness', 'Strategy & Tactics', 'Competition Prep']

export default function GameDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const { game, loading } = useGame(id)

  if (loading) return (
    <div className="min-h-screen pt-14 flex items-center justify-center">
      <Spinner size="lg" />
    </div>
  )

  if (!game || game.error) return (
    <div className="min-h-screen pt-14 flex items-center justify-center text-white/20 text-sm">Sport not found.</div>
  )

  const m = SPORT_META[game.name] || { accent: '#8b5cf6', label: 'SPORT', emoji: '🏆' }

  return (
    <div className="min-h-screen pt-14 pb-20">

      {/* Hero */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <img src={game.image_url} alt={game.name} className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0" style={{background:'linear-gradient(to top, #060608 20%, transparent 100%)'}} />
        <div className="absolute inset-0" style={{background:'linear-gradient(to right, #060608 0%, transparent 60%)'}} />

        {/* Accent line */}
        <div className="absolute top-0 left-0 right-0 h-px" style={{background:`linear-gradient(90deg, ${m.accent}80, transparent)`}} />
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-24 relative">
        {/* Back */}
        <button onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-white/25 hover:text-white/60 text-xs mb-6 transition-colors group">
          <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform" /> Back
        </button>

        {/* Title block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[10px] font-black tracking-widest px-2.5 py-1 rounded-full mb-3 inline-block"
              style={{background:`${m.accent}15`,color:m.accent,border:`1px solid ${m.accent}25`}}>
              {m.label}
            </span>
            <h1 className="text-5xl md:text-6xl font-black text-white leading-none flex items-center gap-4">
              {game.name} <span className="text-4xl">{m.emoji}</span>
            </h1>
            <div className="flex flex-wrap gap-4 mt-4">
              {[
                { icon: Users,    text: `${game.available_slots} slots open` },
                { icon: Star,     text: `${game.trainers?.length} trainers` },
                { icon: Clock,    text: '9 daily slots' },
              ].map(({ icon: Icon, text }) => (
                <span key={text} className="flex items-center gap-1.5 text-xs text-white/30">
                  <Icon size={12} style={{color:m.accent}} /> {text}
                </span>
              ))}
            </div>
          </div>
          <button
            onClick={() => user ? navigate(`/book/${id}`) : navigate('/login')}
            className="btn-primary flex items-center gap-2 text-sm self-start md:self-end px-6 py-3"
          >
            <Calendar size={15} />
            {user ? 'Book a Session' : 'Sign in to Book'}
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          <div className="md:col-span-2 space-y-4">

            {/* About */}
            <div className="glass p-6">
              <h2 className="text-xs font-black tracking-widest text-white/20 uppercase mb-3">About</h2>
              <p className="text-white/50 text-sm leading-relaxed">{game.description}</p>
            </div>

            {/* Equipment */}
            <div className="glass p-6">
              <h2 className="text-xs font-black tracking-widest text-white/20 uppercase mb-4 flex items-center gap-2">
                <Package size={12} /> Equipment
              </h2>
              <div className="flex flex-wrap gap-2">
                {game.equipment?.split(',').map(item => (
                  <span key={item} className="text-xs text-white/40 px-3 py-1.5 rounded-full"
                    style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.07)'}}>
                    {item.trim()}
                  </span>
                ))}
              </div>
            </div>

            {/* What you learn */}
            <div className="glass p-6">
              <h2 className="text-xs font-black tracking-widest text-white/20 uppercase mb-4">Curriculum</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {learns.map(item => (
                  <div key={item} className="flex items-center gap-2.5 text-white/40 text-sm">
                    <div className="w-4 h-4 rounded-md flex items-center justify-center flex-shrink-0"
                      style={{background:`${m.accent}15`,border:`1px solid ${m.accent}25`}}>
                      <CheckCircle size={9} style={{color:m.accent}} />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Trainers */}
            <div className="glass p-6">
              <h2 className="text-xs font-black tracking-widest text-white/20 uppercase mb-4">Your Coaches</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {game.trainers?.map(t => (
                  <div key={t.id} className="flex items-start gap-3 p-4 rounded-xl"
                    style={{background:'rgba(255,255,255,0.02)',border:'1px solid rgba(255,255,255,0.05)'}}>
                    <img src={t.image_url} alt={t.name} className="w-10 h-10 rounded-xl object-cover flex-shrink-0"
                      style={{border:'1px solid rgba(255,255,255,0.08)'}} />
                    <div>
                      <p className="font-bold text-white text-sm">{t.name}</p>
                      <p className="text-xs font-semibold mt-0.5" style={{color:m.accent}}>{t.specialty}</p>
                      <p className="text-white/25 text-xs mt-1 leading-relaxed">{t.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking card */}
          <div className="space-y-4">
            <div className="glass p-6 sticky top-20" style={{borderTop:`2px solid ${m.accent}40`}}>
              <div className="text-3xl mb-3">{m.emoji}</div>
              <h3 className="font-black text-white text-lg mb-0.5">{game.name}</h3>
              <p className="text-white/25 text-xs mb-6">Professional coaching session</p>

              <div className="space-y-3 mb-6">
                {[['Duration','60 min'],['Group Size','Max 10'],['Schedule','Mon – Sun'],['Fee',`₹${m.price}`]].map(([k,v]) => (
                  <div key={k} className="flex justify-between items-center text-sm py-2"
                    style={{borderBottom:'1px solid rgba(255,255,255,0.04)'}}>
                    <span className="text-white/25 text-xs">{k}</span>
                    <span className={`font-semibold text-xs ${k === 'Fee' ? '' : 'text-white/70'}`}
                      style={k === 'Fee' ? {color:m.accent} : {}}>
                      {v}
                    </span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => user ? navigate(`/book/${id}`) : navigate('/login')}
                className="w-full font-bold py-3 rounded-xl text-sm transition-all hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]"
                style={{background:m.accent,color:'#000'}}
              >
                {user ? 'Book Session →' : 'Sign in to Book →'}
              </button>

              {/* Availability bar */}
              <div className="mt-4">
                <div className="flex justify-between text-xs text-white/20 mb-1.5">
                  <span>Availability</span>
                  <span>{game.available_slots} slots left</span>
                </div>
                <div className="w-full h-1 rounded-full bg-white/5">
                  <div className="h-1 rounded-full transition-all"
                    style={{width:`${Math.min((game.available_slots/25)*100,100)}%`,background:m.accent}} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
