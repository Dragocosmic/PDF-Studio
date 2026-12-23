# PDF Studio — Step-by-step free deployment guide

## What you are setting up

This edition uses GitHub Pages only. There is no separate backend server and no payment account to connect. Visitors' files are processed in their own browser.

**Cost: ₹0** for the GitHub Pages project within GitHub's free-plan limits. You do not need to buy a domain.

## Before you start

- A GitHub account.
- The `pdf-studio-free-browser.zip` file from this download.
- A computer is easier for the first setup. After publishing, the app works on phones too.

## Step 1 — Download and extract the project

1. Download `pdf-studio-free-browser.zip`.
2. Open your Downloads folder.
3. Right-click the ZIP file.
4. Choose **Extract All**.
5. Open the extracted `pdf-studio-free` folder.

You should see `index.html`, `app.js`, `styles.css`, `README.md`, `.nojekyll`, and a `.github` folder.

Important: upload the files inside `pdf-studio-free`, not the ZIP itself and not an extra parent folder.

## Step 2 — Create a GitHub repository

1. Open https://github.com and sign in.
2. Click the **+** button near the top-right.
3. Choose **New repository**.
4. Repository name: `pdf-studio`
5. Choose **Public** (required for GitHub Free Pages on a personal account).
6. You can leave the other options as they are.
7. Click **Create repository**.

## Step 3 — Upload the project files

1. On the new repository page, click **Add file**.
2. Choose **Upload files**.
3. Open the extracted `pdf-studio-free` folder on your computer.
4. Select all files and folders inside it.
5. Drag them into the GitHub upload area.
6. Scroll down and click **Commit changes**.

Make sure `index.html` is visible at the top level of the repository. Do not put everything inside another folder named `pdf-studio-free`.

If GitHub's browser upload does not show the hidden `.github` folder, you can skip it and use the simpler branch deployment in Step 4. The `.github` folder is only needed for the optional GitHub Actions method.

## Step 4 — Turn on GitHub Pages

1. In your repository, click **Settings**.
2. In the left menu, click **Pages**.
3. Find **Build and deployment**.
4. Under **Source**, select **Deploy from a branch**.
5. Under **Branch**, select `main`.
6. In the folder dropdown, select `/(root)`.
7. Click **Save**.

GitHub will publish your website. It can take a few minutes.

## Step 5 — Open your website

Go back to **Settings → Pages**. GitHub will show the published website link.

It should look like:

`https://YOUR-GITHUB-USERNAME.github.io/pdf-studio/`

Replace `YOUR-GITHUB-USERNAME` with your actual GitHub username. Open the link in a new browser tab.

## Step 6 — Test the app

Try these tests:

1. Open **Images to PDF**, choose two JPG or PNG images, and click **Convert to PDF**.
2. Open **PDF to Images**, choose a small PDF, and download the ZIP.
3. Open **Merge PDF**, choose two PDFs, and merge them.
4. Open **Split PDF**, choose a PDF with two or three pages.
5. Open **Rotate PDF**, choose a PDF and rotate it.
6. Open **Optimize PDF** and check that the resulting PDF opens.
7. Test the website on your phone.

## Step 7 — Share it

Copy your GitHub Pages link and send it to anyone. They do not need a GitHub account or to install an app.

## How to update your website later

1. Open your GitHub repository.
2. Open the file you want to change.
3. Click the pencil (Edit) button.
4. Make your change.
5. Click **Commit changes**.
6. Wait for GitHub Pages to publish the update.

## Common problems

**I see a 404 page:** Check that `index.html` is at the repository root, and that Pages is set to `main` and `/(root)`. Wait a few minutes and refresh.

**The page opens but the buttons do not work:** Check your internet connection. The app loads PDF libraries from public CDN services. Try another browser or wait and retry if the CDN is temporarily unavailable.

**A large PDF crashes or freezes my phone:** Try a smaller file or lower the PDF-to-image resolution. Browser memory is limited, especially on phones.

**My files are private:** This version processes files locally in the browser and does not send them to a PDF Studio backend. The website provider still receives normal website visit information.

## Free-plan and policy notes

- GitHub Pages is free for public repositories on GitHub Free, subject to usage limits.
- GitHub documents a soft bandwidth limit of 100 GB/month and a published site size limit of 1 GB. See https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- GitHub Pages is intended for project and informational sites, not commercial SaaS hosting. Check the current acceptable-use rules if you plan to turn PDF Studio into a commercial service.
- This version is not a guarantee of uninterrupted uptime. GitHub can apply limits or maintenance.
- PDF files are processed by the visitor's own browser. A modern browser and internet connection to load the site and its libraries are required.
- The optimize option re-saves a PDF; it cannot guarantee a smaller output file.
