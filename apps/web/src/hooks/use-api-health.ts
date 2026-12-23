import type { HealthStatus } from '@evalstack/shared';
import { useEffect, useState } from 'react';
import { fetchApiHealth } from '../services/health.service';

interface UseApiHealthResult {
  health: HealthStatus | null;
  errorMessage: string | null;
  isLoading: boolean;
}

export function useApiHealth(): UseApiHealthResult {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadHealth(): Promise<void> {
      try {
        const result = await fetchApiHealth(controller.signal);
        setHealth(result);
        setErrorMessage(null);
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }
        const message =
          error instanceof Error ? error.message : 'Unable to reach API';
        setErrorMessage(message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadHealth();

    return () => {
      controller.abort();
    };
  }, []);

  return { health, errorMessage, isLoading };
}
