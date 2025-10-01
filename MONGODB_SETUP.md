# MongoDB Setup Guide for Voter Monitoring System

## Database: MongoDB

Your backend already uses **MongoDB** with Mongoose ODM. Here's how to set it up:

### 1. Install MongoDB

**Option A: Local MongoDB**
```bash
# Windows (using Chocolatey)
choco install mongodb

# Or download from: https://www.mongodb.com/try/download/community
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/atlas
2. Create free account
3. Create cluster
4. Get connection string

### 2. Environment Variables

Create `backend/.env`:
```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/voter_monitoring
# OR for Atlas: MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/voter_monitoring

# JWT Secret
JWT_SECRET=your_super_secret_jwt_key_here

# Server Port
PORT=3000

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:8080
```

### 3. Database Models

Your system has these MongoDB collections:

- **Users**: Admin, Officers, Public users
- **Booths**: Polling stations with locations
- **Voters**: Registered voters with biometric data
- **FraudAlerts**: Security incidents
- **Reports**: User-submitted reports
- **VoteEvents**: Voting activity logs

### 4. Seed Database

```bash
# Install dependencies
cd backend && npm install

# Seed with demo data
npm run seed
```

This creates:
- 3 polling booths
- 5 users (2 admins, 3 officers, 1 public)
- 100 sample voters

### 5. Start Backend

```bash
cd backend && npm run dev
```

### 6. Frontend Configuration

Create `frontend/.env.development`:
```env
VUE_APP_API_URL=http://localhost:3000/api
```

### 7. Demo Login Credentials

After seeding:
- **Admin**: admin@election.gov.in / admin123
- **Officer**: officer1@election.gov.in / officer123  
- **Public**: john@example.com / public123

### 8. Database Schema

**User Model:**
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: "admin" | "officer" | "public",
  deviceId: String (for officers),
  boothId: ObjectId (for officers),
  isActive: Boolean,
  lastLogin: Date
}
```

**Booth Model:**
```javascript
{
  name: String,
  boothNumber: String,
  district: String,
  constituency: String,
  location: { coordinates: [lng, lat] },
  address: String,
  capacity: Number
}
```

**Voter Model:**
```javascript
{
  epic: String (unique),
  name: String,
  dateOfBirth: Date,
  address: String,
  boothId: ObjectId,
  biometricHash: String,
  status: "active" | "inactive"
}
```

### 9. MongoDB Commands

```bash
# Connect to MongoDB shell
mongosh

# Use database
use voter_monitoring

# View collections
show collections

# View users
db.users.find().pretty()

# View booths
db.booths.find().pretty()

# View voters
db.voters.find().limit(5).pretty()
```

### 10. Troubleshooting

**MongoDB not starting:**
```bash
# Windows
net start MongoDB

# Check if running
mongosh --eval "db.adminCommand('ismaster')"
```

**Connection errors:**
- Check MongoDB is running
- Verify MONGODB_URI in .env
- Check firewall settings
- For Atlas: verify IP whitelist

**Port conflicts:**
```bash
# Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

Your MongoDB setup is complete! The system will automatically create collections and indexes when you run the seed script.
