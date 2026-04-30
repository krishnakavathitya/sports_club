import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authAPI } from '../api'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    const res = await authAPI.login(form)
    setLoading(false)
    if (res.error) return toast.error(res.error)
    login(res.user)
    toast.success(`Welcome back, ${res.user.name}`)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-14 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
          style={{background:'radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 70%)'}} />
        <div className="absolute inset-0 opacity-[0.015]"
          style={{backgroundImage:'linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)',backgroundSize:'60px 60px'}} />
      </div>

      <div className="w-full max-w-sm relative">
        {/* Header */}
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-8 group">
            <div className="w-6 h-6 bg-white rounded-md flex items-center justify-center group-hover:bg-white/90 transition-colors">
              <span className="text-black font-black text-xs">S</span>
            </div>
            <span className="font-black text-sm text-white/40 group-hover:text-white/60 transition-colors">SPORTCLUB</span>
          </Link>
          <h1 className="text-3xl font-black text-white mb-1">Sign in</h1>
          <p className="text-white/25 text-sm">Welcome back. Enter your details.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Email</label>
            <input type="email" required className="input" placeholder="you@example.com"
              value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="label">Password</label>
            <div className="relative">
              <input type={showPass ? 'text' : 'password'} required className="input pr-11" placeholder="••••••••"
                value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
              <button type="button" onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/20 hover:text-white/50 transition-colors">
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <button type="submit" disabled={loading}
            className="btn-primary w-full flex items-center justify-center gap-2 py-3.5 text-sm mt-2">
            {loading
              ? <div className="w-4 h-4 border border-black/20 border-t-black/60 rounded-full animate-spin" />
              : <><ArrowRight size={15} /> Sign in</>}
          </button>
        </form>

      </div>
    </div>
  )
}

