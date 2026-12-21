import MondayStoryFooter from "@/components/MondayStoryFooter";

export const metadata = {
  title: "You Can Only Successfully Ragebait Me If I Am Broke.",
  description: "A reflection on anger, emotional intelligence, and how we treat the people around us.",
  openGraph: {
    title: "You Can Only Successfully Ragebait Me If I Am Broke.",
    description: "A reflection on anger, emotional intelligence, and how we treat the people around us.",
    images: ["/api/og?title=You%20Can%20Only%20Successfully%20Ragebait%20Me%20If%20I%20Am%20Broke&category=ON%20A%20MONDAY%20%E2%80%94%2003"],
  },
  twitter: {
    card: "summary_large_image",
    title: "You Can Only Successfully Ragebait Me If I Am Broke.",
    description: "A reflection on anger, emotional intelligence, and how we treat the people around us.",
    images: ["/api/og?title=You%20Can%20Only%20Successfully%20Ragebait%20Me%20If%20I%20Am%20Broke&category=ON%20A%20MONDAY%20%E2%80%94%2003"],
  },
};

const paragraphs = [
  "Hey, how was your weekend?",
  "I hope you had a good one. Anyway, before we get into today’s conversation, there’s someone I’d like to address.",
  "My roommate. ",
  "I’m almost certain that by the time my roommate sees the title of today’s edition of On a Monday, he’ll already have an idea of what I’m about to write about. In fact, I wouldn’t be surprised if he’s been expecting me to write about this.",
  "I think one of the disadvantages of living with a writer is that you could be going about your daily activities innocently, and the next thing you know, you’re the subject of a newsletter on a Monday morning.",
  "Anyway, let me give you some context.",
  "My roommate broke the handle of my travelling box. You know that part you pull out that makes it easy for you to drag your box around instead of having to carry the entire thing? Yes, that one.",
  "Now, one thing you should probably know about me is that I genuinely don’t get angry at a lot of things, especially when I’m not broke. When I’m broke, please, everybody should just behave themselves. ",
  "But when my roommate broke the handle of my box, I genuinely didn’t feel any anger at that point. The only thing that came to my mind was, ’It could have been me.’",
  "Like, I could have been the one trying to pull out the handle and accidentally broken it myself. What would I have done? Would I have started shouting at myself? ",
  "And for some reason, that particular incident got me thinking about how differently we react to certain situations when we’re the ones responsible for them and when someone else is.",
  "I mean, if you mistakenly break your phone screen today, you’d probably feel bad about it, lament for a while, calculate how much it’ll cost you to fix it and eventually move on with your life.",
  "Now imagine someone else mistakenly broke your phone screen. How differently do you think you’d react?",
  "This reminds me of a particular conversation in a book called The Courage to Be Disliked by Ichiro Kishimi and Fumitake Koga.",
  "For context, the entire book is basically a conversation between a young man and a philosopher, and one thing I particularly like about the young man is how he’s always ready to disagree with almost everything the philosopher says. ",
  "At some point, the philosopher gave an illustration of a mother who was having an argument with her daughter and was shouting at her. In the middle of the argument, her phone rang, and it turned out to be her daughter’s teacher.",
  "She immediately changed her tone and started speaking politely to the teacher. The moment she dropped the call, she continued shouting at her daughter.",
  "Now, the philosopher’s argument was that if the woman genuinely had no control over her anger, how was she able to change her tone almost immediately and subsequently return to shouting at her daughter?",
  "He went further to argue that we sometimes use anger as a means of achieving what we want.",
  "I found that particularly interesting.",
  "I remember a particular incident where someone walked past me without greeting me. And this wasn’t even a situation where I could have assumed that the person didn’t see me. We literally locked eyes. ",
  "When I eventually asked the person about it, the first thing they said was, ’I’m sorry, it’s my mood.’",
  "And I remember thinking to myself, what if I were the Vice-Chancellor of the university? Or let’s even bring it closer to home, what if I were your HOD? Would you have walked past me without greeting me because you were in a bad mood?",
  "I highly doubt it.",
  "Because you’re very much aware of the possible consequences of doing that.",
  "And this is one of the reasons I strongly believe that we have a lot more control over how we express our anger than we sometimes like to admit.",
  "Imagine your lecturer does something that genuinely annoys you. Depending on the kind of lecturer you’re dealing with, you’d probably spend the next few minutes trying to figure out the most respectful way to express your displeasure without putting your academic career in jeopardy. ",
  "But your roommate could do something relatively insignificant, and you’re already raising your voice.",
  "I’m not saying you’re not allowed to be in a bad mood. God knows there are days when I genuinely don’t feel like interacting with anybody. But I find it interesting how we’re able to make exceptions for certain people depending on who they are and what they can do to us.",
  "I mean, why do I have to become your HOD before I can enjoy the benefits of your emotional intelligence? ",
  "And you know another funny thing? Since Tuesday, I’ve somehow found myself in a couple of situations where I’ve had to observe how anger works in real life. It’s almost as if the universe knew I was going to be writing about this on Monday.",
  "One of the things I’ve come to realise is that I sometimes make the mistake of expecting people to react to things the way I would.",
  "For instance, I’m a very blunt person. In fact, I think I’m a little too blunt sometimes. And because you could probably say certain things to me without me getting offended, I tend to assume that I can say those same things to you and you’d be fine with them.",
  "Which, if you think about it, is quite unfair of me.",
  "Because why am I using my own emotional tolerance as a yardstick for how another human being should feel?",
  "There are probably things I’ve said to people in passing that they’ve had to spend the rest of their day thinking about, while I’ve gone ahead to live my life, completely oblivious to the fact that I might have offended someone.",
  "And while thinking about this, something occurred to me.",
  "If I have a problem with someone telling me, ’That’s just how I am when I’m angry,’ why should I be allowed to get away with telling someone, ’That’s just how I am, I’m a very blunt person’? ",
  "I mean, if I’m expecting you to exercise some level of control over how you react when you’re angry, I should equally be able to exercise some level of control over how I communicate my thoughts to you.",
  "I can’t go around offending everybody and recommending The Courage to Be Disliked to them afterwards. ",
  "And I think this is where the conversation around human management becomes particularly interesting to me.",
  "One thing I’m gradually learning from working with people is that there’s a lot more to managing human beings than simply knowing how to get them to do things.",
  "You could be working with five different people, and the approach you use in correcting one person could completely discourage another person from ever wanting to work with you again.",
  "Sometimes, you’ll explain something to someone in the simplest way possible, and they’ll still go ahead and do something entirely different. There are also times when you’ll have to correct someone for something you genuinely believe they should have known better than to do.",
  "And in situations like that, I think it’s very easy to forget how many times you’ve been that person in somebody else’s life.",
  "You’ve probably been the reason someone had to redo an entire project. You’ve probably forgotten something important that someone trusted you with. There are people who have had to exercise an incredible amount of patience in dealing with you, and you might never even know.",
  "Someone actually got me angry recently, and the first thing that came to my mind was, ’By this time tomorrow, am I still going to be angry about this thing?’",
  "If my answer is no, I most likely won’t bring it up. But if my answer is yes, I’ll give myself enough time to calm down before having a conversation with the person about it.",
  "Because, considering how blunt I can be on a very good day, I don’t think any of us needs to find out what I’m capable of saying when I’m angry. ",
  "Although, while writing this, I’ve also been questioning that approach.",
  "What if the fact that I’ll get over something by tomorrow doesn’t necessarily mean I shouldn’t have a conversation about it today?",
  "I mean, someone could have done something that genuinely made me uncomfortable, and because I’ve decided that it’s not worth being angry about for more than 24 hours, I completely ignore it. The person goes ahead to do it again a few days later, and I’m wondering why they keep doing it.",
  "Meanwhile, have I ever told them I had a problem with it?",
  "Honestly, the more I interact with people, the more I realise how much I still have to learn about managing human beings, myself inclusive.",
  "By the way, I’ve been trying to remember if we’ve ever had a conversation about anger management on any episode of Before They Graduate, but I genuinely can’t remember any at the moment. I would have conveniently found a way to include it in today’s conversation because, if you know me well enough, you’d know that I love taking advantage of every little opportunity I get to advertise BTG. ",
  "Anyway, since I’ve already brought it up, you might as well check out our episodes here⁠￼. Who knows? You might even find an episode where we talked about it and remind me.",
  "Now that I’ve successfully advertised BTG, let’s continue.",
  "I have a little assignment for you this week.",
  "The next time someone gets you angry, I want you to pay attention to how you react and ask yourself if you’d have reacted the same way if someone else had done that exact thing.",
  "And if you’re someone who, like me, takes pride in being blunt, maybe we should also start paying a little more attention to how we say the things we say to people.",
  "Before I leave you this morning, I’m curious about something.",
  "When was the last time someone got you really angry, and looking back now, do you think they deserved the way you reacted?",
  "You can reply to this email. I’d genuinely love to hear your story.",
  "Have a lovely week ahead, and please, if you’re in a bad mood and you see me on campus, greet me. I’m begging you. I don’t have the qualifications to become an HOD yet.",
  "See you next Monday.",
];

export default function EditionThreePage() {
  return (
    <main className="monday-page monday-article-page">
      <article className="monday-article">
        <header className="monday-article-header">
          <a href="/on-a-monday" className="monday-read-link">← Back to On a Monday</a>
          <p className="monday-kicker">BTG EDITORIAL · EDITION 03</p>
          <span className="monday-article-number">03</span>
          <h1>You Can Only Successfully Ragebait Me If I Am Broke.</h1>
          <p className="monday-article-subtitle">Anger, emotional intelligence, and the way we treat the people around us.</p>
          <p className="monday-article-author">A letter by Abdul-Sobur Ayinde · Before They Graduate</p>
        </header>
        <div className="monday-article-body">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>
              {paragraph.startsWith("Anyway, since ") && paragraph.includes("already brought it up") ? (
                <>Anyway, since I?ve already brought it up, you might as well check out our episodes <a className="monday-inline-link" href="https://www.youtube.com/@Beforetheygraduate/videos" target="_blank" rel="noopener noreferrer">here</a>. Who knows? You might even find an episode where we talked about it and remind me.</>
              ) : paragraph.startsWith("You can reply to this email") ? (
                <>You can <a className="monday-inline-link" href="https://mail.google.com/mail/?view=cm&fs=1&to=beforetheygraduate%40gmail.com&su=Reply%20to%20On%20a%20Monday%20Edition%2003" target="_blank" rel="noopener noreferrer">reply</a> to this email. I?d genuinely love to hear your story.</>
              ) : paragraph}
            </p>
          ))}
          <div className="monday-article-signature"><strong>Ayinde Abdul-Sobur </strong><span>Before They Graduate.</span></div>
        </div>
      </article>
      <MondayStoryFooter />
    </main>
  );
}
