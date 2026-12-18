import { useCallback, useEffect, useRef } from 'react';

type Direction = 'up' | 'down' | 'left' | 'right';

interface UseTvNavigationOptions {
  onBack: () => void;
  scopeKey: string;
}

function getActiveScopeRoot(): ParentNode {
  const modals = Array.from(document.querySelectorAll<HTMLElement>('[data-tv-scope="modal"]'));
  if (modals.length > 0) {
    return modals[modals.length - 1];
  }
  return document;
}

function getFocusableElements(root: ParentNode): HTMLElement[] {
  const nodes = Array.from(
    root.querySelectorAll<HTMLElement>('[data-tv-focusable="true"]:not([disabled])')
  );
  return nodes.filter((el) => {
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && el.offsetParent !== null;
  });
}

function clearAllFocusMarkers() {
  document.querySelectorAll<HTMLElement>('[data-tv-focused="true"]').forEach((el) => {
    el.removeAttribute('data-tv-focused');
  });
}

export function focusTvElement(el: HTMLElement | null, scroll = true) {
  if (!el) return;
  clearAllFocusMarkers();
  el.setAttribute('data-tv-focused', 'true');
  el.focus({ preventScroll: true });
  if (scroll) {
    el.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  }
}

function findNextFocusable(current: HTMLElement, candidates: HTMLElement[], dir: Direction): HTMLElement | null {
  const currRect = current.getBoundingClientRect();
  const currCx = currRect.left + currRect.width / 2;
  const currCy = currRect.top + currRect.height / 2;
  const currRow = current.closest<HTMLElement>('[data-tv-row]');

  // Horizontal navigation stays strictly inside the same row when a sibling exists
  if ((dir === 'left' || dir === 'right') && currRow) {
    const sameRowCandidates = candidates.filter(
      (c) => c !== current && c.closest<HTMLElement>('[data-tv-row]') === currRow
    );
    let bestRowCandidate: HTMLElement | null = null;
    let bestRowDist = Infinity;

    for (const cand of sameRowCandidates) {
      const r = cand.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const dx = cx - currCx;
      if (dir === 'right' && dx <= 4) continue;
      if (dir === 'left' && dx >= -4) continue;
      const dist = Math.abs(dx);
      if (dist < bestRowDist) {
        bestRowDist = dist;
        bestRowCandidate = cand;
      }
    }
    if (bestRowCandidate) return bestRowCandidate;
  }

  let best: HTMLElement | null = null;
  let bestScore = Infinity;

  for (const cand of candidates) {
    if (cand === current) continue;
    const r = cand.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = cx - currCx;
    const dy = cy - currCy;

    let primary = 0;
    let secondary = 0;

    if (dir === 'right') {
      if (dx <= 6) continue;
      // Avoid jumping vertically too far when moving horizontally
      const verticalTolerance = Math.max(currRect.height, r.height) * 0.9;
      if (Math.abs(dy) > verticalTolerance) continue;
      primary = dx;
      secondary = Math.abs(dy) * 5;
    } else if (dir === 'left') {
      if (dx >= -6) continue;
      const verticalTolerance = Math.max(currRect.height, r.height) * 0.9;
      if (Math.abs(dy) > verticalTolerance) continue;
      primary = Math.abs(dx);
      secondary = Math.abs(dy) * 5;
    } else if (dir === 'down') {
      if (dy <= 6) continue;
      // Prefer elements on a strictly lower row
      if (currRow && cand.closest<HTMLElement>('[data-tv-row]') === currRow) continue;
      primary = dy;
      secondary = Math.abs(dx) * 1.4;
      // Bonus if horizontal spans overlap
      const horizOverlap = Math.min(currRect.right, r.right) - Math.max(currRect.left, r.left);
      if (horizOverlap > 0) secondary *= 0.35;
    } else if (dir === 'up') {
      if (dy >= -6) continue;
      if (currRow && cand.closest<HTMLElement>('[data-tv-row]') === currRow) continue;
      primary = Math.abs(dy);
      secondary = Math.abs(dx) * 1.4;
      const horizOverlap = Math.min(currRect.right, r.right) - Math.max(currRect.left, r.left);
      if (horizOverlap > 0) secondary *= 0.35;
    }

    const score = primary + secondary;
    if (score < bestScore) {
      bestScore = score;
      best = cand;
    }
  }

  return best;
}

export function useTvNavigation({ onBack, scopeKey }: UseTvNavigationOptions) {
  const onBackRef = useRef(onBack);
  onBackRef.current = onBack;

  const ensureFocus = useCallback((preferredId?: string) => {
    const scope = getActiveScopeRoot();
    if (preferredId) {
      const preferred = scope.querySelector<HTMLElement>(`[data-tv-id="${preferredId}"]`);
      if (preferred) {
        focusTvElement(preferred, false);
        return;
      }
    }
    const autoFocusEl = scope.querySelector<HTMLElement>('[data-tv-autofocus="true"]');
    if (autoFocusEl) {
      focusTvElement(autoFocusEl, false);
      return;
    }
    const focusables = getFocusableElements(scope);
    if (focusables.length > 0) {
      focusTvElement(focusables[0], false);
    }
  }, []);

  // Re-establish safe focus when scope/screen/modal changes
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const scope = getActiveScopeRoot();
      const currentFocused = scope.querySelector<HTMLElement>('[data-tv-focused="true"]');
      if (!currentFocused || currentFocused.offsetParent === null) {
        ensureFocus();
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [scopeKey, ensureFocus]);

  // Sync focus highlight on pointer hover/click so remote and mouse work together seamlessly
  useEffect(() => {
    const handlePointerFocus = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        '[data-tv-focusable="true"]'
      );
      if (!target) return;
      const scope = getActiveScopeRoot();
      if (scope !== document && !scope.contains(target)) return;
      clearAllFocusMarkers();
      target.setAttribute('data-tv-focused', 'true');
    };

    const handleNativeFocus = (event: FocusEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        '[data-tv-focusable="true"]'
      );
      if (!target) return;
      clearAllFocusMarkers();
      target.setAttribute('data-tv-focused', 'true');
    };

    document.addEventListener('mouseover', handlePointerFocus);
    document.addEventListener('focusin', handleNativeFocus);
    return () => {
      document.removeEventListener('mouseover', handlePointerFocus);
      document.removeEventListener('focusin', handleNativeFocus);
    };
  }, []);

  // Global D-Pad Keyboard Handler
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key;

      if (key === 'Escape' || key === 'Backspace') {
        const activeTag = (document.activeElement?.tagName || '').toLowerCase();
        if (activeTag === 'input' || activeTag === 'textarea') return;
        event.preventDefault();
        onBackRef.current();
        return;
      }

      const dirMap: Record<string, Direction> = {
        ArrowUp: 'up',
        ArrowDown: 'down',
        ArrowLeft: 'left',
        ArrowRight: 'right',
      };

      const dir = dirMap[key];
      if (dir) {
        event.preventDefault();
        const scope = getActiveScopeRoot();
        const candidates = getFocusableElements(scope);
        if (candidates.length === 0) return;

        let current =
          scope.querySelector<HTMLElement>('[data-tv-focused="true"]') ||
          (document.activeElement as HTMLElement | null);

        if (!current || !candidates.includes(current)) {
          focusTvElement(candidates[0]);
          return;
        }

        const next = findNextFocusable(current, candidates, dir);
        if (next) {
          focusTvElement(next);
        }
        return;
      }

      if (key === 'Enter' || key === ' ') {
        const scope = getActiveScopeRoot();
        const current = scope.querySelector<HTMLElement>('[data-tv-focused="true"]');
        if (current) {
          event.preventDefault();
          current.click();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return { ensureFocus };
}
