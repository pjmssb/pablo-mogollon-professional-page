
# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/74e5f6d8-3ccc-417f-bdb5-a1c0cddfe917

## Project Structure and Assets

### Assets Organization
- `public/` - Contains static assets that can be directly accessed:
  - Place images in `public/images/`
  - Place documents (PDFs, etc) in `public/documents/`
  - Place other media files in `public/media/`

### Content and Localization
- Translations are managed in `src/utils/translations.ts`
- To update content in multiple languages:
  1. Add new translation keys to each language object in the translations file
  2. Use the `t()` function from the `useLanguage` hook to display translated content
  3. Example: `const { t } = useLanguage(); <p>{t('projects.title')}</p>`

### Components Structure
- `src/components/` - Contains reusable UI components
- `src/layout/` - Contains layout components like PageLayout
- `src/pages/` - Contains page components
- `src/hooks/` - Contains custom React hooks
- `src/context/` - Contains React context providers
- `src/utils/` - Contains utility functions and data

## Color Palette

The site uses a carefully selected color palette with CSS variables for theming:

### Light Mode
- Background: White (`--background: 0 0% 100%`, RGB: 255,255,255)
- Foreground/Text: Dark Gray (`--foreground: 240 10% 3.9%`, RGB: 9,9,11)
- Primary: Blue (`--primary: 210 100% 50%`, RGB: 0,128,255)
- Secondary: Light Gray (`--secondary: 240 5% 96%`, RGB: 243,244,246)
- Muted: Light Gray (`--muted: 240 5% 96%`, RGB: 243,244,246)
- Accent: Light Gray (`--accent: 240 5% 96%`, RGB: 243,244,246)
- Border: Light Gray (`--border: 240 6% 90%`, RGB: 226,228,231)
- Destructive: Red (`--destructive: 0 84% 60%`, RGB: 245,74,74)

### Dark Mode
- Background: Dark Gray (`--background: 240 10% 3.9%`, RGB: 9,9,11)
- Foreground/Text: Off-White (`--foreground: 0 0% 98%`, RGB: 250,250,250)
- Primary: Blue (`--primary: 210 100% 50%`, RGB: 0,128,255)
- Secondary: Darker Gray (`--secondary: 240 4% 12%`, RGB: 29,30,32)
- Muted: Darker Gray (`--muted: 240 4% 12%`, RGB: 29,30,32)
- Accent: Darker Gray (`--accent: 240 4% 12%`, RGB: 29,30,32)
- Border: Dark Gray (`--border: 240 4% 16%`, RGB: 38,39,42)
- Destructive: Dark Red (`--destructive: 0 63% 31%`, RGB: 127,29,29)

### Special Effects
- Glass (Light): `background: rgba(255, 255, 255, 0.7)`
- Glass (Dark): `background: rgba(20, 20, 20, 0.7)`
- Text Gradient: From white to transparent
- Blur Effects: Various backdrop-filter blur values

These colors are defined as CSS variables in the `index.css` file and can be modified there to update the global theme.

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/74e5f6d8-3ccc-417f-bdb5-a1c0cddfe917) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with .

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/74e5f6d8-3ccc-417f-bdb5-a1c0cddfe917) and click on Share -> Publish.

## I want to use a custom domain - is that possible?

We don't support custom domains (yet). If you want to deploy your project under your own domain then we recommend using Netlify. Visit our docs for more details: [Custom domains](https://docs.lovable.dev/tips-tricks/custom-domain/)
