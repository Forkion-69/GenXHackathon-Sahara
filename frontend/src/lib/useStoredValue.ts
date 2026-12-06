"use client";

import { useCallback, useSyncExternalStore } from "react";

type Listener = () => void;

const keyListeners = new Map<string, Set<Listener>>();
const memory = new Map<string, string>();

function emit(key: string) {
  const listeners = keyListeners.get(key);
  if (!listeners) return;
  for (const listener of listeners) listener();
}

function subscribe(key: string, listener: Listener) {
  let listeners = keyListeners.get(key);
  if (!listeners) {
    listeners = new Set();
    keyListeners.set(key, listeners);
  }
  listeners.add(listener);

  const onStorage = (event: StorageEvent) => {
    if (event.key !== key && event.key !== null) return;
    if (event.key === null || event.newValue === null) {
      memory.delete(key);
    } else {
      memory.set(key, event.newValue);
    }
    listener();
  };
  window.addEventListener("storage", onStorage);

  return () => {
    listeners?.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/**
 * Reads a string from localStorage and keeps every mounted reader in sync.
 * The server always renders the fallback, then React swaps in the saved value
 * after hydration without a mismatch.
 */
export function useStoredValue(key: string, fallback: string) {
  const subscribeToKey = useCallback(
    (listener: Listener) => subscribe(key, listener),
    [key],
  );

  const getSnapshot = useCallback(() => {
    const cached = memory.get(key);
    if (cached !== undefined) return cached;
    try {
      const saved = window.localStorage.getItem(key);
      if (saved !== null) {
        memory.set(key, saved);
        return saved;
      }
    } catch {
      // Fall through to the fallback below.
    }
    return fallback;
  }, [key, fallback]);

  const value = useSyncExternalStore(
    subscribeToKey,
    getSnapshot,
    () => fallback,
  );

  const setValue = useCallback(
    (next: string) => {
      memory.set(key, next);
      try {
        window.localStorage.setItem(key, next);
      } catch {
        // The in-memory value still updates for this visit.
      }
      emit(key);
    },
    [key],
  );

  return [value, setValue] as const;
}
