interface ResultCardProps {
  title: string
  subtitle?: string
  content: string
  icon?: string
}

export function ResultCard({ title, subtitle, content, icon }: ResultCardProps) {
  return (
    <div className="bg-white rounded-2xl p-8 border border-border mb-6 hover:border-border/80 transition">
      <h3 className="text-xl font-semibold text-foreground mb-2 flex items-center gap-3">
        {icon && <span className="text-2xl">{icon}</span>}
        {title}
      </h3>
      {subtitle && <p className="text-sm text-muted-foreground mb-6">{subtitle}</p>}
      <p className="text-foreground/80 leading-relaxed text-lg whitespace-pre-wrap">{content}</p>
    </div>
  )
}
