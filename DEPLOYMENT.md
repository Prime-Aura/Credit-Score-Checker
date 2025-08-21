# Deployment Guide

This guide provides step-by-step instructions for deploying the Credit Score Checker MVP to various platforms.

## 🚀 Vercel Deployment (Recommended)

### Prerequisites
- Vercel account
- GitHub repository
- MySQL database (PlanetScale, Railway, or similar)

### Steps

1. **Prepare Your Repository**
   ```bash
   git add .
   git commit -m "Initial MVP commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Select the repository

3. **Configure Environment Variables**
   In Vercel dashboard, add these environment variables:
   ```
   DB_HOST=your-database-host
   DB_PORT=3306
   DB_USER=your-database-user
   DB_PASSWORD=your-database-password
   DB_NAME=credit_score_checker
   JWT_SECRET=your-super-secret-jwt-key
   NODE_ENV=production
   ```

4. **Deploy**
   - Click "Deploy"
   - Vercel will automatically build and deploy your application

## 🗄 Database Setup

### Option 1: PlanetScale (Recommended)

1. **Create Account**
   - Sign up at [planetscale.com](https://planetscale.com)
   - Create a new database

2. **Get Connection Details**
   - Copy the connection string from PlanetScale dashboard
   - Update environment variables with the connection details

3. **Run Migrations**
   - The application will automatically create tables on first run

### Option 2: Railway

1. **Create Account**
   - Sign up at [railway.app](https://railway.app)
   - Create a new MySQL database

2. **Configure**
   - Copy connection details to environment variables
   - Deploy your application

### Option 3: Local MySQL

1. **Install MySQL**
   ```bash
   # Ubuntu/Debian
   sudo apt install mysql-server
   
   # macOS
   brew install mysql
   
   # Windows
   # Download from mysql.com
   ```

2. **Create Database**
   ```sql
   CREATE DATABASE credit_score_checker;
   CREATE USER 'credit_user'@'localhost' IDENTIFIED BY 'your_password';
   GRANT ALL PRIVILEGES ON credit_score_checker.* TO 'credit_user'@'localhost';
   FLUSH PRIVILEGES;
   ```

## 🔧 Environment Configuration

Create a `.env.local` file for local development:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=credit_user
DB_PASSWORD=your_password
DB_NAME=credit_score_checker

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-in-production

# App Configuration
NODE_ENV=development
```

## 🛡 Security Checklist

Before going live:

- [ ] Change JWT secret to a strong random string
- [ ] Set up HTTPS redirects
- [ ] Configure CORS for your domain
- [ ] Enable rate limiting
- [ ] Set up monitoring and logging
- [ ] Configure backup strategy
- [ ] Test all authentication flows
- [ ] Verify file upload security
- [ ] Check data encryption

## 📊 Monitoring

### Vercel Analytics
- Enable Vercel Analytics in your project dashboard
- Monitor performance and errors

### Database Monitoring
- Set up database monitoring with your provider
- Monitor connection pools and query performance

### Error Tracking
- Consider integrating Sentry for error tracking
- Set up alerts for critical errors

## 🔄 CI/CD Pipeline

### GitHub Actions (Optional)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## 🧪 Testing Deployment

1. **Health Check**
   ```bash
   curl https://your-domain.vercel.app/api/health
   ```

2. **Database Connection**
   - Try registering a new user
   - Upload a test file
   - Verify data is stored correctly

3. **Authentication**
   - Test login/logout flows
   - Verify JWT tokens work correctly

4. **File Upload**
   - Test with different file types
   - Verify file size limits

## 🚨 Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Check environment variables
   - Verify database is accessible
   - Check firewall settings

2. **Build Errors**
   - Check TypeScript errors: `npm run type-check`
   - Verify all dependencies are installed
   - Check Node.js version compatibility

3. **Authentication Issues**
   - Verify JWT secret is set
   - Check token expiration settings
   - Verify CORS configuration

4. **File Upload Issues**
   - Check file size limits
   - Verify file type restrictions
   - Check storage permissions

### Debug Commands

```bash
# Check TypeScript errors
npm run type-check

# Check linting errors
npm run lint

# Build locally
npm run build

# Test production build
npm run start
```

## 📈 Performance Optimization

1. **Database Optimization**
   - Add indexes to frequently queried columns
   - Optimize queries
   - Use connection pooling

2. **Frontend Optimization**
   - Enable Next.js optimizations
   - Use image optimization
   - Implement lazy loading

3. **Caching**
   - Implement Redis for session storage
   - Use CDN for static assets
   - Cache API responses

## 🔮 Production Considerations

1. **Scaling**
   - Monitor resource usage
   - Set up auto-scaling if needed
   - Optimize database queries

2. **Backup Strategy**
   - Set up automated database backups
   - Test restore procedures
   - Document disaster recovery plan

3. **Compliance**
   - Ensure GDPR compliance
   - Implement data retention policies
   - Set up audit logging

4. **Support**
   - Set up monitoring alerts
   - Create support documentation
   - Plan for maintenance windows

---

For additional support, refer to the main README.md file or create an issue in the repository.
