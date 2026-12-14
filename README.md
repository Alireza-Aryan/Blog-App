# Blog App

A full-stack blog application built with Next.js and Node.js. The project provides a blog browsing experience with post details, categories, and a backend API for managing blog content and user interactions.

## Features

### Frontend

- Browse and view a list of blog posts.
- View individual blog posts using dynamic routes and slugs.
- Browse blog categories.
- Display post cover images and author information.
- Show post reading time and comment counts.
- Loading states with Suspense and custom loading components.
- Custom error handling and 404 pages.
- Persian (RTL) layout with the Vazirmatn font.
- Server-side data fetching using a reusable FetchData component.

### Backend

- RESTful API built with Node.js and Express.
- MongoDB database integration using Mongoose.
- Post management APIs.
- Category management APIs.
- User authentication APIs.
- Comment and reply management.
- Like and bookmark endpoints.
- Image upload support.

## Tech Stack

### Frontend

- Next.js 14
- React 18
- JavaScript
- Tailwind CSS
- Axios
- TanStack React Query
- React Hook Form
- Yup
- Heroicons

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- REST API

## Project Structure

```text
Blog-App/
├── frontend/
│   └── blog-app/
│       ├── public/
│       └── src/
│           ├── app/
│           │   ├── blogs/
│           │   ├── error.jsx
│           │   ├── not-found.jsx
│           │   ├── layout.jsx
│           │   └── page.jsx
│           ├── components/
│           ├── constants/
│           ├── contexts/
│           ├── hooks/
│           ├── services/
│           ├── styles/
│           ├── ui/
│           └── utils/
│
└── backend/
    ├── controllers/
    ├── models/
    ├── routes/
    └── ...
```

## Installation and Setup

Make sure Node.js and MongoDB are installed and available on your system.

### 1. Clone the repository

```bash
git clone <repository-url>
cd <project-folder>
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Configure the required environment variables in your backend `.env` file.

Start the backend server:

```bash
npm run server
```

### 3. Frontend Setup

Open a separate terminal and navigate to the frontend directory:

```bash
cd frontend/blog-app
npm install
```

Create a `.env.development` file in the frontend root directory and configure the backend API URL:

```env
BASE_URL=http://localhost:5000/api
```

Start the Next.js development server:

```bash
npm run dev
```

Open your browser at:

```text
http://localhost:3000
```

**Important:** Start the backend server first using `npm run server`, then run the frontend using `npm run dev` in a separate terminal.

## Available Scripts

### Frontend

| Command         | Description                           |
| --------------- | ------------------------------------- |
| `npm run dev`   | Starts the Next.js development server |
| `npm run build` | Builds the production application     |
| `npm run start` | Starts the production server          |
| `npm run lint`  | Runs Next.js linting                  |

## Environment Variables

### Frontend

| Variable   | Description          |
| ---------- | -------------------- |
| `BASE_URL` | Backend API base URL |

Backend environment variables should be configured according to the backend project requirements.

## Notes

- The frontend and backend run as separate applications.
- The frontend communicates with the backend through REST API endpoints.
- MongoDB is used for backend data storage.
- Do not commit `.env` files or sensitive credentials to GitHub.

## License

This project was developed for educational and portfolio purposes.
