# 🏗️ Application Architecture

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         USER BROWSER                         │
│                      (Any Device/Platform)                   │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ HTTPS
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (React + Vite)                   │
│                    Deployed on Vercel                        │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Pages                                                  │ │
│  │  ├─ Login.jsx                                          │ │
│  │  ├─ Register.jsx                                       │ │
│  │  └─ Dashboard.jsx                                      │ │
│  │                                                         │ │
│  │  Components                                             │ │
│  │  └─ PrivateRoute.jsx                                   │ │
│  │                                                         │ │
│  │  Context                                                │ │
│  │  └─ AuthContext.jsx (State Management)                │ │
│  │                                                         │ │
│  │  API Layer                                              │ │
│  │  └─ api.js (Axios HTTP Client)                        │ │
│  └────────────────────────────────────────────────────────┘ │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ REST API (JSON)
                       │ Authorization: Bearer <JWT>
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                   BACKEND (Node.js + Express)                │
│                    Deployed on Render                        │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Routes                                                 │ │
│  │  ├─ /api/auth/register  (POST)                        │ │
│  │  ├─ /api/auth/login     (POST)                        │ │
│  │  ├─ /api/auth/me        (GET - Protected)             │ │
│  │  ├─ /api/todos          (GET, POST - Protected)       │ │
│  │  ├─ /api/todos/:id      (GET, PUT, DELETE - Protected)│ │
│  │  └─ /api/todos/:id/toggle (PATCH - Protected)         │ │
│  │                                                         │ │
│  │  Middleware                                             │ │
│  │  └─ auth.js (JWT Verification)                        │ │
│  │                                                         │ │
│  │  Models (Mongoose)                                      │ │
│  │  ├─ User.js                                            │ │
│  │  └─ Todo.js                                            │ │
│  │                                                         │ │
│  │  Utils                                                  │ │
│  │  └─ generateToken.js                                   │ │
│  └────────────────────────────────────────────────────────┘ │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ MongoDB Driver
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                   DATABASE (MongoDB Atlas)                   │
│                      Cloud Hosted                            │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Collections                                            │ │
│  │  ├─ users                                              │ │
│  │  │  └─ { _id, name, email, password (hashed) }        │ │
│  │  │                                                      │ │
│  │  └─ todos                                              │ │
│  │     └─ { _id, user, title, description,               │ │
│  │          completed, priority, dueDate }                │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

### Authentication Flow

```
1. REGISTER
   User Input → Frontend (React) → POST /api/auth/register
   → Backend validates → bcrypt hashes password → MongoDB stores
   → JWT generated → Sent to frontend → Stored in localStorage

2. LOGIN
   User Input → Frontend → POST /api/auth/login
   → Backend validates → bcrypt compares password
   → JWT generated → Sent to frontend → Stored in localStorage

3. PROTECTED REQUESTS
   User Action → Frontend adds JWT to headers
   → Backend middleware verifies JWT → Extracts user ID
   → Proceeds to route handler
```

### Todo Operations Flow

```
CREATE TODO
   User Input → Dashboard.jsx → POST /api/todos + JWT
   → Auth Middleware → Verify user → Create in DB
   → Return todo → Update UI

GET TODOS
   Dashboard loads → GET /api/todos + JWT
   → Auth Middleware → Find user's todos → Return array
   → Display in UI with filters

UPDATE TODO (Toggle)
   User clicks checkbox → PATCH /api/todos/:id/toggle + JWT
   → Auth Middleware → Verify ownership → Toggle complete
   → Return updated todo → Update UI

DELETE TODO
   User clicks delete → DELETE /api/todos/:id + JWT
   → Auth Middleware → Verify ownership → Delete from DB
   → Return success → Remove from UI
```

## Security Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Security Layers                       │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  1. PASSWORD SECURITY                                    │
│     • Minimum 6 characters                              │
│     • bcrypt hashing (10 salt rounds)                   │
│     • Never stored in plain text                        │
│     • Select: false on password field                   │
│                                                          │
│  2. JWT AUTHENTICATION                                   │
│     • Token generated on login                          │
│     • Includes user ID in payload                       │
│     • 30-day expiration                                  │
│     • Signed with secret key                            │
│     • Sent in Authorization header                      │
│                                                          │
│  3. MIDDLEWARE PROTECTION                                │
│     • Verifies JWT on protected routes                  │
│     • Extracts user from token                          │
│     • Attaches to request object                        │
│     • Returns 401 if invalid/missing                    │
│                                                          │
│  4. DATA ISOLATION                                       │
│     • Users query filtered by user ID                   │
│     • Ownership verification on updates                 │
│     • Cannot access other users' data                   │
│     • Backend enforces all permissions                  │
│                                                          │
│  5. INPUT VALIDATION                                     │
│     • express-validator on backend                      │
│     • HTML5 validation on frontend                      │
│     • Required field checks                             │
│     • Type validation                                    │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

## Component Hierarchy

```
Frontend Component Tree:

App.jsx
├── AuthProvider (Context)
│   └── Router
│       ├── Route: /login
│       │   └── Login.jsx
│       │
│       ├── Route: /register
│       │   └── Register.jsx
│       │
│       ├── Route: /dashboard (Protected)
│       │   └── PrivateRoute
│       │       └── Dashboard.jsx
│       │           ├── Navbar
│       │           │   ├── Brand
│       │           │   ├── User Info
│       │           │   └── Logout Button
│       │           │
│       │           ├── Todo Header
│       │           │   ├── Add Todo Form
│       │           │   └── Filter Tabs
│       │           │
│       │           └── Todos List
│       │               └── Todo Item (map)
│       │                   ├── Checkbox
│       │                   ├── Todo Content
│       │                   └── Actions
│       │
│       └── Route: / → Redirect to /dashboard
```

## API Request/Response Examples

### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response 201:
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Create Todo
```http
POST /api/todos
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the todo app",
  "priority": "high",
  "dueDate": "2025-10-20"
}

Response 201:
{
  "_id": "507f1f77bcf86cd799439012",
  "user": "507f1f77bcf86cd799439011",
  "title": "Complete project",
  "description": "Finish the todo app",
  "priority": "high",
  "dueDate": "2025-10-20T00:00:00.000Z",
  "completed": false,
  "createdAt": "2025-10-16T10:00:00.000Z",
  "updatedAt": "2025-10-16T10:00:00.000Z"
}
```

## Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique, lowercase),
  password: String (required, hashed, select: false),
  createdAt: Date,
  updatedAt: Date
}

Indexes:
- email: unique
```

### Todos Collection
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: 'User', required),
  title: String (required),
  description: String,
  completed: Boolean (default: false),
  priority: String (enum: ['low', 'medium', 'high'], default: 'medium'),
  dueDate: Date,
  createdAt: Date,
  updatedAt: Date
}

Indexes:
- user: 1 (for efficient queries)
- createdAt: -1 (for sorting)
```

## State Management

```
Frontend State Architecture:

1. Authentication State (Context)
   ├── user: { _id, name, email, token }
   ├── isAuthenticated: boolean
   ├── login(credentials)
   ├── register(userData)
   └── logout()

2. Todo State (Component State)
   ├── todos: Array<Todo>
   ├── filteredTodos: Array<Todo>
   ├── filter: 'all' | 'active' | 'completed' | 'high'
   └── formData: { title, description, priority, dueDate }

3. Local Storage
   ├── token: JWT string
   └── user: User object JSON
```

## Deployment Architecture

```
Production Environment:

┌──────────────────┐
│   User Browser   │
└────────┬─────────┘
         │
         ├─────────────────────┐
         │                     │
         ▼                     ▼
┌────────────────┐    ┌───────────────┐
│ Vercel CDN     │    │ Render Server │
│ (Frontend)     │    │ (Backend)     │
│                │    │               │
│ • Static files │    │ • Node.js     │
│ • React app    │◄───┤ • Express API │
│ • Auto SSL     │    │ • Auto SSL    │
│ • Global CDN   │    │ • Auto deploy │
└────────────────┘    └───────┬───────┘
                              │
                              ▼
                      ┌───────────────┐
                      │ MongoDB Atlas │
                      │ (Database)    │
                      │               │
                      │ • Cloud DB    │
                      │ • Auto backup │
                      │ • Monitoring  │
                      └───────────────┘

Environment Variables:

Frontend (Vercel):
  VITE_API_URL=https://backend.onrender.com/api

Backend (Render):
  MONGODB_URI=mongodb+srv://...
  JWT_SECRET=secret-key
  NODE_ENV=production
  PORT=5000
```

## Tech Stack Details

```
┌─────────────────────────────────────────────────────────┐
│                    Technology Stack                      │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  FRONTEND                                                │
│  ├─ React 18.2.0        → UI Library                   │
│  ├─ React Router 6      → Client-side routing          │
│  ├─ Axios 1.6.2         → HTTP client                  │
│  ├─ Vite 5.0.8          → Build tool & dev server      │
│  └─ CSS3                → Styling                       │
│                                                          │
│  BACKEND                                                 │
│  ├─ Node.js             → Runtime environment          │
│  ├─ Express 4.18.2      → Web framework                │
│  ├─ Mongoose 8.0.3      → MongoDB ODM                  │
│  ├─ bcryptjs 2.4.3      → Password hashing             │
│  ├─ jsonwebtoken 9.0.2  → JWT auth                     │
│  ├─ cors 2.8.5          → CORS handling                │
│  └─ dotenv 16.3.1       → Environment variables        │
│                                                          │
│  DATABASE                                                │
│  └─ MongoDB Atlas       → Cloud NoSQL database         │
│                                                          │
│  DEPLOYMENT                                              │
│  ├─ Vercel              → Frontend hosting             │
│  └─ Render              → Backend hosting              │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

This architecture provides:
✅ Scalability - Can handle thousands of users
✅ Security - Multiple layers of protection
✅ Performance - Fast loading and responses
✅ Maintainability - Clean, organized code
✅ Reliability - Cloud-hosted with backups
