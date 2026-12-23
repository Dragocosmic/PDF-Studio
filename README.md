# PDF Studio — 100% browser-based edition

This version is designed to run on GitHub Pages with **no backend and no hosting bill**.
All document processing happens inside each visitor's browser. Files are not uploaded to a PDF Studio server.

## Included tools

- Images to PDF: JPG, PNG, WEBP and BMP (browser image support applies)
- PDF to images: PNG or JPEG, downloaded as a ZIP
- Merge PDFs
- Split PDF into individual pages, downloaded as a ZIP
- Rotate PDF pages
- Optimize/re-save PDF structure (may not reduce every file)
- A4, A3, A5, Letter, Legal, Original and custom page sizes
- Portrait, landscape and automatic orientation
- Fit, fill and stretch image placement
- Margins, background and image quality
- Light/dark theme
- Responsive phone and desktop layout

## Privacy

Files are processed locally in the visitor's browser. The app does not send uploaded documents to a PDF Studio backend. The website hosting provider still receives ordinary website request information (such as IP address) as described in its privacy policy.

## Free hosting

1. Create a **public** GitHub repository named `pdf-studio`.
2. Upload the contents of this folder to the repository root (not the parent folder).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for the deployment. Your URL will be:
   `https://YOUR_GITHUB_USERNAME.github.io/pdf-studio/`

If you prefer GitHub Actions, the included workflow deploys the repository root. In Settings → Pages, choose **GitHub Actions** instead of Deploy from a branch.

## Important notes

- No backend, Render account, API URL, database, or server process is required.
- Visitors need a modern browser and an internet connection to load the app and its libraries. Once loaded, file conversion runs locally.
- Very large PDFs or images can use substantial phone/computer memory. The app sets a practical 100-page limit for PDF-to-image and split operations.
- PDF optimization re-saves the document; it is not a guaranteed lossless compression engine and may not make every PDF smaller.
- Browser-based processing is a good fit for a free personal utility. Check GitHub Pages' current acceptable-use policy before operating it as a commercial or SaaS service.
