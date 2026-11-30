# FangShi – piano teacher website

[![CI](https://github.com/arlanviray/fangshi-pianoteacher/actions/workflows/ci.yml/badge.svg)](https://github.com/arlanviray/fangshi-pianoteacher/actions/workflows/ci.yml)

The website for FangShi, a piano teacher: [fangshi.co.uk](http://www.fangshi.co.uk).

Built with Next.js as a static site. The text, images and testimonials come from Contentful. Each page is built with its content already in the HTML, so search engines see all of it. Contentful is only read during the build, so edits there go live after the next build and deploy.

## Features

- Home page with lesson approaches and a testimonial slider (Swiper)
- About and Contact pages, with content edited in Contentful
- Contact form that emails enquiries through a small PHP script (PHPMailer)
- Mobile menu, and page titles and descriptions from Contentful

## Run it

```bash
npm install
npm run dev
```

The site needs the Contentful space ID and a read-only Delivery API token in `.env.local`, which Git ignores:

```bash
CONTENTFUL_SPACE_ID=your-space-id
CONTENTFUL_ACCESS_TOKEN=your-delivery-token
```

## Scripts

| Command             | What it does                                       |
| ------------------- | -------------------------------------------------- |
| `npm run dev`       | Starts the dev server                              |
| `npm run build`     | Builds the static site into `out/`                 |
| `npm test`          | Runs the Vitest tests                              |
| `npm run lint`      | Lints with Next.js's ESLint config                 |
| `npm run typecheck` | Type-checks with TypeScript                        |
| `npm run format`    | Formats with Prettier (and sorts Tailwind classes) |

## Deploying

`npm run build` writes the whole site to `out/`, including `ContactEnquiry.php`, PHPMailer and `.htaccess` from `public/`. `scripts/deploy.sh <ssh-key>` uploads it to the site's folder on IONOS, with the HTML pages last.

The **Deploy** workflow in GitHub Actions does both:

- **Run workflow** on the Actions tab deploys straight away, for example after an edit in Contentful.
- Every morning at 06:00 UTC it checks Contentful and deploys only if something was published since the last deploy (`scripts/content-hash.sh`).

It needs three repository secrets: `CONTENTFUL_SPACE_ID`, `CONTENTFUL_ACCESS_TOKEN` and `IONOS_SSH_KEY`, the private half of an SSH key that's only used for this deploy.

The contact form reads its SMTP login from `_private/mail.php` at the top of the hosting space, two folders above the site. It's outside Git and blocked from the web. It returns a PHP array with `host`, `port`, `username`, `password` and `from_email`.

## Project layout

- `app/`: pages (Home, About, Contact), layout, header and footer
- `app/helpers/contentful.ts`: Contentful queries and the build-time fetch
- `app/helpers/contactForm.ts`: contact form checks
- `public/`: images, the contact form script, PHPMailer and `.htaccess`

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 3, Sass, Swiper and Contentful.
