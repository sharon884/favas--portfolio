import { useEffect } from 'react';

/** Registers a keyboard shortcut listener while active. */
export function useKeyboardShortcut(
  active: boolean,
  handlers: Record<string, (event: KeyboardEvent) => void>
) {
  useEffect(() => {
    if (!active) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const handler = handlers[event.key];
      if (handler) {
        handler(event);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [active, handlers]);
}
