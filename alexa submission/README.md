# Full-Stack Todo Application

A modern, full-featured todo application with user authentication, built with React, Node.js, Express, and MongoDB.

## 🚀 Features

- ✅ **User Authentication** - Secure JWT-based authentication with register/login
- 📝 **CRUD Operations** - Create, Read, Update, and Delete todos
- 🎨 **Priority Levels** - Low, Medium, High priority tasks
- 📅 **Due Dates** - Set and track due dates for tasks
- ✔️ **Task Completion** - Toggle task completion status
- 🔍 **Filters** - View all, active, completed, or high-priority tasks
- 📱 **Responsive Design** - Beautiful UI that works on all devices
- 🎯 **Real-time Updates** - Instant UI updates after actions

## 🛠️ Tech Stack

### Frontend
- React 18
- React Router v6
- Axios for API calls
- Vite (build tool)
- CSS3 with modern features

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcrypt.js for password hashing

## 📁 Project Structure

```
├── backend/
│   ├── config/          # Database configuration
│   ├── middleware/      # Authentication middleware
│   ├── models/          # MongoDB models (User, Todo)
│   ├── routes/          # API routes
│   ├── utils/           # Utility functions
│   ├── .env.example     # Environment variables template
│   ├── package.json
│   └── server.js        # Express server
│
├── frontend/
│   ├── src/
│   │   ├── api/         # API integration
│   │   ├── components/  # React components
│   │   ├── context/     # Context providers
│   │   ├── pages/       # Page components
│   │   ├── App.jsx      # Main App component
│   │   ├── main.jsx     # Entry point
│   │   └── index.css    # Global styles
│   ├── .env.example     # Environment variables template
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from example:
```bash
cp .env.example .env
```

4. Update `.env` with your MongoDB URI and JWT secret:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
```

5. Start the server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from example:
```bash
cp .env.example .env
```

4. Update `.env` if needed (default works for local development):
```env
VITE_API_URL=http://localhost:5000/api
```

5. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Todos
- `GET /api/todos` - Get all todos (protected)
- `GET /api/todos/:id` - Get single todo (protected)
- `POST /api/todos` - Create new todo (protected)
- `PUT /api/todos/:id` - Update todo (protected)
- `DELETE /api/todos/:id` - Delete todo (protected)
- `PATCH /api/todos/:id/toggle` - Toggle completion (protected)

## 🌐 Deployment

### Backend Deployment (Render)

1. Create a new Web Service on [Render](https://render.com)
2. Connect your GitHub repository
3. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment Variables**: Add `MONGODB_URI`, `JWT_SECRET`, `NODE_ENV=production`

### Frontend Deployment (Vercel/Netlify)

#### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Navigate to frontend directory
3. Run: `vercel`
4. Add environment variable: `VITE_API_URL=your_backend_url/api`

#### Netlify
1. Build the frontend: `npm run build`
2. Deploy the `dist` folder to Netlify
3. Add environment variable: `VITE_API_URL=your_backend_url/api`

## 🎨 Features Explained

### Authentication System
- Secure password hashing with bcrypt
- JWT token-based authentication
- Protected routes on both frontend and backend
- Automatic token storage in localStorage

### Todo Management
- **Create**: Add new tasks with title, description, priority, and due date
- **Read**: View all tasks with filtering options
- **Update**: Toggle completion status
- **Delete**: Remove tasks with confirmation

### Filtering Options
- **All**: View all tasks
- **Active**: Only incomplete tasks
- **Completed**: Only completed tasks
- **High Priority**: Urgent tasks that need attention

### UI/UX Features
- Modern gradient background
- Smooth animations and transitions
- Responsive design for mobile and desktop
- Clear visual feedback for actions
- Empty state messages
- Loading states

## 🔐 Security Features

- Password hashing with bcrypt (10 salt rounds)
- JWT tokens with 30-day expiration
- Protected API routes with middleware
- CORS configuration for secure cross-origin requests
- Input validation on both client and server
- User-specific data isolation

## 📝 Usage Guide

1. **Register**: Create a new account with name, email, and password
2. **Login**: Sign in with your credentials
3. **Add Task**: Fill in the form and click "Add Task"
4. **Complete Task**: Click the checkbox to mark as complete
5. **Filter Tasks**: Use the filter tabs to view specific task groups
6. **Delete Task**: Click the delete button to remove a task

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ for the Alexa submission

## 🙏 Acknowledgments

- React team for the amazing framework
- Express.js for the robust backend
- MongoDB for the flexible database
- Vite for lightning-fast builds
