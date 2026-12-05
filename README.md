# Rani Rajpurohit — React Portfolio

A responsive dark-theme developer portfolio built with React, Vite, Framer Motion and Lucide icons.

## 1. Install prerequisites

Install:
- Node.js LTS: https://nodejs.org/
- Visual Studio Code: https://code.visualstudio.com/

After installing Node.js, restart VS Code.

## 2. Open the project

1. Extract `rani-portfolio.zip`.
2. Open VS Code.
3. Choose **File → Open Folder**.
4. Select the extracted `rani-portfolio` folder.

## 3. Open the terminal

In VS Code choose **Terminal → New Terminal**.

Run these commands one at a time:

```bash
npm install
npm run dev
```

Vite will show a local address, usually `http://localhost:5173/`.
Press Ctrl and click the address, or copy it into your browser.

## 4. Personalize the portfolio

Open `src/main.jsx`.

- Update `profile.email` to your professional email.
- Check your GitHub and LinkedIn URLs.
- Edit the `skills`, `projects`, `achievements`, `certifications`, and `education` arrays.
- Update project links to the exact repository/demo URLs.
- The profile photo is at `public/images/profile.jpeg`.
- To use a PDF resume, copy it into `public/` and name it `resume.pdf`. The Download Resume button already points there.

## 5. Build for deployment

```bash
npm run build
```

The production website will be generated in the `dist` folder.

## Important content checks

Before publishing:
- Replace the sample email address.
- Verify every project description and technology.
- Add only certifications you have completed.
- Add exact project repository links rather than linking to your general GitHub profile.
- Add your final resume PDF as `public/resume.pdf`.
