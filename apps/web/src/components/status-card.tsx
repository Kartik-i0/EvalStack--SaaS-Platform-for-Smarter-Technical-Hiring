interface StatusCardProps {
  title: string;
  statusLabel: string;
  detail: string;
  isHealthy: boolean;
}

export function StatusCard({
  title,
  statusLabel,
  detail,
  isHealthy,
}: StatusCardProps) {
  return (
    <section
      className={isHealthy ? 'status-card status-card--ok' : 'status-card status-card--error'}
    >
      <div className="status-card__header">
        <h2 className="status-card__title">{title}</h2>
        <span className="status-card__badge">{statusLabel}</span>
      </div>
      <p className="status-card__detail">{detail}</p>
    </section>
  );
}
