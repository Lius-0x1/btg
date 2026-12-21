import MondaySubscribeForm  from "@/components/MondaySubscribeForm";

export const metadata = {
  title: "On a Monday",
  description:
    "Every Monday, BTG explores conversations that matter to Nigerian undergraduates.",
  openGraph: {
    title: "On a Monday | Before They Graduate",
    description: "Every Monday, we explore something that matters to students.",
    images: ["/api/og?title=On%20a%20Monday&category=BTG%20EDITORIAL"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/api/og?title=On%20a%20Monday&category=BTG%20EDITORIAL"],
  },
};


export default function OnAMondayPage() {
  return (
    <main className="monday-page">
      {/* Publication introduction */}
      <section className="monday-hero">
        <p className="monday-kicker">BTG EDITORIAL · EVERY MONDAY</p>

        <h1>
          ON A <span>MONDAY.</span>
        </h1>

        <p className="monday-intro">
          Every Monday, we explore something that matters to
          students.
        </p>

        <div className="monday-hero-actions">
          <a href="#monday-subscribe" className="monday-subscribe-btn">
            Subscribe to On a Monday <span>↗</span>
          </a>


        </div>
      </section>
      {/* Featured Edition */}
<section className="monday-feature">
    <div className="monday-feature-heading">
      <p className="monday-kicker">LATEST CONVERSATION</p>
      <span>03</span>
    </div>

  <a
    href="/on-a-monday/you-cant-do-life-alone"
    className="monday-edition-card"
  >
    <div className="monday-edition-visual">
      <span>ON A MONDAY</span>
      <strong>01</strong>
      <p>FRIENDSHIP & RELATIONSHIPS</p>
    </div>

    <div className="monday-edition-content">
      <p className="monday-article-category">
        FIRST EDITION · FRIENDSHIP & RELATIONSHIPS
      </p>

      <h2>You Can't Do Life Alone.</h2>

      <p>
        Almost every conversation about success eventually comes back
        to the people we meet, the friendships we build and the
        relationships that shape our journey.
      </p>

      <span className="monday-edition-link">
        Read the first edition <span>↗</span>
      </span>
    </div>
  </a>


  
<a
  href="/on-a-monday/edition2"
  className="monday-edition-card"
>
  <div className="monday-edition-visual">
    <span>ON A MONDAY</span>
    <strong>02</strong>
    <p>GROWING UP & FAMILY</p>
  </div>

  <div className="monday-edition-content">
    <p className="monday-article-category">
      EDITION 02 · GROWING UP & FAMILY
    </p>

    <h2>When Did We Stop Telling Our Parents?</h2>

    <p>
      A reflection on growing up, the things we keep to ourselves,
      and the conversations we sometimes stop having with our parents.
    </p>

    <span className="monday-edition-link">
      Read the second edition <span>↗</span>
    </span>
  </div>
</a>
<a
  href="/on-a-monday/edition3"
  className="monday-edition-card"
>
  <div className="monday-edition-visual">
    <span>ON A MONDAY</span>
    <strong>03</strong>
    <p>ANGER & EMOTIONAL INTELLIGENCE</p>
  </div>

  <div className="monday-edition-content">
    <p className="monday-article-category">
      EDITION 03 · ANGER & EMOTIONAL INTELLIGENCE
    </p>

    <h2>You Can Only Successfully Ragebait Me If I Am Broke.</h2>

    <p>
      A reflection on anger, emotional intelligence, and how we treat
      the people around us.
    </p>

    <span className="monday-edition-link">
      Read the third edition <span>↗</span>
    </span>
  </div>
</a>
<a
  href="/on-a-monday"
  className="monday-edition-card monday-edition-upcoming"
>
  <div className="monday-edition-visual">
    <span>ON A MONDAY</span>
    <strong>04</strong>
    <p>NEXT CONVERSATION</p>
  </div>

  <div className="monday-edition-content">
    <p className="monday-article-category">
      EDITION 04 · COMING SOON
    </p>

    <h2>The next conversation is coming.</h2>

    <p>
      Every Monday brings a new perspective, a fresh idea
      and another conversation worth having. Stay tuned.
    </p>

    <span className="monday-edition-link">
      Explore On a Monday <span>↗</span>
    </span>
  </div>
</a>

</section>


      {/* Future editions */}


      {/* Next Monday */}
      <section className="monday-archive">
        <p className="monday-kicker">THE CONVERSATION CONTINUES</p>

        <h2>One conversation is never enough.</h2>

        <p>
          This is just the beginning. We're working on the next edition
          of On a Monday, with more ideas, honest conversations and
          perspectives from the undergraduate experience.
        </p>

        <div className="monday-next-edition">
          <span className="monday-next-line" />
          <h3>See you next Monday.</h3>
          <span className="monday-next-label">
            NEW EDITION · EVERY MONDAY
          </span>
        </div>
      </section>



      {/* Subscription */}
      <section id="monday-subscribe" className="monday-subscribe">
        <div className="monday-subscribe-inner">
          <div className="monday-subscribe-copy">
            <p className="monday-kicker">THE MONDAY LETTER · BTG EDITORIAL</p>

            <h2>
              Give your <span>Monday</span>
              <br />
              something to think about.
            </h2>

            <p className="monday-subscribe-description">
              One thoughtful conversation every week. Fresh perspectives,
              honest ideas and stories about the undergraduate experience,
              delivered straight to your inbox.
            </p>

            <div className="monday-subscribe-note">
              <span className="monday-note-line" />
              Written by the BTG Editorial Team. Delivered every Monday.
            </div>
          </div>

          <div className="monday-subscribe-form-wrap">
            <div className="monday-form-topline">
              <span>JOIN THE CONVERSATION</span>
              <span>01 / WEEKLY</span>
            </div>

            <MondaySubscribeForm />

            <p className="monday-privacy-note">
              No noise. No unnecessary emails. Unsubscribe whenever you want.
            </p>
          </div>
        </div>
      </section>

    </main>
  );
}
