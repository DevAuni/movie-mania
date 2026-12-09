# Movie Mania

A small movie search app made with React. Movie data comes from [TMDB](https://www.themoviedb.org/), and I used Appwrite as the backend to store search counts and favourites.

You can search for any movie, see which movies people search for the most, and save the ones you like to a favourites page.

I started this from a JavaScript Mastery tutorial and then added the favourites page, routing with React Router and shared state with the Context API.

Built with React, Vite, Tailwind CSS, React Router and Appwrite.

## Running it locally

Install the packages:

```bash
npm install
```

Create a `.env` file in the project folder with your own keys:

```env
VITE_TMDB_TOKEN=
VITE_APPWRITE_PROJECT_ID=
VITE_APPWRITE_DATABASE_ID=
VITE_APPWRITE_COLLECTION_ID=
VITE_APPWRITE_FAVOURITES_COLLECTION_ID=
```

Then start it:

```bash
npm run dev
```
