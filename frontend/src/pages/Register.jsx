import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authAPI } from '../api'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import { Eye, EyeOff, ArrowRight, CheckCircle } from 'lucide-react'

const perks = ['Book sessions instantly', 'Access certified coaches', 'Track your progress', 'Cancel anytime']

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const strength = Math.min(Math.floor(form.password.length / 3), 4)
  const strengthColor = ['#ef4444','#f59e0b','#10b981','#10b981'][strength - 1] || 'transparent'

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters')
    setLoading(true)
    const res = await authAPI.register(form)
    setLoading(false)
    if (res.error) return toast.error(res.error)
    login(res.user)
    toast.success('Account created!')
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-14 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{background:'radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 70%)'}} />
        <div className="absolute inset-0 opacity-[0.015]"
          style={{backgroundImage:'linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)',backgroundSize:'60px 60px'}} />
      </div>

      <div className="w-full max-w-3xl grid md:grid-cols-2 gap-16 items-center relative">

        {/* Left */}
        <div className="hidden md:block">
          <Link to="/" className="inline-flex items-center gap-2 mb-10 group">
            <div className="w-6 h-6 bg-white rounded-md flex items-center justify-center">
              <span className="text-black font-black text-xs">S</span>
            </div>
            <span className="font-black text-sm text-white/40">SPORTCLUB</span>
          </Link>
          <h2 className="text-5xl font-black text-white leading-tight mb-4">
            Start your<br />
            <span style={{color:'rgba(255,255,255,0.3)'}}>journey.</span>
          </h2>
          <p className="text-white/20 text-sm leading-relaxed mb-8">
            Join hundreds of athletes who train smarter and achieve more.
          </p>
          <ul className="space-y-3">
            {perks.map(p => (
              <li key={p} className="flex items-center gap-3 text-white/30 text-sm">
                <CheckCircle size={14} className="text-white/20 flex-shrink-0" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Right */}
        <div>
          <div className="mb-7 md:hidden">
            <Link to="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-6 h-6 bg-white rounded-md flex items-center justify-center">
                <span className="text-black font-black text-xs">S</span>
              </div>
              <span className="font-black text-sm text-white/40">SPORTCLUB</span>
            </Link>
            <h1 className="text-3xl font-black text-white">Create account</h1>
          </div>

          <div className="hidden md:block mb-7">
            <h2 className="text-3xl font-black text-white mb-1">Create account</h2>
            <p className="text-white/20 text-sm">Free forever. No credit card needed.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Full Name</label>
              <input type="text" required className="input" placeholder="John Doe"
                value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label className="label">Email</label>
              <input type="email" required className="input" placeholder="you@example.com"
                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <div>
              <label className="label">Password</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} required className="input pr-11" placeholder="Min. 6 characters"
                  value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/20 hover:text-white/50 transition-colors">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {form.password && (
                <div className="flex gap-1 mt-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="h-0.5 flex-1 rounded-full transition-all duration-300"
                      style={{background: i <= strength ? strengthColor : 'rgba(255,255,255,0.08)'}} />
                  ))}
                </div>
              )}
            </div>
            <button type="submit" disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 py-3.5 text-sm mt-2">
              {loading
                ? <div className="w-4 h-4 border border-black/20 border-t-black/60 rounded-full animate-spin" />
                : <><ArrowRight size={15} /> Create account</>}
            </button>
          </form>

          <p className="text-center text-xs text-white/20 mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-white/50 hover:text-white transition-colors font-semibold">Sign in →</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
