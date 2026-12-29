# Md. Maruf Hossain — Portfolio

A static portfolio with a split portrait hero, section-specific binary signatures, project pages, skills, contact options and a downloadable CV. No build step is required.

## Preview locally

Open index.html in a browser, or run the following command from this folder.

    python -m http.server 8000

Then open http://localhost:8000.

## Publish with GitHub Pages

1. Create a GitHub repository. For a personal address, name it YOUR-USERNAME.github.io. A normal repository name also works.
2. Upload the **contents** of this folder to the repository root. index.html should be beside style.css, hero.css and palette.css.
3. Open Settings → Pages. Under Build and deployment, choose Deploy from a branch.
4. Select main and / (root), then Save. Open the URL displayed in Pages after deployment.

A public repository works with GitHub Free. A private repository requires a plan that supports Pages for private repositories. Your student benefits may include GitHub Pro once activated. The published Pages site is public.

Official guide: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Edit before publishing

- Update profile.js with your GitHub, LinkedIn, Facebook and public email. Empty links appear as inactive labels.
- Add project live and GitHub links in profile.js when ready.
- Edit biography, education and skills in index.html. Review project descriptions and completion labels.
- Replace maruf-hossain-cv.pdf to update the download. The current PDF was supplied separately; cv.html is an older editable version and may differ.
- Review the CV and portrait before making the repository public.

## Layout and colors

The home page starts with the full portrait and reveals the binary artwork as you scroll. On desktop, a shared portrait follows scroll between section columns. It shrinks and crosses through the empty bridges between sections, with a brief scanline dissolve. Sections retain a minimum viewport height. On small screens and with reduced motion enabled, portraits stay in their own layout areas.

Edit palette.css for backgrounds and text colors. hero.css controls the responsive layout and bridge size. hero-motion.js controls the shared portrait route. The signature images are transparent binary artwork. Optional tools in tools/ regenerate the artwork with Pillow and NumPy.

## Domain options

Start with GitHub Pages at https://marufhossainn.github.io if you use the repository name marufhossainn.github.io. A custom domain can be added later in Settings → Pages → Custom domain. Follow GitHub's domain setup guide for your registrar.

GitHub Education currently lists a one-year .me registration through Namecheap in the Student Developer Pack. Check eligibility, availability and renewal pricing before claiming it. Suggested name: marufhossain.me, if available.

https://education.github.com/pack
https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site
