# ASMR Media - Client Portal

A full-stack client portal application built as a technical task for ASMR Media. This project demonstrates a complete client management system with authentication, dashboard functionality, and admin capabilities.

## 📋 Project Overview

This is a client portal prototype that allows:

- **Client Authentication**: Secure login system using JWT tokens
- **Client Dashboard**: View personal information, project status, and download reports
- **Admin Panel**: Update client project statuses (bonus feature)
- **PDF Reports**: Generate and download professional PDF reports

## 🛠 Technology Stack

### Backend

- **FastAPI** - Modern Python web framework
- **JWT Authentication** - Secure token-based authentication
- **ReportLab** - Professional PDF generation
- **Pydantic** - Data validation and settings management
- **JSON Database** - Simple file-based data storage

### Frontend

- **React.js** - Modern frontend framework
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls
- **React Query** - Server state management
- **React Router** - Client-side routing

## 📁 Project Structure

```
asmr-media-task/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py              # FastAPI app entry point
│   │   ├── config.py            # Configuration settings
│   │   ├── dependencies.py      # Authentication dependencies
│   │   ├── database/
│   │   │   └── json_db.py       # Database operations
│   │   ├── routers/
│   │   │   ├── auth.py          # Authentication routes
│   │   │   ├── client.py        # Client routes
│   │   │   └── admin.py         # Admin routes
│   │   ├── schemas/
│   │   │   ├── auth.py          # Auth data models
│   │   │   └── client.py        # Client data models
│   │   ├── services/
│   │   │   ├── auth_service.py  # Authentication logic
│   │   │   ├── client_service.py # Client business logic
│   │   │   └── file_service.py  # PDF generation
│   │   └── utils/
│   │       └── security.py      # Security utilities
│   ├── data/                    # Auto-generated data directory
│   ├── requirements.txt
│   ├── .env                     # Environment variables
│   └── README.md
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── README.md
└── README.md                    # This file
```

## 🚀 Getting Started

### Prerequisites

- **Python 3.8+**
- **Node.js 16+**
- **npm or yarn**

### Backend Setup

1. **Navigate to backend directory**

   ```bash
   cd backend
   ```

2. **Create virtual environment (recommended)**

   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**

   ```bash
   pip install -r requirements.txt
   ```

4. **Start the server**

   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

   > **Important**: Make sure the backend runs on port 8000 as the frontend is configured to connect to this port.

### Frontend Setup

1. **Navigate to frontend directory**

   ```bash
   cd frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the React development server**

   ```bash
   npm start
   ```

   The frontend will automatically start on port 3000.

## 🔐 Default Login Credentials

The application comes with pre-configured test accounts:

### Client Accounts

| Username  | Password   | Name       | Role   |
| --------- | ---------- | ---------- | ------ |
| `client1` | `password` | John Doe   | client |
| `client2` | `password` | Jane Smith | client |

### Admin Account

| Username | Password   | Name       | Role  |
| -------- | ---------- | ---------- | ----- |
| `admin`  | `password` | Admin User | admin |

## 📱 Features

### Client Portal

- **Secure Login**: JWT-based authentication
- **Personal Dashboard**: View name and project status
- **PDF Reports**: Download personalized PDF reports
- **Clean UI**: Minimal black/white design as requested

### Admin Panel (Bonus Feature)

- **Client Management**: View all clients
- **Status Updates**: Update project statuses for any client
- **Available Statuses**: Draft, In Review, Approved, Rejected

### API Features

- **RESTful API**: Well-structured endpoint design
- **Input Validation**: Comprehensive request validation
- **Error Handling**: Proper HTTP status codes and error messages
- **Documentation**: Auto-generated API docs at `/docs`

## 🌐 API Endpoints

### Authentication

- `POST /auth/login` - User authentication

### Client Routes

- `GET /client/info` - Get current client information
- `GET /client/download-report` - Download PDF report

### Admin Routes (Bonus)

- `GET /admin/clients` - Get all clients
- `PUT /admin/update-status` - Update client project status

### Utility Routes

- `GET /` - Health check
- `GET /health` - Detailed health status

## 🗃 Database

The application uses a JSON file-based database for simplicity. The database file (`data/db.json`) is automatically created on first run with sample data.

### Sample Data Structure

```json
{
  "users": [
    {
      "id": 1,
      "username": "client1",
      "password_hash": "hashed_password",
      "name": "John Doe",
      "role": "client"
    }
  ],
  "clients": [
    {
      "id": 1,
      "name": "John Doe",
      "project_status": "In Review",
      "user_id": 1
    }
  ]
}
```

## 🧪 Testing

### Manual Testing

1. Start both backend and frontend servers
2. Navigate to http://localhost:3000
3. Login with any of the provided credentials
4. Test client dashboard functionality
5. Test admin panel (with admin credentials)

## 🔍 Development Notes

### Architecture Decisions

- **Modular Structure**: Clean separation of concerns
- **Service Layer**: Business logic isolated from routes
- **Dependency Injection**: Clean authentication flow
- **Type Safety**: Comprehensive Pydantic models

### Security Features

- JWT token authentication
- Password hashing (SHA256)
- CORS protection
- Input validation
- Role-based access control

---

**Built with ❤️ for ASMR Media Technical Assessment**
