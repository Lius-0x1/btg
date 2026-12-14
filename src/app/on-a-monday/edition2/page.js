import React from "react";
import MondayStoryFooter from "@/components/MondayStoryFooter";

export const metadata = {
  title: "When Did We Stop Telling Our Parents?",
  description:
    "A personal reflection on growing up, becoming distant from our parents, and learning that independence doesn't mean carrying everything alone.",
  openGraph: {
    title: "When Did We Stop Telling Our Parents?",
    description:
      "Growing up, family, the things we keep to ourselves, and the conversations we need to have.",
    images: [
      "/api/og?title=When%20Did%20We%20Stop%20Telling%20Our%20Parents%3F&category=ON%20A%20MONDAY%20%E2%80%94%2002",
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "When Did We Stop Telling Our Parents?",
    description:
      "A reflection on growing up and the conversations we sometimes stop having with our parents.",
    images: [
      "/api/og?title=When%20Did%20We%20Stop%20Telling%20Our%20Parents%3F&category=ON%20A%20MONDAY%20%E2%80%94%2002",
    ],
  },
};

const paragraphs = [
  "Hey, how was your weekend?",
  "And please, don’t tell me “fine.” ",
  "I mean, how was it really? Did you get enough sleep? Did you go out? Did you finally do that assignment you’ve been postponing since Wednesday? Or did you spend the entire weekend worrying about the week ahead?",
  "Anyway, my mum called me on Saturday.",
  "I think the last time we spoke before then was Wednesday. And the first thing she said when I picked up was something along the lines of,",
  "“You’ve stopped asking about us. You were the one always calling before, but now I’m the one calling you.”",
  "I laughed and started saying something about how we’re just living life and all that.",
  "You know those explanations you give when you don’t even have a proper explanation yourself?",
  "Yeah, that one.",
  "But after the call, I started thinking.",
  "Genuinely, I don’t see myself telling my parents about some of the problems I’m facing the way I used to.",
  "And I can’t exactly tell you when that changed.",
  "Now, I know some of you are probably reading this and wondering what I’m talking about because the moment anything goes wrong in school, your mummy already knows. In fact, before you even leave the lecturer’s office, you’ve called home. ",
  "And honestly, I love that for you.",
  "But for some of us, somewhere between growing up and getting into university, something changed.",
  "We started keeping things to ourselves.",
  "And the funny thing is, our parents might still know what course we’re studying, when our exams are starting and how much our school fees cost, but how much do they actually know about the life we’re living?",
  "Do they know what you’re struggling with academically? Do they know about that friendship that ended? Do they know how uncertain you are about your future? Do they know about the days you wake up and genuinely don’t feel like doing anything?",
  "Or do they just know that school is fine?",
  "Now, before you start thinking I’m one independent human being who has figured out life, please, I still ask my parents for help. ",
  "Just not as much as I used to.",
  "I think I understand life a little better now. Or maybe I’ve just learnt to adapt to whatever situation I find myself in. I genuinely don’t know which one it is.",
  "Sometimes, something happens and my first instinct is to figure out how to get through it myself.",
  "And somehow, I do.",
  "But I’ve been wondering lately, just because I can get through something on my own, does that mean I have to?",
  "I remember a particular conversation I had with Similoluwa on Before They Graduate.",
  "She said something that has stayed with me. I’m paraphrasing now, but she spoke about how there are people who are willing to help you, and sometimes the only reason they haven’t is because they have absolutely no idea that you need help.",
  "And when you think about it, it makes sense.",   
  "How is my mother supposed to know that something is bothering me when every time she calls, I tell her we’re just living life? ",
  "How is someone supposed to show up for you when, as far as they’re concerned, everything is going perfectly fine?",
  "But then again, I understand why we sometimes keep things to ourselves.",
  "Sometimes, you already know what your parents are going through. You have an idea of how much it took to send you that last allowance. You know about the bills at home, your siblings’ school fees and the other responsibilities they’re juggling.",
  "So when something else comes up, you simply tell yourself,",
  "“Abeg, let me just manage.”",
  "And you manage.",
  "Until managing becomes such a normal part of your life that you don’t even consider asking for help anymore.",
  "But wait.",
  "What if our parents are doing the exact same thing?",
  "What if, when we call home and ask, “Mummy, how are you?” and she responds with “I’m fine, my dear,” there are also a hundred and one things she’s decided not to tell us?",
  "What if we’re both on opposite ends of a phone call, trying to protect each other from the realities of our individual lives?",
  "And now that I think about it, maybe I was too quick to respond to what my mum said on Saturday.",
  "Because what does it even mean to ask about someone?",
  "Is it calling them every other day to ask if they’ve eaten, how work went and whether everybody at home is fine?",
  "Or is it sometimes staying on the phone long enough for them to tell you about something they probably wouldn’t have mentioned if you hadn’t asked a second question?",
  "I mean, when was the last time you called your parents and actually had a conversation about their lives?",
  "And please, I’m asking myself this question too. ",
  "Do you know what your dad is currently worried about? Is there something your mum has been looking forward to lately? Do you even know who your mum’s closest friend is right now?",
  "It’s funny how we spend so many years being their children that we sometimes forget they’re also people trying to figure life out.",
  "They have friendships that fall apart, plans that don’t work out, things they’re scared of and dreams they’re still hoping to achieve.",
  "And maybe, just like us, they sometimes want someone to listen.",
  "Anyway, I don’t want this to turn into one of those motivational messages that end with “Call your parents today, you never know when they’ll be gone.”",
  "That’s not where I’m going with this.",
  "I also understand that some people have complicated relationships with their parents. For some, keeping certain things to themselves is a decision they’ve made based on previous experiences. And I don’t think anyone should feel guilty about that.",
  "But for those of us who have simply grown accustomed to figuring everything out ourselves, I think there’s something worth paying attention to.",
  "There’s a difference between being able to handle something on your own and believing you always have to.",
  "And maybe there’s also a difference between growing up and gradually shutting the people who love you out of your life.",
  "I haven’t figured out where to draw that line yet.",
  "I’m still trying to understand it myself.",
  "But I think sometime this week, I’ll call my mum. And hopefully, this time, she won’t have to remind me that I’ve stopped asking about them.",
  "I might even tell her about something I’ve been dealing with lately.",
  "Who knows?",
  "Anyway, before you leave, I want to ask you something.",
  "What’s one thing you would have told your parents without thinking twice a few years ago that you’d probably keep to yourself today?",
  "You don’t have to tell me what it is. But I’d love to know what changed.",
  "And if you’re one of those people who still tells their parents practically everything, I’d genuinely love to hear how you’ve managed to maintain that relationship.",
  "You can reply to this letter. I’ll be reading.",
];

export default function EditionTwoPage() {
  return (
    <main className="monday-page monday-article-page">
      <article className="monday-article">
        <header className="monday-article-header">
          <a href="/on-a-monday" className="monday-read-link">
            ← Back to On a Monday
          </a>

          <p className="monday-kicker">BTG EDITORIAL · EDITION 02</p>

          <span className="monday-article-number">02</span>

          <h1>When Did We Stop Telling Our Parents?</h1>

          <p className="monday-article-subtitle">
            Growing up, family, and the conversations we sometimes stop having.
          </p>

          <p className="monday-article-author">
            A letter by Abdul-Sobur · Before They Graduate
          </p>
        </header>

        <div className="monday-article-body">
         
    {paragraphs.map((paragraph, index) => (
       <React.Fragment key={index}>
    {paragraph.startsWith("What’s one thing") &&
    paragraph.includes("your parents without thinking twice") ? (
      <p><strong>{paragraph}</strong></p>
    ) : paragraph.startsWith("You can reply to this letter") ? (
      <p>
        You can{" "}
        <a
          className="monday-inline-link"
          href="https://mail.google.com/mail/?view=cm&fs=1&to=beforetheygraduate%40gmail.com&su=Reply%20to%20When%20Did%20We%20Stop%20Telling%20Our%20Parents"
          target="_blank"
          rel="noopener noreferrer"
        >
          reply 
        </a>
        {" "}to this letter. I’ll be reading.
      </p>
    ) : (
    <p>
      {paragraph ===
      "I remember a particular conversation I had with Similoluwa on Before They Graduate." ? (
        <>
          I remember a particular conversation I had with Similoluwa on{" "}
          <a href="https://www.youtube.com/watch?v=PEIC6GcqwCo&feature=youtu.be" className="monday-inline-link" target="_blank" rel="noopener noreferrer">
            Before They Graduate
          </a>.
        </>
      ) : (
        paragraph
      )}
    </p>
    )}
    {paragraph === "And when you think about it, it makes sense." && (
      <div className="monday-episode-embed">
        <div className="monday-episode-heading">
          <p className="monday-kicker">FROM THE BTG ARCHIVE</p>
          <h3>A conversation with Similoluwa</h3>
          <p>
            The conversation that inspired this reflection on accepting
            help and allowing people to show up for us.
          </p>
        </div>

        <div className="monday-episode-video">
          <iframe
            src="https://www.youtube-nocookie.com/embed/PEIC6GcqwCo"
            title="Before They Graduate — Similoluwa"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
          />
        </div>

        <a
          href="https://youtu.be/PEIC6GcqwCo"
          target="_blank"
          rel="noopener noreferrer"
          className="monday-episode-link"
        >
          Watch on YouTube ↗
        </a>
      </div>
    )}
  </React.Fragment>
))}


          <p className="monday-article-closing">
            Have a beautiful week ahead. 
          </p>

          <p>See you next Monday.</p>

          <div className="monday-article-signature">
            <strong>Abdul-Sobur Ayinde</strong>
            <span>Before They Graduate.</span>
          </div>
        </div>
      </article>

      <MondayStoryFooter />
    </main>
  );
}

