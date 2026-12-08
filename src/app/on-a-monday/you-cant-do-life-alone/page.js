import MondayStoryFooter from "@/components/MondayStoryFooter";

export const metadata = {
  title: "You Can't Do Life Alone",
  description:
    "The first On a Monday edition explores friendship, relationships and the people who shape our journey.",
  openGraph: {
    title: "You Can't Do Life Alone",
    description: "Friendship, relationships and the people who shape our journey.",
    images: ["/api/og?title=You%20Can%27t%20Do%20Life%20Alone&category=ON%20A%20MONDAY%20%E2%80%94%2001"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/api/og?title=You%20Can%27t%20Do%20Life%20Alone&category=ON%20A%20MONDAY%20%E2%80%94%2001"],
  },
};


export default function FirstMondayEdition() {
  return (
    <main className="monday-page">
      <section className="monday-feature">
        <a
          href="/on-a-monday"
          className="monday-read-link"
        >
          ← Back to On a Monday
        </a>

        <div className="monday-feature-heading" style={{ marginTop: "45px" }}>
          <p className="monday-kicker">ON A MONDAY · EDITION 01</p>
          <span>01</span>
        </div>

        <article className="monday-article">
          <p className="monday-article-category">
            FRIENDSHIP & RELATIONSHIPS
          </p>

          <h2>You Can't Do Life Alone.</h2>

          <p className="monday-article-intro">
            Almost every conversation about success eventually comes back to
            the people we meet, the friendships we build and the relationships
            that shape our journey.
          </p>

          <div className="monday-article-body">
            <p>
              BTG seems to be starting a new conversation called On a Monday.
            </p>

            <p>
              It is 2:47 a.m., and I am currently watching a video of Fuad
              Lawal on YouTube. The idea just crossed my mind that we could
              start sending newsletters to undergraduates every Monday,
              talking about anything as long as it is undergraduate-related.
            </p>

            <p>
              I thought the first thing I would love to talk about today is
              the fact that almost all BTG stories and video guests reference
              the friends and relationships they built whenever they talk
              about success.
            </p>

            <p>
              I mean, here I am on a Monday morning, typing this and planning
              to send it to Julius as a new thing BTG is going to be trying.
            </p>

            <p>
              There is no clear vision for On a Monday yet. Oops, I just
              changed the direction of my conversation.
            </p>

            <p>
              So, I believe in friendship and relationships. I also believe
              that we cannot do life alone.
            </p>

            <p>
              If you are an undergraduate reading this and you think you are
              an introvert and do not have friends, I think it is time to
              start looking at your surroundings, going out more and talking
              to more people.
            </p>

            <p>
              I believe that nobody is boring; we just have not found
              something that catches both parties' interest.
            </p>

            <p>
              This is the first version of On a Monday, and trust me, it is
              not going to be for random motivation alone.
            </p>

            <p>Tadaa! See you next Monday.</p>

            <p>
              If you want to talk about anything On a Monday, do well to
              reach out to us.
            </p>
          </div>

          <p className="monday-signoff">— BTG Editorial Team</p>

          <MondayStoryFooter />
          

        </article>
      </section>
    </main>
  );
}
