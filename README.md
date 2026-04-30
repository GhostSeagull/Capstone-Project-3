# Blog Web Application — Capstone Project 3

A blog web application built as **Capstone Project 3** of **Angela Yu's "The Complete Full-Stack Web Development Bootcamp"** on Udemy. The goal was to build a working blog using Node.js, Express.js and EJS, and I took the opportunity to go further and practice sessions, responsive design, custom modals and EJS partials.

> [**Live demo**](https://capstone-project-3-2cn2.onrender.com)

---

## Features

- **Create posts** — Write a title and content, posts are stored in the session
- **Edit posts** — Only the author of a post can edit it
- **Delete posts** — Protected by author check and a custom confirmation modal
- **Session-based** — Posts persist during the session but reset on server restart (by design)
- **Responsive design** — Works on mobile and desktop
- **EJS partials** — Header and footer reused across pages

---

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| Templating | EJS |
| Sessions | express-session |
| Frontend | HTML, CSS, JavaScript |

---

## Notes

- Posts are stored **in-memory via sessions** and do not persist between server restarts — this is intentional for this stage of the project.
- Each user gets a session-based username on first visit.
- Only the post author can see the Edit and Delete buttons.

---

## Author

**GhostSeagull** — [GitHub](https://github.com/GhostSeagull)

---

*Project built as part of [The Complete Full-Stack Web Development Bootcamp](https://www.udemy.com/course/the-complete-web-development-bootcamp/) by Dr. Angela Yu.*
