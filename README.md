# Casa Pronta Landing Page

Modern responsive landing page for a personalized homemade frozen meal delivery business.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Project structure

- `app/page.tsx` composes the landing page sections.
- `components/sections/` contains one component per visible page section.
- `components/ui/` contains small reusable interface pieces.
- `components/layout/` contains header and footer.
- `data/site.ts` is the main content file for copy, links, plans, gallery, testimonials and FAQ.
- `app/layout.tsx` contains SEO metadata and global page configuration.

## Customize

Start with `data/site.ts`: update the business name, WhatsApp number, messages, testimonials, FAQ and gallery images. The WhatsApp number should use international format, for example `5511999999999`.
