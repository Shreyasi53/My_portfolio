# Personal Portfolio
A full-stack portfolio website built with React, Tailwind CSS, Node.js, Express.js, MongoDB, and Resend. It showcases my projects, skills, and provides a fully functional contact form that stores messages in MongoDB and sends email notifications.

## Live Demo
🔗 https://your-netlify-url.netlify.app
---

## Features
- Responsive design for desktop and mobile
- Modern UI built with Tailwind CSS
- Projects showcase
- Skills section
- About Me section
- Contact form with backend integration
- Server-side form validation
- Stores contact messages in MongoDB Atlas
- Sends email notifications using Resend
- Error handling and user-friendly feedback
---

##  Tech Stack
### Frontend
- React
- Vite
- Tailwind CSS
- Axios
- Lucide React
### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Resend
- Express Validator
- CORS
- Dotenv
---

## Project Structure
```
portfolio/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
└── README.md
```
---

##  Contact Form Workflow

```
User
   │
   ▼
React Frontend
   │
Axios Request
   │
   ▼
Express API
   │
Validation
   │
   ├────────► MongoDB Atlas
   │
   └────────► Resend Email Service
                │
                ▼
          Email Notification
```


