# Dr. Muhammad Suleman Khan — Personal Website

A clean, executive-level personal website built for easy updates and GitHub Pages deployment.

## 🚀 Quick Deploy to GitHub Pages

1. Create a new GitHub repository (e.g., `dr-suleman-khan`)
2. Push this code to the repository
3. Go to **Settings → Pages**
4. Under "Source", select **GitHub Actions**
5. The site will automatically build and deploy

Your site will be live at: `https://yourusername.github.io/repository-name/`

## 📝 How to Update Content

All content is in **`src/App.tsx`** — just edit the text directly:

| Section | What to Edit |
|---------|-------------|
| **Hero** | Name, subtitle, tags, CTA links |
| **About** | Bio paragraphs, highlight cards (years, industries, etc.) |
| **Experience** | Timeline items (dates, titles, companies, descriptions) |
| **Education** | Education cards (institution, degree, year) |
| **Articles** | Featured research and article links |
| **Expertise** | Expertise cards (title, description) |
| **Contact** | Links (LinkedIn, thesis, university) |

### Example: Adding a new job

Find the Experience section in `src/App.tsx` and add a new `timeline-item`:

```tsx
<div className="timeline-item">
  <div className="timeline-date">2024 — Present</div>
  <div className="timeline-title">New Job Title</div>
  <div className="timeline-company">Company Name</div>
  <div className="timeline-description">Description of the role.</div>
</div>
```

### Changing Colors

Edit the CSS variables at the top of `src/index.css`:

```css
:root {
  --color-primary: #1a2332;    /* Dark navy */
  --color-accent: #c9a84c;     /* Gold accent */
  /* ... more variables */
}
```

## 🎨 Design

- **Style**: Executive / Senior Leadership aesthetic
- **Typography**: Playfair Display (headings) + Inter (body)
- **Colors**: Light backgrounds, navy text, and gold accents
- **Responsive**: Works on all devices

## 🛠 Tech Stack

- React + TypeScript
- Vite (build tool)
- Pure CSS (no framework dependency)
- GitHub Pages compatible

## 📦 Development

```bash
npm install
npm run dev      # Start dev server
npm run build    # Build for production
```
