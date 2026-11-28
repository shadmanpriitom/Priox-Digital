# Priox Digital

A one-page React and Vite website for a Bangladesh-based digital agency. It includes service search, three offers, WhatsApp consultation requests, and a contact form that prepares WhatsApp or email drafts.

## Run locally

Install Node.js 22.12 or newer. From the project directory, run these commands.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To check the production build locally, run the following commands and open the preview URL.

```sh
npm run build
npm run preview
```

The production files are written to `dist/`. Vite uses a relative asset base so the same build works at the root of a domain or under a GitHub repository path. The font and favicon are bundled with the site.

## Publish with GitHub Pages

1. Create an empty GitHub repository named `priox-digital`. A public repository supports GitHub Pages on GitHub Free. Keep the included project files at the repository root, including the hidden `.github/` directory.
2. Extract the source ZIP if you received it as an archive. Open a terminal in the extracted `priox-digital` directory and run the commands below. Replace `YOUR-USERNAME` with your GitHub username or organization name.

   ```sh
   git init -b main
   git add .
   git commit -m "Add Priox Digital website"
   git remote add origin https://github.com/YOUR-USERNAME/priox-digital.git
   git push -u origin main
   ```

3. In the GitHub repository, open **Settings → Pages**. Under **Build and deployment**, choose **GitHub Actions** as the source.
4. Open **Actions → Deploy to GitHub Pages → Run workflow** and choose the `main` branch. Future pushes to `main` deploy automatically.
5. Open the URL shown by the deployment job or in **Settings → Pages**. For a repository named `priox-digital`, the default address is `https://YOUR-USERNAME.github.io/priox-digital/`.

## Update the website

- Edit the services, offer features and prices, and copy in `src/main.jsx`.
- Update `whatsappNumber` if the business number changes. Use the country code and digits only, for example `8801316826427`. The consultation and contact links open drafts in the visitor’s WhatsApp or email app.
- Replace the example `hello@prioxdigital.com` address with a monitored inbox, and replace the demo Facebook and Instagram links with your agency’s page URLs when they’re ready.
- Edit the design and breakpoints in `src/styles.css`, and the title and descriptions in `index.html`.
