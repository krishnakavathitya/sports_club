export default function Badge({ children, color = '#8b5cf6' }) {
  return (
    <span
      className="inline-flex items-center gap-1 text-[10px] font-black tracking-widest px-2.5 py-1 rounded-full"
      style={{ background: `${color}15`, color, border: `1px solid ${color}25` }}
    >
      {children}
    </span>
  )
}
