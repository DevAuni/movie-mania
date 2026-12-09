# Movie Mania

A movie discovery web app built with **React, Vite, Tailwind CSS and Appwrite**, using data from [The Movie Database (TMDB)](https://www.themoviedb.org/).

## Features
- **Search**: find any movie by title, with popular movies shown by default.
- **Trending searches**: the most-searched movies are tracked in Appwrite and shown at the top.
- **Favourites**: save movies to a favourites list that is stored in Appwrite.
- **Routing**: separate pages for all movies and favourites, built with React Router.
- **State management**: search and favourites are shared through the React Context API.

## Tech stack
React 19 · Vite · Tailwind CSS 4 · React Router 7 · Appwrite · TMDB API

## Getting started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file in the project root:
   ```env
   VITE_TMDB_TOKEN=your_tmdb_read_access_token
   VITE_APPWRITE_PROJECT_ID=your_project_id
   VITE_APPWRITE_DATABASE_ID=your_database_id
   VITE_APPWRITE_COLLECTION_ID=your_search_collection_id
   VITE_APPWRITE_FAVOURITES_COLLECTION_ID=your_favourites_collection_id
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

## Acknowledgements
The idea for this project came from a JavaScript Mastery tutorial. I extended it with favourites, routing and Context-based state.
