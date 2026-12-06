# Robotics: Full-Stack App (Final Exam)

**Live demo:** https://maharrambayramov.github.io/Final_Exam/

A robotics company website with a product list, a detail page for each robot and an "Add robot" form with validation.

| Part | Tech |
|---|---|
| `finalfront/` | React 18, React Router, Ant Design, MUI icons, react-hook-form + yup, react-helmet |
| `finalbacend/` | Node.js, Express, Mongoose (MongoDB), REST API: `GET /robots`, `GET /robots/:id`, `POST /robots` |

## Run with the back end
```bash
# 1. API
cd finalbacend
cp .env.example .env      # put your MongoDB connection string in DB_URL
npm install
node server.js            # http://localhost:5050

# 2. Front end
cd ../finalfront
npm install
REACT_APP_API_URL=http://localhost:5050 npm start
```

## Live demo mode
GitHub Pages can only host static files, so the online demo runs without the API. When `REACT_APP_API_URL` is not set, `src/api.js` stores robots in the browser's `localStorage`. Robots you add there are saved only in your own browser.

Publish a new version with `cd finalfront && npm run deploy`.
