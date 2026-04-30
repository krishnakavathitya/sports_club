import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { LogOut, LayoutDashboard, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [open, setOpen] = useState(false)

  const handleLogout = () => { logout(); navigate('/'); setOpen(false) }
  const isActive = (p) => location.pathname === p

  return (
    <nav className="fixed top-0 left-0 right-0 z-50" style={{background:'rgba(6,6,8,0.8)',backdropFilter:'blur(24px)',borderBottom:'1px solid rgba(255,255,255,0.05)'}}>
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="relative w-7 h-7">
            <div className="absolute inset-0 bg-white rounded-lg rotate-45 scale-75 opacity-20 group-hover:opacity-30 transition-opacity" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white font-black text-sm">S</span>
            </div>
          </div>
          <span className="font-black text-base tracking-tight text-white">
            SPORT<span className="text-white/30">CLUB</span>
          </span>
        </Link>

        {/* Center nav */}
        <div className="hidden md:flex items-center gap-1">
          <Link to="/"
            className={`px-3.5 py-1.5 rounded-lg text-sm transition-all ${isActive('/') ? 'text-white bg-white/8' : 'text-white/40 hover:text-white/80'}`}>
            Home
          </Link>
          <button
            onClick={() => { navigate('/'); setTimeout(() => document.getElementById('sports')?.scrollIntoView({ behavior: 'smooth' }), 100) }}
            className="px-3.5 py-1.5 rounded-lg text-sm transition-all text-white/40 hover:text-white/80">
            Sports
          </button>
          {user && (
            <Link to="/dashboard"
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm transition-all ${isActive('/dashboard') ? 'text-white bg-white/8' : 'text-white/40 hover:text-white/80'}`}>
              <LayoutDashboard size={13} /> Dashboard
            </Link>
          )}
        </div>

        {/* Right */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl" style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.07)'}}>
                <div className="w-5 h-5 rounded-md bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-[10px] font-black">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-xs text-white/60 font-medium">{user.name}</span>
              </div>
              <button onClick={handleLogout} className="flex items-center gap-1.5 text-white/30 hover:text-white/70 text-xs transition-colors">
                <LogOut size={13} /> Sign out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="text-white/40 hover:text-white text-sm transition-colors px-3 py-1.5">Sign in</Link>
              <Link to="/register" className="btn-primary text-sm py-2 px-4">Get started</Link>
            </div>
          )}
        </div>

        <button className="md:hidden text-white/40 hover:text-white p-1.5 transition-colors" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden px-4 pb-4 pt-2 flex flex-col gap-1" style={{background:'rgba(6,6,8,0.95)',borderTop:'1px solid rgba(255,255,255,0.05)'}}>
          <Link to="/" onClick={() => setOpen(false)} className="px-3 py-2.5 text-sm text-white/50 hover:text-white rounded-lg hover:bg-white/5 transition-all">Home</Link>
          <button onClick={() => { setOpen(false); navigate('/'); setTimeout(() => document.getElementById('sports')?.scrollIntoView({ behavior: 'smooth' }), 100) }}
            className="px-3 py-2.5 text-sm text-white/50 hover:text-white rounded-lg hover:bg-white/5 transition-all text-left">Sports</button>
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setOpen(false)} className="px-3 py-2.5 text-sm text-white/50 hover:text-white rounded-lg hover:bg-white/5 transition-all">Dashboard</Link>
              <button onClick={handleLogout} className="px-3 py-2.5 text-sm text-red-400/60 hover:text-red-400 rounded-lg hover:bg-white/5 transition-all text-left">Sign out</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)} className="px-3 py-2.5 text-sm text-white/50 hover:text-white rounded-lg hover:bg-white/5 transition-all">Sign in</Link>
              <Link to="/register" onClick={() => setOpen(false)} className="btn-primary text-sm text-center mt-1">Get started</Link>
            </>
          )}
        </div>
      )}
    </nav>
  )
}
