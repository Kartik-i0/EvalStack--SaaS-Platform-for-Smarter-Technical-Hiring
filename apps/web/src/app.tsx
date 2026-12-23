import { StatusCard } from './components/status-card';
import { useApiHealth } from './hooks/use-api-health';

export function App() {
  const { health, errorMessage, isLoading } = useApiHealth();

  const statusLabel = isLoading
    ? 'Checking'
    : health
      ? 'Healthy'
      : 'Unavailable';

  const detail = isLoading
    ? 'Connecting to the EvalStack API server...'
    : health
      ? `${health.service} (${health.environment}) — uptime ${health.uptimeSeconds}s`
      : errorMessage ?? 'Unable to connect to the EvalStack API server.';

  return (
    <main className="app-shell">
      <header className="app-header">
        <h1 className="app-title">EvalStack</h1>
        <p className="app-subtitle">Technical Hiring, Simplified.</p>
      </header>
      <StatusCard
        title="API Service"
        statusLabel={statusLabel}
        detail={detail}
        isHealthy={Boolean(health)}
      />
    </main>
  );
}
