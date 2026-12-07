
export default function MondayStoryFooter() {
  return (
    <footer className="monday-story-footer">
      <div className="monday-story-footer-top">
        <p className="monday-kicker">THE CONVERSATION CONTINUES</p>

        <h2>There's always more to talk about.</h2>

        <p>
          New perspectives, honest conversations and ideas
          around the undergraduate experience. Join us every Monday.
        </p>

        <div className="monday-story-footer-actions">
          <a href="/on-a-monday" className="monday-footer-primary">
            Explore On a Monday <span>↗</span>
          </a>

          <a
            href="/on-a-monday#monday-subscribe"
            className="monday-footer-subscribe"
          >
            Subscribe to the newsletter
          </a>
        </div>
      </div>

      <div className="monday-story-footer-bottom">
        <span>ON A MONDAY</span>
        <span>AN EDITORIAL PUBLICATION BY BTG</span>
      </div>
    </footer>
  );
}
