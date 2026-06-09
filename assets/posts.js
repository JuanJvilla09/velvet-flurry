/* =========================================================
   posts.js — Single source of data for the blog.
   ---------------------------------------------------------
   TO PERSONALISE: edit SITE (blog title + your name).
   TO ADD A POST:  add an object to the POSTS array AND
                   create its matching post-*.html file.
   ========================================================= */

// 👉 Change these two values to make the blog yours.
const SITE = {
  title: "Velvet Flurry",
  tagline: "Ideas worth thinking about — a blog about media, society and modern life.",
  author: "Your Name",          // <-- put your name here
  year: new Date().getFullYear()
};

const POSTS = [
  {
    file: "post-media-literacy.html",
    title: "Critical Thinking and Media Literacy",
    tag: "Media Literacy",
    date: "June 2, 2026",
    readingTime: "7 min read",
    excerpt:
      "In a world flooded with information, knowing how to question what we read is a survival skill. Here is how critical thinking turns us from passive consumers into smart, careful readers."
  },
  {
    file: "post-crime-and-punishment.html",
    title: "Crime and Punishment",
    tag: "Society",
    date: "May 28, 2026",
    readingTime: "8 min read",
    excerpt:
      "Why do societies punish people who break the law? We explore the purposes of punishment and the modern debate between justice that punishes and justice that heals."
  },
  {
    file: "post-technology-society.html",
    title: "Technology and Society: Blessing or Burden?",
    tag: "Technology",
    date: "May 20, 2026",
    readingTime: "6 min read",
    excerpt:
      "Smartphones connect us, distract us and shape who we are. Let's look at the real impact of technology on our relationships, our minds and our digital footprint."
  },
  {
    file: "post-environment.html",
    title: "The Environment and Climate Action",
    tag: "Environment",
    date: "May 12, 2026",
    readingTime: "6 min read",
    excerpt:
      "Climate change is the challenge of our generation. What is actually happening to the planet, and what can ordinary people do to make a real difference?"
  },
  {
    file: "post-health-wellbeing.html",
    title: "Health and Well-being in a Busy World",
    tag: "Health",
    date: "May 4, 2026",
    readingTime: "6 min read",
    excerpt:
      "Being healthy is about far more than not being sick. Discover simple, science-backed habits for your body and mind that fit into a busy modern life."
  }
];
