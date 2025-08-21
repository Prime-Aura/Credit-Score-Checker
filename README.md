# Credit Score Checker - MVP

A secure, consumer-facing credit score checker platform that provides credit analysis and personalized recommendations. This MVP simulates the credit checking process with demo data while maintaining a production-ready architecture for future TransUnion API integration.

## 🚀 Features

### Core Functionality
- **User Authentication**: Secure signup/login with JWT tokens
- **Credit Report Upload**: Support for PDF, JPEG, PNG, and CSV files
- **Demo Credit Analysis**: Realistic credit score generation and analysis
- **Personalized Recommendations**: AI-powered suggestions to improve credit score
- **Consent Management**: GDPR-compliant consent tracking
- **Data Privacy**: End-to-end encryption and user data control

### Dashboard Features
- **Credit Score Display**: Visual score representation with risk categories
- **Key Metrics**: Accounts open, on-time payments, debt utilization
- **Recommendations Engine**: Priority-based improvement suggestions
- **Loan Overview**: Detailed breakdown of open accounts
- **Data Management**: User control over personal information

## 🛠 Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MySQL with Sequelize ORM
- **Authentication**: JWT with bcrypt password hashing
- **File Upload**: Multer for file handling
- **Security**: Helmet, CORS, rate limiting

## 📋 Prerequisites

- Node.js 18+ 
- MySQL 8.0+
- npm or yarn

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <repository-url>
cd Credit-Score-Checker
npm install
```

### 2. Database Setup

Create a MySQL database:
```sql
CREATE DATABASE credit_score_checker;
```

### 3. Environment Configuration

Create a `.env.local` file in the root directory:
```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=credit_score_checker

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-in-production

# App Configuration
NODE_ENV=development
```

### 4. Database Initialization

The database tables will be automatically created when you first run the application. The system includes a demo user seeder for testing.

### 5. Run the Application

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## 👤 Demo Credentials

For testing purposes, you can use these demo credentials:
- **Email**: demo@example.com
- **Password**: demo123

## 📱 Usage Guide

### 1. Registration/Login
- Visit the homepage and click "Get Started" or "Sign In"
- Complete the registration form with your details
- Or use the demo credentials to login

### 2. Upload Credit Report
- After login, you'll see the upload interface
- Select a credit report file (PDF, JPEG, PNG, or CSV)
- Check the consent checkbox
- Click "Upload and Analyze"

### 3. View Dashboard
- Your credit score and analysis will be displayed
- Review personalized recommendations
- Explore detailed metrics and loan information

### 4. Data Management
- Use the "Delete My Data" button to remove your information
- All data is encrypted and stored securely

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Credit Reports
- `POST /api/credit-report/upload` - Upload and analyze credit report
- `GET /api/dashboard` - Get user's dashboard data

### TransUnion Integration (Demo)
- `GET /api/transunion/credit-score` - Demo TransUnion API endpoint

## 🏗 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── dashboard/         # Dashboard page
│   ├── login/            # Login page
│   ├── register/         # Registration page
│   └── page.tsx          # Landing page
├── lib/                   # Utility libraries
│   ├── auth.ts           # Authentication utilities
│   ├── database.ts       # Database configuration
│   ├── demoData.ts       # Demo data generation
│   └── seedDemoUser.ts   # Demo user seeder
└── models/               # Sequelize models
    ├── User.ts           # User model
    ├── CreditReport.ts   # Credit report model
    ├── Recommendation.ts # Recommendations model
    └── index.ts          # Model exports
```

## 🔒 Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Secure token-based sessions
- **Input Validation**: Comprehensive form validation
- **File Type Validation**: Restricted file uploads
- **CORS Protection**: Cross-origin request security
- **Rate Limiting**: API request throttling
- **Data Encryption**: End-to-end data protection

## 🎯 MVP Scope

This MVP includes:
- ✅ User registration and authentication
- ✅ Credit report upload and parsing simulation
- ✅ Demo credit score generation
- ✅ Personalized recommendations
- ✅ Consent management and audit trail
- ✅ TransUnion API placeholder
- ✅ Mobile-responsive UI
- ✅ Security best practices

## 🚀 Production Deployment

### Vercel Deployment
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Database Setup
- Use PlanetScale or Railway for MySQL hosting
- Update environment variables with production credentials
- Enable SSL connections

### Security Checklist
- [ ] Change JWT secret to strong random string
- [ ] Set up HTTPS redirects
- [ ] Configure CORS for production domain
- [ ] Set up monitoring and logging
- [ ] Enable rate limiting
- [ ] Configure backup strategy

## 🔮 Future Enhancements

- **TransUnion API Integration**: Real credit score fetching
- **Advanced Analytics**: Credit score trends and predictions
- **Mobile App**: React Native application
- **Multi-language Support**: Internationalization
- **Advanced Security**: 2FA, biometric authentication
- **AI Recommendations**: Machine learning-powered suggestions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support or questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Note**: This is an MVP version with demo data. For production use, integrate with actual TransUnion API and implement additional security measures.
