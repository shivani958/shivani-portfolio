# Shivani Chaudhary — MERN Portfolio

A responsive personal portfolio built with **React + Vite** on the frontend and **Node.js + Express + MongoDB Atlas** on the backend.

## Features

- Responsive dark developer-themed design
- Resume-based About, Skills, Projects, Education and Certifications sections
- GitHub links for projects
- Contact form connected to an Express REST API
- Contact messages validated and stored in MongoDB
- Helmet security headers, CORS configuration and contact-form rate limiting

## Project structure

```text
shivani-mern-portfolio/
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   ├── .env.example
│   ├── index.html
│   └── package.json
└── server/
    ├── models/Contact.js
    ├── .env.example
    ├── package.json
    └── server.js
```

## 1. Requirements

Install Node.js (LTS) and npm. Create a MongoDB Atlas cluster and database user, and allow your development IP in Atlas Network Access.

## 2. Run the backend

```bash
cd server
npm install
```

Copy `.env.example` to `.env` and add your MongoDB connection string:

```env
PORT=5000
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@YOUR_CLUSTER.mongodb.net/portfolio?retryWrites=true&w=majority
CLIENT_ORIGIN=http://localhost:5173
```

Replace the placeholders with your own Atlas credentials. Do not commit `.env` to GitHub.

Start the API:

```bash
npm run dev
```

Test `http://localhost:5000/api/health`. The database status should show `connected`.

## 3. Run the React frontend

Open a second terminal:

```bash
cd client
npm install
```

Copy `.env.example` to `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start React:

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## 4. Test the contact form

Submit a message from the Contact section. The frontend sends a POST request to `/api/contact`. A successful request creates a document in the MongoDB `contacts` collection.

## 5. Before deployment

- Set `VITE_API_URL` to your deployed backend API URL, ending in `/api`.
- Set `MONGODB_URI` securely in your backend hosting environment.
- Set `CLIENT_ORIGIN` to your deployed frontend origin (no trailing slash).
- Use HTTPS for deployed frontend and backend.
- Never publish MongoDB credentials or API secrets.
- The portfolio contains only a public contact form; no admin message dashboard is included.

## Resume details represented

Projects: ServiceHub, Nova AI Chatbot, Amazon E-commerce UI Clone and Laser-Based Security Alarm System.

Skills: Python, C, C++, JavaScript, SQL, HTML5, CSS3, React.js, Vite, Node.js, Express.js, REST APIs, JWT, Mongoose, MongoDB, MongoDB Atlas, Streamlit, Groq API, AWS EC2, Application Load Balancer, Git, GitHub, VS Code and Excel.

Education and credentials: B.Tech CGPA 7.82, Full Stack Development Certificate (Tutedude), NCC 'B' Certificate and Internal Smart India Hackathon college-round participation.

## Important content checks

- Verify the live ServiceHub URL before sharing it with recruiters.
- Replace the generic LinkedIn homepage URL in `client/src/App.jsx` with your exact public LinkedIn profile URL.
- Add your resume PDF to the client `public` folder if you want to add a Download Resume button.
- The laser alarm project is described as an academic hardware project; no GitHub link is shown because the resume does not provide one.
