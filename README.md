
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
