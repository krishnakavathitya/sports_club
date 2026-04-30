import { Link } from 'react-router-dom'

const links = [['/', 'Home'], ['/login', 'Login'], ['/register', 'Register'], ['/dashboard', 'Dashboard']]

export default function Footer() {
  return (
    <footer className="px-4 pb-10" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="max-w-7xl mx-auto pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-white rounded-md flex items-center justify-center">
            <span className="text-black font-black text-xs">S</span>
          </div>
          <span className="font-black text-sm text-white/40">SPORTCLUB</span>
        </div>
        <div className="flex gap-6 text-xs text-white/20">
          {links.map(([to, label]) => (
            <Link key={to} to={to} className="hover:text-white/60 transition-colors">{label}</Link>
          ))}
        </div>
        <p className="text-white/15 text-xs">© 2026 SportClub</p>
      </div>
    </footer>
  )
}
