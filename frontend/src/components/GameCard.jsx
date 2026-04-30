import { Link } from 'react-router-dom'
import { ArrowUpRight, Users } from 'lucide-react'
import { SPORT_META } from '../utils/constants'

export default function GameCard({ game }) {
  const m = SPORT_META[game.name] || { accent: '#8b5cf6', label: 'SPORT', emoji: '🏆' }

  return (
    <Link to={`/games/${game.id}`} className="group block">
      <div className="glass-hover overflow-hidden relative" style={{background:'rgba(255,255,255,0.02)'}}>

        {/* Accent top line */}
        <div className="h-px w-full" style={{background:`linear-gradient(90deg, ${m.accent}60, transparent)`}} />

        {/* Image */}
        <div className="relative h-44 overflow-hidden">
          <img src={game.image_url} alt={game.name}
            className="w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700" />
          <div className="absolute inset-0" style={{background:'linear-gradient(to top, #060608 0%, transparent 60%)'}} />

          {/* Top badges */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
            <span className="text-[10px] font-black tracking-widest px-2.5 py-1 rounded-full"
              style={{background:`${m.accent}20`,color:m.accent,border:`1px solid ${m.accent}30`}}>
              {m.label}
            </span>
            <span className="flex items-center gap-1 text-[10px] text-white/40 bg-black/40 backdrop-blur px-2 py-1 rounded-full">
              <Users size={9} /> {game.available_slots}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">{m.emoji}</span>
                <h3 className="font-black text-white text-base tracking-tight">{game.name}</h3>
              </div>
              <p className="text-white/30 text-xs leading-relaxed line-clamp-2">{game.description}</p>
            </div>
            <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
              style={{background:`${m.accent}15`,border:`1px solid ${m.accent}30`}}>
              <ArrowUpRight size={14} style={{color:m.accent}} />
            </div>
          </div>

          {/* Equipment tags */}
          <div className="flex flex-wrap gap-1.5 pt-3" style={{borderTop:'1px solid rgba(255,255,255,0.05)'}}>
            {game.equipment?.split(',').slice(0,3).map(e => (
              <span key={e} className="text-[10px] text-white/25 bg-white/[0.03] border border-white/[0.06] px-2 py-0.5 rounded-full">
                {e.trim()}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}
