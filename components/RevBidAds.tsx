'use client';

import { useEffect, useRef, useState } from 'react';

// RevBid ad units — fedtalentusa.com, website ID 24572 (dashboard: revbid.net/website/24572).
// The Site Script in app/layout.tsx fills these <div> placeholders; the divs do
// nothing without it. IDs and data-placement-id must match the dashboard exactly.
// Note (2026-11-29): the first deploy of this install failed in prebuild because
// the Supabase project was auto-paused (ENOTFOUND); the install itself was fine.
//
// Empty-slot collapse: RevBid sizes each placement to its LARGEST servable size
// (leaderboard 728x250, MPU 336x300, half-page 300x1050) and paints it grey
// (#fafafa) while the auction runs. When nothing fills, that grey box just sits
// there — on 2026-11-29 the article page showed three empty grey boxes and no
// creative at all. So every slot hides itself if no creative renders within
// COLLAPSE_AFTER_MS: a real creative is an iframe/image/video with size; the
// loader box has none of those. A filled slot is never hidden.

const COLLAPSE_AFTER_MS = 10000;

function RevBidSlot({
  placementId,
  className,
  children,
}: {
  placementId: string;
  className?: string;
  children: React.ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const slot = wrapRef.current?.querySelector(`#${CSS.escape(placementId)}`);
    if (!slot) return;

    const isFilled = () => {
      const creative = slot.querySelector('iframe, img, video');
      if (!creative) return false;
      const rect = (creative as HTMLElement).getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    };

    if (isFilled()) return;
    const timer = setTimeout(() => {
      if (!isFilled()) setCollapsed(true);
    }, COLLAPSE_AFTER_MS);
    const observer = new MutationObserver(() => {
      if (isFilled()) {
        clearTimeout(timer);
        observer.disconnect();
      }
    });
    observer.observe(slot, { childList: true, subtree: true, attributes: true });
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [placementId]);

  if (collapsed) return null;
  return (
    <div ref={wrapRef} className={className}>
      {children}
    </div>
  );
}

function AdShell({
  placementId,
  className = 'my-6 flex w-full justify-center overflow-hidden',
  children,
}: {
  placementId: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <RevBidSlot placementId={placementId} className={className}>
      {children}
    </RevBidSlot>
  );
}

export function RevBidLeaderboard() {
  return (
    <AdShell placementId="revbid-leaderboard-12931">
      <div
        data-placement-id="revbid-leaderboard"
        id="revbid-leaderboard-12931"
        style={{ minWidth: 468, minHeight: 60, textAlign: 'center' }}
      />
    </AdShell>
  );
}

export function RevBidBillboard() {
  return (
    <AdShell placementId="revbid-big-leaderboard-6507">
      <div
        data-placement-id="revbid-big-leaderboard"
        id="revbid-big-leaderboard-6507"
        style={{ minWidth: 468, minHeight: 60, textAlign: 'center' }}
      />
    </AdShell>
  );
}

export function RevBidMpu() {
  return (
    <AdShell placementId="revbid-square-16861">
      <div
        data-placement-id="revbid-square"
        id="revbid-square-16861"
        style={{ minWidth: 300, minHeight: 250, textAlign: 'center' }}
      />
    </AdShell>
  );
}

export function RevBidHalfPage() {
  return (
    <AdShell placementId="revbid-big-skyscraper-5439">
      <div
        data-placement-id="revbid-big-skyscraper"
        id="revbid-big-skyscraper-5439"
        style={{ minWidth: 120, minHeight: 600, textAlign: 'center' }}
      />
    </AdShell>
  );
}

export function RevBidSkyscraper() {
  return (
    <AdShell placementId="revbid-skyscraper-3349">
      <div
        data-placement-id="revbid-skyscraper"
        id="revbid-skyscraper-3349"
        style={{ minWidth: 120, minHeight: 600, textAlign: 'center' }}
      />
    </AdShell>
  );
}

export function RevBidMobileBanner() {
  return (
    <AdShell
      placementId="revbid-mobile-3898"
      className="my-6 block w-full overflow-hidden md:hidden"
    >
      <div
        data-placement-id="revbid-mobile"
        id="revbid-mobile-3898"
        style={{ minWidth: 300, minHeight: 100, textAlign: 'center' }}
      />
    </AdShell>
  );
}
