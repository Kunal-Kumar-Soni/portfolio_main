<div align="center">
  <h1>Kunal Kumar Soni</h1>
  <p><strong>Full-stack developer portfolio</strong></p>
  <p>Work experience, writing, and what I'm building for the web.</p>
  <p>
    <a href="https://www.kunalkumarsoni.in/"><strong>Live portfolio</strong></a>
    · <a href="https://www.kunalkumarsoni.in/work">Work</a>
    · <a href="https://www.kunalkumarsoni.in/blog">Blog</a>
    · <a href="https://www.kunalkumarsoni.in/resume">Résumé</a>
  </p>
</div>

[![Portfolio preview showing the profile, tech stack, and work experience](./public/screenshot/image.png)](https://www.kunalkumarsoni.in/)

## Portfolio features

- The **homepage** introduces my work as a full-stack developer and highlights my experience building REST APIs, integrating authentication and payments, and setting up CI/CD with GitHub Actions. It also shows my toolkit, project feedback, and GitHub contribution calendar.
- **Work experience** shows the roles I've held, what I contributed, and the technologies I used. Recent entries expand on the homepage, and the Work page has my full work history with dates and locations.
- **Project case studies** show screenshots, technologies, what prompted each build, and the challenges I worked through. Visitors can try the live demos or explore the source code from the project pages.
- The **blog** is where I write about my path into coding, how I learn new tools, and what I take away from building projects. Posts are organized with topic labels and publication dates.
- **Books and Inspired By** share the books that shaped my thinking and the qualities I admire in real people and fictional characters.
- Visitors can **read my résumé** in an embedded PDF viewer and **get in touch** through a contact form with field validation, a send confirmation, and email delivery through Resend.
- The site has **light and dark themes** and respects reduced-motion preferences. Press `Ctrl + K` to jump to a page or `Ctrl + D` to switch themes. A scroll-to-top button appears after you pass the opening section.

## Built with

| Technology                     | Used for                                                                         |
| ------------------------------ | -------------------------------------------------------------------------------- |
| **Next.js**                    | App Router, page metadata, image optimization, and Server Actions                |
| **TypeScript**                 | Typed components and structured portfolio content                                |
| **Motion and CSS**             | Motion springs in the reusable Dock component. CSS keyframes for page entrances. |
| **Tailwind CSS and shadcn/ui** | Responsive styling and UI components built on Radix primitives                   |
| **Resend**                     | Contact form email delivery                                                      |

## Local development

For local development, use npm with **Node.js 26 LTS**. [Node.js releases](https://nodejs.org/en/about/previous-releases)

```bash
git clone https://github.com/Kunal-Kumar-Soni/portfolio_main.git
cd portfolio_main
npm ci
```

Set your Resend API key in `.env.local` at the project root before opening the Contact page or running a production build.

```dotenv
RESEND_API_KEY=re_your_api_key
```

To send email from a fork, set the sender and recipient in [`lib/contact.ts`](./lib/contact.ts). Use a sender address on a domain verified in your Resend account. [Resend domain setup](https://resend.com/docs/dashboard/domains/introduction)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Commands

| Command                | What it does                   |
| ---------------------- | ------------------------------ |
| `npm run dev`          | Start the development server   |
| `npm run lint`         | Run ESLint                     |
| `npm run format:check` | Check formatting with Prettier |
| `npm run build`        | Create a production build      |
| `npm start`            | Serve the production build     |

## Project structure

| Path                    | Contents                                                     |
| ----------------------- | ------------------------------------------------------------ |
| `app/`                  | Page routes, site metadata, and global styles                |
| `components/`           | Page sections, navigation, and reusable UI                   |
| `data/`                 | Projects, experience, skills, blog posts, and personal lists |
| `lib/`                  | Contact form server action and shared helpers                |
| `assets/` and `public/` | Images and other static assets                               |

## License

The source code is available under the [MIT License](./LICENSE).
