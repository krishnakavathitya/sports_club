import { useGames } from '../hooks/useGames'
import GameCard from '../components/GameCard'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import { ArrowRight, Users, Calendar, Star, Zap, Shield, TrendingUp, Trophy } from 'lucide-react'

const stats = [
  { value: '5',    label: 'Sports',        suffix: '+' },
  { value: '500',  label: 'Members',       suffix: '+' },
  { value: '20',   label: 'Pro Trainers',  suffix: '+' },
  { value: '200',  label: 'Sessions/mo',   suffix: '+' },
]

const features = [
  { icon: Zap,        title: 'Instant Booking',   desc: 'Reserve your slot in seconds with real-time availability.',     accent: '#f59e0b' },
  { icon: Shield,     title: 'Verified Coaches',   desc: 'Every trainer is background-checked and certified.',            accent: '#8b5cf6' },
  { icon: TrendingUp, title: 'Track Progress',     desc: 'Detailed session history and performance analytics.',           accent: '#10b981' },
  { icon: Trophy,     title: 'Compete & Win',      desc: 'Join club tournaments and earn recognition.',                   accent: '#ef4444' },
]

const testimonials = [
  { name: 'Arjun M.',  role: 'Cricket Player',  text: 'My batting average improved by 40% in just 2 months. The coaching quality is exceptional.',  avatar: 'https://randomuser.me/api/portraits/men/10.jpg' },
  { name: 'Sneha P.',  role: 'Fitness Member',  text: 'Lost 10kg with a personalized plan. The trainers genuinely care about your progress.',        avatar: 'https://randomuser.me/api/portraits/women/10.jpg' },
  { name: 'Rohan S.',  role: 'Football Player', text: 'Best football coaching in the city. Tactical sessions changed how I read the game.',          avatar: 'https://randomuser.me/api/portraits/men/11.jpg' },
]

export default function Home() {
  const { games, loading } = useGames()

  return (
    <div className="overflow-x-hidden">

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-14 px-4 overflow-hidden">

        {/* Background elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Radial gradient center */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
            style={{background:'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)'}} />
          {/* Grid */}
          <div className="absolute inset-0 opacity-[0.015]"
            style={{backgroundImage:'linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)',backgroundSize:'80px 80px'}} />
          {/* Floating orbs */}
          <div className="absolute top-1/4 left-1/6 w-64 h-64 rounded-full blur-3xl opacity-20"
            style={{background:'radial-gradient(circle, #8b5cf6, transparent)'}} />
          <div className="absolute bottom-1/3 right-1/6 w-48 h-48 rounded-full blur-3xl opacity-15"
            style={{background:'radial-gradient(circle, #3b82f6, transparent)'}} />
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          {/* Pill badge */}
{/* Headline */}
          <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tight mb-6">
            <span className="block text-white">The Future of</span>
            <span className="block" style={{background:'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.4) 100%)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>
              Sports Training
            </span>
          </h1>

          <p className="text-white/30 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed font-light">
            Book elite coaches, join competitive sports, and track every milestone — all in one place.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-20">
            <a href="#sports" className="btn-primary flex items-center justify-center gap-2 text-sm px-7 py-3">
              Browse Sports <ArrowRight size={15} />
            </a>
           
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto">
            {stats.map(({ value, label, suffix }) => (
              <div key={label} className="glass py-4 px-3 text-center">
                <div className="text-2xl font-black text-white">{value}<span className="text-white/30">{suffix}</span></div>
                <div className="text-white/25 text-xs mt-0.5 font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
        </div>
      </section>

      {/* ── Sports ── */}
      <section id="sports" className="max-w-7xl mx-auto px-4 py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <p className="text-xs font-black tracking-widest text-white/20 uppercase mb-3">— Available Sports</p>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Choose Your<br />Discipline
            </h2>
          </div>
          <p className="text-white/25 text-sm max-w-xs leading-relaxed">
            15 professional sports. Expert coaches. Flexible scheduling. One platform.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="glass animate-pulse h-64 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {games.map(game => <GameCard key={game.id} game={game} />)}
          </div>
        )}
      </section>

      {/* ── Features ── */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{background:'linear-gradient(180deg, transparent, rgba(139,92,246,0.03) 50%, transparent)'}} />
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-xs font-black tracking-widest text-white/20 uppercase mb-3">— Why SportClub</p>
            <h2 className="text-4xl md:text-5xl font-black text-white">Built Different</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map(({ icon: Icon, title, desc, accent }) => (
              <div key={title} className="glass-hover p-6 group">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
                  style={{background:`${accent}12`,border:`1px solid ${accent}25`}}>
                  <Icon size={18} style={{color:accent}} />
                </div>
                <h3 className="font-bold text-white text-sm mb-2">{title}</h3>
                <p className="text-white/25 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="max-w-7xl mx-auto px-4 py-28">
        <div className="text-center mb-16">
          <p className="text-xs font-black tracking-widest text-white/20 uppercase mb-3">— Testimonials</p>
          <h2 className="text-4xl md:text-5xl font-black text-white">Real Results</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {testimonials.map(({ name, role, text, avatar }) => (
            <div key={name} className="glass-hover p-6">
              {/* Stars */}
              <div className="flex gap-0.5 mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="text-yellow-400" fill="currentColor" />
                ))}
              </div>
              <p className="text-white/40 text-sm leading-relaxed mb-6">"{text}"</p>
              <div className="flex items-center gap-3 pt-4" style={{borderTop:'1px solid rgba(255,255,255,0.05)'}}>
                <img src={avatar} alt={name} className="w-9 h-9 rounded-xl object-cover" style={{border:'1px solid rgba(255,255,255,0.1)'}} />
                <div>
                  <p className="font-bold text-white text-sm">{name}</p>
                  <p className="text-white/25 text-xs">{role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Footer ── */}
      <Footer />
    </div>
  )
}
