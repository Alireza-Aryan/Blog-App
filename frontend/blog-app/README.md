# Blog App

A full-stack blog application built with **Next.js** and **Node.js**, featuring blog posts, categories, comments, user interactions, and content management.

## Features

### Frontend

- Browse and view blog posts.
- View individual blog post details.
- Browse posts by category.
- Display post authors and cover images.
- Loading and error handling.
- Custom 404 pages.

### Backend

- User authentication API.
- Blog post management.
- Category management.
- Comments and replies.
- Like and bookmark functionality.
- Image upload support.

## Technologies

### Frontend

- Next.js 14
- React 18
- Tailwind CSS
- JavaScript
- Axios

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API

## Project Structure

```text
Blog-App/
├── backend/
│   ├── app/
│   ├── uploads/
│   ├── package.json
│   └── ...
│
└── frontend/
    └── blog-app/
        ├── public/
        ├── src/
        │   ├── app/
        │   ├── components/
        │   ├── hooks/
        │   ├── ui/
        │   └── ...
        ├── package.json
        └── ...
```

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/Alireza-Aryan/Blog-App.git
cd Blog-App
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Configure your environment variables using the provided `.env.example` file.

Start the backend server:

```bash
npm run server
```

### 3. Frontend Setup

Open a **new terminal** and navigate to the frontend directory:

```bash
cd frontend/blog-app
npm install
```

Start the Next.js development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:3000
```

**Important:** Start the backend server first using `npm run server`, then run the frontend using `npm run dev` in a separate terminal.

## Demo Login

Use the following credentials to test the demo login:

| Field    | Value          |
| -------- | -------------- |
| Email    | user@gmail.com |
| Password | 1234           |

## API

The frontend communicates with the backend through a REST API.

Default API base URL:

```text
http://localhost:5000/api
```

## Notes

- Make sure MongoDB is running and the backend environment variables are configured correctly.
- Both frontend and backend must be running simultaneously.
- The current frontend version is not fully responsive.

## Author

**Alireza Aryan**

GitHub: [Alireza-Aryan](https://github.com/Alireza-Aryan)
