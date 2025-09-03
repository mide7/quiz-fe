# Quiz App (React + React Router + Tanstack Query + Axios + Tailwind CSS)

This project is a frontend application for managing quizzes.
It is built with **React**, **React Router**, **Tanstack Query**, **Axios**, and **Tailwind CSS**.

---

## 🚀 How to Run the Project

### Prerequisites
- [Node.js v22+](https://nodejs.org/)

### Local Development

## Clone the repository

```bash
git clone https://github.com/mide7/quiz-fe.git
cd quiz-fe
```

## Installation

Install the dependencies:

```bash
npm install
```

## Create a .env file

```bash
cp .env.example .env
```

Fill in the values for the environment variables in the `.env` file.

## Development

Start the development server with HMR:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173`.

## Building for Production

Create a production build:

```bash
npm run build
```

## Deployment

### Docker Deployment

To build and run using Docker:

```bash
docker build -t my-app .

# Run the container
docker run -p 3000:3000 my-app
```


## Styling

This template comes with [Tailwind CSS](https://tailwindcss.com/) already configured for a simple default starting experience. You can use whatever CSS framework you prefer.

---

