import { useState } from 'react';
import type { Route } from './routes';

export function useRouteStack(initial: Route) {
  const [stack, setStack] = useState<Route[]>([initial]);
  const route = stack[stack.length - 1];
  const canGoBack = stack.length > 1;
  function navigate(next: Route) {
    setStack(current => [...current, next]);
  }
  function goBack() {
    setStack(current => (current.length > 1 ? current.slice(0, -1) : current));
  }
  function replace(next: Route) {
    setStack(current => [...current.slice(0, -1), next]);
  }
  function reset(next: Route) {
    setStack([next]);
  }
  return { route, canGoBack, navigate, goBack, replace, reset };
}
