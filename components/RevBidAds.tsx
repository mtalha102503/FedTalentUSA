// RevBid ad units — fedtalentusa.com, website ID 24572 (dashboard: revbid.net/website/24572).
// The Site Script in app/layout.tsx fills these <div> placeholders; the divs do
// nothing without it. IDs and data-placement-id must match the dashboard exactly.
// Note (2026-11-29): the first deploy of this install failed in prebuild because
// the Supabase project was auto-paused (ENOTFOUND); the install itself was fine.
// Each placement can serve several sizes; the min-width/min-height below is the
// smallest size that placement can serve (per the dashboard). The wrapper clips
// any overflow on narrow screens so a wide unit never breaks mobile layout.
function AdShell({
  children,
  className = "my-6 flex w-full justify-center overflow-hidden",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

export function RevBidLeaderboard() {
  return (
    <AdShell>
      <div
        data-placement-id="revbid-leaderboard"
        id="revbid-leaderboard-12931"
        style={{ minWidth: 468, minHeight: 60, textAlign: "center" }}
      />
    </AdShell>
  );
}

export function RevBidBillboard() {
  return (
    <AdShell>
      <div
        data-placement-id="revbid-big-leaderboard"
        id="revbid-big-leaderboard-6507"
        style={{ minWidth: 468, minHeight: 60, textAlign: "center" }}
      />
    </AdShell>
  );
}

export function RevBidMpu() {
  return (
    <AdShell>
      <div
        data-placement-id="revbid-square"
        id="revbid-square-16861"
        style={{ minWidth: 300, minHeight: 250, textAlign: "center" }}
      />
    </AdShell>
  );
}

export function RevBidHalfPage() {
  return (
    <AdShell>
      <div
        data-placement-id="revbid-big-skyscraper"
        id="revbid-big-skyscraper-5439"
        style={{ minWidth: 120, minHeight: 600, textAlign: "center" }}
      />
    </AdShell>
  );
}

export function RevBidSkyscraper() {
  return (
    <AdShell>
      <div
        data-placement-id="revbid-skyscraper"
        id="revbid-skyscraper-3349"
        style={{ minWidth: 120, minHeight: 600, textAlign: "center" }}
      />
    </AdShell>
  );
}

export function RevBidMobileBanner() {
  return (
    <AdShell className="my-6 block w-full overflow-hidden md:hidden">
      <div
        data-placement-id="revbid-mobile"
        id="revbid-mobile-3898"
        style={{ minWidth: 300, minHeight: 100, textAlign: "center" }}
      />
    </AdShell>
  );
}
