# XAMPP MySQL Setup Guide

## Prerequisites

1. **Install XAMPP** (if not already installed)
   - Download from: https://www.apachefriends.org/download.html
   - Install with default settings

## Setup Steps

### 1. Start XAMPP MySQL Service

1. **Open XAMPP Control Panel**
   - Usually located at: `C:\xampp\xampp-control.exe`

2. **Start MySQL Service**
   - Click the "Start" button next to MySQL
   - Wait for the status to show "Running" (green)

3. **Verify MySQL is Running**
   - The MySQL service should show port 3306
   - Status should be "Running"

### 2. Configure MySQL (Optional)

1. **Access phpMyAdmin** (if needed)
   - Open browser and go to: http://localhost/phpmyadmin
   - Default credentials: username `root`, password (empty)

2. **Create Database** (optional - script will do this automatically)
   - Click "New" in phpMyAdmin
   - Enter database name: `credit_score_checker`
   - Click "Create"

### 3. Initialize Database

Run the MySQL initialization script:

```bash
npm run init-mysql
```

This will:
- ✅ Connect to MySQL server
- ✅ Create the `credit_score_checker` database
- ✅ Create all required tables
- ✅ Insert demo user and sample data

### 4. Start the Application

```bash
npm run dev
```

## Database Configuration

The application is configured to connect to:
- **Host**: localhost
- **Port**: 3306
- **Username**: root
- **Password**: (empty)
- **Database**: credit_score_checker

## Demo Credentials

After initialization, you can log in with:
- **Email**: demo@example.com
- **Password**: demo123

## Troubleshooting

### MySQL Won't Start
1. Check if port 3306 is already in use
2. Try stopping and restarting the MySQL service
3. Check XAMPP error logs

### Connection Issues
1. Ensure MySQL service is running in XAMPP
2. Verify the `.env` file has correct settings
3. Check if firewall is blocking the connection

### Database Already Exists
- The script will automatically handle existing databases
- Use `force: true` in the sync options to recreate tables

## Files Created

- `database.sqlite` - SQLite database (can be deleted)
- `src/scripts/init-mysql-db.ts` - MySQL initialization script
- `.env` - Environment configuration

## Next Steps

1. ✅ Start XAMPP MySQL service
2. ✅ Run `npm run init-mysql`
3. ✅ Start application with `npm run dev`
4. ✅ Test login with demo credentials
5. ✅ Access dashboard and upload features
