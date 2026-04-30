export default function StatCard({ icon: Icon, label, value, accent = "#8b5cf6" }) {
  return (
    <div className="glass p-5">
      <Icon size={14} className="mb-3" style={{ color: accent }} />
      <p className="text-2xl font-black text-white">{value}</p>
      <p className="text-white/20 text-xs mt-0.5">{label}</p>
    </div>
  )
}
