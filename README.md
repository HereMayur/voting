# Voter Monitoring System

A comprehensive full-stack application for secure voter verification and fraud detection using Vue 2 + Vuetify frontend, Node.js + Express backend, and MongoDB database.

## 🏗️ Project Structure

\`\`\`
voter-monitoring-system/
├── backend/          # Node.js + Express + MongoDB API
│   ├── models/       # Database schemas
│   ├── routes/       # API endpoints
│   ├── middleware/   # Authentication & validation
│   ├── services/     # Fraud detection algorithms
│   └── scripts/      # Database seeding
└── frontend/         # Vue 2 + Vuetify application
    ├── src/
    │   ├── components/
    │   ├── views/
    │   ├── store/    # Vuex state management
    │   └── router/   # Vue Router configuration
    └── public/
\`\`\`

## ✨ Features

- **🔐 JWT Authentication** with role-based access control
- **👤 Biometric Verification** simulation for voter identity
- **🚨 Real-time Fraud Detection** with automated alerts
- **📊 Live Dashboard** with turnout statistics and monitoring
- **🌐 Public Transparency Portal** for citizen reporting
- **📱 Responsive Design** with Material Design (Vuetify)
- **⚡ Real-time Updates** via WebSocket integration

## 👥 User Roles

- **🏛️ Election Admins**: System-wide monitoring, fraud alerts, report management
- **👮 Polling Officers**: Voter verification at assigned booths
- **👤 Public Users**: Submit reports and view transparency statistics

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (v4.4+)
- Git

### 1. Clone & Setup
\`\`\`bash
git clone <repository-url>
cd voter-monitoring-system
\`\`\`

### 2. Backend Setup
\`\`\`bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret

# Start MongoDB service
# Windows: net start MongoDB
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod

# Seed the database
npm run seed

# Start backend server
npm start
# Backend runs on http://localhost:5000
\`\`\`

### 3. Frontend Setup
\`\`\`bash
cd ../frontend

# Install dependencies
npm install

# Create environment file
echo "VUE_APP_API_URL=http://localhost:5000/api" > .env.local
echo "VUE_APP_SOCKET_URL=http://localhost:5000" >> .env.local

# Start frontend development server
npm run serve
# Frontend runs on http://localhost:8080
\`\`\`

## 🔑 Default Login Credentials

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@election.gov.in | admin123 |
| **Officer** | officer1@election.gov.in | officer123 |
| **Public** | john@example.com | public123 |

## 🌐 Application URLs

- **Main Application**: http://localhost:8080
- **Backend API**: http://localhost:5000/api
- **Public Portal**: http://localhost:8080/public

## 🔧 Environment Variables

### Backend (.env)
\`\`\`env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/voter_monitoring
JWT_SECRET=your-super-secret-jwt-key-here
FRONTEND_URL=http://localhost:8080
MAX_FILE_SIZE=5242880
\`\`\`

### Frontend (.env.local)
\`\`\`env
VUE_APP_API_URL=http://localhost:5000/api
VUE_APP_SOCKET_URL=http://localhost:5000
\`\`\`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user profile
- `POST /api/auth/logout` - User logout

### Voter Verification
- `GET /api/voters/search` - Search voters by EPIC/name
- `POST /api/voters/verify` - Verify voter with biometrics
- `GET /api/voters/:epic` - Get voter details

### Fraud Detection
- `GET /api/alerts` - Get fraud alerts (Admin only)
- `PUT /api/alerts/:id` - Update alert status
- `GET /api/alerts/stats/summary` - Alert statistics

### Public Reports
- `POST /api/reports` - Submit public report
- `GET /api/reports` - Get reports (filtered by role)
- `PUT /api/reports/:id` - Update report status (Admin only)

### Statistics
- `GET /api/stats/realtime` - Real-time statistics
- `GET /api/stats/turnout/hourly` - Hourly turnout data

## 🛡️ Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Secure token-based auth
- **Rate Limiting**: Prevent API abuse
- **Input Validation**: Express-validator middleware
- **CORS Protection**: Configured origins
- **File Upload Security**: Type and size validation
- **Role-based Access**: Granular permissions

## 🔍 Fraud Detection Algorithms

- **Duplicate Voting**: Cross-reference EPIC numbers
- **Unusual Turnout**: Statistical anomaly detection
- **Device Misuse**: Multi-officer device usage alerts
- **Biometric Anomalies**: Low match score verification
- **Time Anomalies**: Outside normal voting hours
- **Pattern Recognition**: ML-ready architecture

## 🌐 WebSocket Events

- `connection` - Client connects to server
- `join-room` - Join booth/admin specific rooms
- `fraud-alert` - Real-time fraud notifications
- `vote-verified` - Live verification updates
- `turnout-update` - Real-time statistics updates

## 🚀 Production Deployment

### Backend Deployment
1. Set strong `JWT_SECRET` in production environment
2. Use production MongoDB instance (MongoDB Atlas recommended)
3. Configure HTTPS with SSL certificates
4. Set proper `FRONTEND_URL` for CORS
5. Enable MongoDB authentication
6. Set up logging and monitoring

### Frontend Deployment
1. Build production bundle: `npm run build`
2. Deploy to static hosting (Vercel, Netlify, etc.)
3. Update `VUE_APP_API_URL` to production backend URL
4. Configure proper routing for SPA

## 🛠️ Development

### Backend Development
\`\`\`bash
cd backend
npm run dev  # Uses nodemon for auto-restart
\`\`\`

### Frontend Development
\`\`\`bash
cd frontend
npm run serve  # Hot reload development server
\`\`\`

### Database Management
\`\`\`bash
cd backend
npm run seed  # Seed fresh data
\`\`\`

## 🐛 Troubleshooting

**MongoDB Connection Issues:**
- Ensure MongoDB service is running
- Check connection string in `.env`
- Verify database permissions

**CORS Errors:**
- Verify `FRONTEND_URL` in backend `.env`
- Check frontend API URL configuration

**Port Conflicts:**
- Backend: Change `PORT` in `.env`
- Frontend: Use `npm run serve -- --port 3000`

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

**Built with ❤️ for secure and transparent elections**
"# Voting_Management_System" 
