# Velvet Flurry — English Blog Project

A small, creative blog built with **plain HTML, CSS and JavaScript** (no frameworks,
no build step). It consolidates five posts, including the two required for the
formative component:

1. **Critical Thinking and Media Literacy**
2. **Crime and Punishment**

…plus three extra posts: *Technology and Society*, *The Environment and Climate
Action*, and *Health and Well-being*.

---

## ✏️ How to personalise it (read this first!)

Almost everything you need to change is in **one file**: `assets/posts.js`.

```js
const SITE = {
  title: "Velvet Flurry",        // ← your blog name
  tagline: "Ideas worth ...",     // ← short description under the title
  author: "Your Name",            // ← PUT YOUR NAME HERE
  year: new Date().getFullYear()
};
```

- To **change your name and blog title**, edit `SITE` above. It updates the header,
  footer and post bylines automatically.
- To **edit a post's text**, open the matching `post-*.html` file and change the
  words inside the `<div class="article-body">` section.
- To **add a new post**: copy any `post-*.html` file, write your content, then add a
  new object to the `POSTS` array in `assets/posts.js`.

---

## 👀 Preview it on your computer

Just **double-click `index.html`** — it opens in your browser. That's it.

(Optional, to imitate the real server: run `python -m http.server` in this folder and
open `http://localhost:8000`.)

---

## 🚀 Publish it on GitHub Pages (free)

1. Create a free account at [github.com](https://github.com) if you don't have one.
2. Create a **new repository** (e.g. `english-blog`) and upload all the files in this
   folder (you can drag and drop them on the GitHub website).
3. In the repository, go to **Settings → Pages**.
4. Under **Source**, choose the **`main`** branch and the **`/ (root)`** folder, then
   click **Save**.
5. Wait about a minute. GitHub will give you a public link like:
   `https://your-username.github.io/english-blog/`

Share that link — your blog is live! 🎉

---

## 📁 Files

| File | What it is |
|------|------------|
| `index.html` | Home page with the post cards, search and filters |
| `post-media-literacy.html` | Post 1 — Critical Thinking and Media Literacy |
| `post-crime-and-punishment.html` | Post 2 — Crime and Punishment |
| `post-technology-society.html` | Post 3 — Technology and Society |
| `post-environment.html` | Post 4 — The Environment and Climate Action |
| `post-health-wellbeing.html` | Post 5 — Health and Well-being |
| `assets/styles.css` | All the styling (colours, layout, light/dark theme) |
| `assets/main.js` | Theme toggle, card rendering, search and filters |
| `assets/posts.js` | Your settings + the list of posts |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

---

## ✨ Features

- Clean, modern, responsive design (looks good on phones and computers).
- 🌙 / ☀️ **Light & dark mode** toggle (it remembers your choice).
- 🔍 **Search box** and topic **filter buttons** on the home page.
- Each post has key vocabulary and discussion questions — handy for an English class.
