# Aashik S. Portfolio — React + Vite

## Run locally

1. Install Node.js LTS from https://nodejs.org/
2. Extract this ZIP.
3. Open the extracted `aashik-portfolio` folder in VS Code.
4. Open Terminal > New Terminal and run:

```bash
npm install
npm run dev
```

5. Open the local address shown in the terminal (usually http://localhost:5173).

## Before publishing

Edit `src/App.jsx`:
- Replace `YOUR_EMAIL@example.com` with your email.
- Replace `YOUR-LINKEDIN` with your LinkedIn profile URL.
- Verify all dates and project descriptions.
- Add only images and project details you have permission to publish.

## Build

```bash
npm run build
```

Vite creates the production website in the `dist` folder.

## Deploy to Cloudflare Pages

1. Push this project to a GitHub repository.
2. Sign in to Cloudflare and open Workers & Pages.
3. Create a Pages project and connect your GitHub repository.
4. Set build command to `npm run build`.
5. Set build output directory to `dist`.
6. Deploy. Cloudflare will provide a public `*.pages.dev` URL.

This is a static portfolio: no database or separate backend is needed. Keep confidential employer, IIT Madras or research information out of the public site unless you have permission to publish it.
