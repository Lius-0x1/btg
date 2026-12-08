export const metadata = {
  title: "Edition 02 — Coming Soon",
  description:
    "The next conversation from On a Monday, the weekly BTG editorial publication.",
  openGraph: {
    title: "The Next Conversation Is Coming",
    description: "The next On a Monday edition is coming soon.",
    images: ["/api/og?title=The%20Next%20Conversation%20Is%20Coming&category=ON%20A%20MONDAY"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/api/og?title=The%20Next%20Conversation%20Is%20Coming&category=ON%20A%20MONDAY"],
  },
};


export default function EditionTwoPage() {
  return (
    <main className="monday-page monday-coming-page">
      <section className="monday-coming-content">
        <p className="monday-kicker">BTG EDITORIAL · EDITION 02</p>

        <span className="monday-coming-number">02</span>

        <h1>
          The next conversation
          <span> is coming.</span>
        </h1>

        <p className="monday-coming-description">
          Every Monday, there's something worth thinking about.
          We're working on the next edition of On a Monday.
          Until then, keep the conversation going.
        </p>

        <p className="monday-coming-signoff">See you next Monday.</p>

        <a href="/on-a-monday" className="monday-back-link">
          ← Back to On a Monday
        </a>
      </section>
    </main>
  );
}
