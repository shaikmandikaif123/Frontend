# Setup Guide - Leave Management System Frontend

Complete step-by-step guide to set up and run the Leave Management System frontend.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v14.0 or higher
  - Download from https://nodejs.org/
  
- **npm**: v6.0 or higher (comes with Node.js)
  - Check version: `npm --version`

- **Angular CLI**: v14.0 or higher
  - Install globally: `npm install -g @angular/cli@14`
  - Check version: `ng version`

- **Git**: For version control
  - Download from https://git-scm.com/

## 🚀 Quick Start

### Step 1: Clone the Repository

```bash
cd LeaveManagement
cd src/app
```

### Step 2: Install Dependencies

Navigate to the project root and install all required packages:

```bash
npm install
```

This command will:
- Install Angular and all dependencies
- Install Tailwind CSS
- Install development tools
- Install testing frameworks

### Step 3: Configure API Endpoint

Edit `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'  // Change this to your backend URL
};
```

### Step 4: Start Development Server

```bash
npm start
```

or

```bash
ng serve
```

The application will be available at: **http://localhost:4200**

### Step 5: Open in Browser

- Navigate to http://localhost:4200
- You should see the Leave Management home page
- Try the demo login with:
  - Email: `manager@example.com`
  - Password: `password123`

## 📦 Installation Details

### Install Node.js

1. Visit https://nodejs.org/
2. Download LTS (Long Term Support) version
3. Run the installer
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Install Angular CLI

```bash
npm install -g @angular/cli@14
```

Verify installation:
```bash
ng version
```

### Install Project Dependencies

```bash
npm install
```

### Install Tailwind CSS (if not configured)

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Update `tailwind.config.js`:
```javascript
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

## 🔧 Available Commands

### Development

```bash
# Start development server with live reload
npm start

# Build for development
npm run build

# Serve specific port
ng serve --port 3000
```

### Production

```bash
# Build for production
npm run build -- --configuration production

# Build and serve production build locally
ng serve --configuration production
```

### Testing

```bash
# Run unit tests
npm test

# Run tests with coverage report
npm run test:coverage

# Run tests in headless mode (CI)
ng test --watch=false
```

### Code Quality

```bash
# Format code
npm run format

# Run linter (if configured)
npm run lint
```

## 📁 Project Structure

```
LeaveManagement/
├── src/
│   ├── app/
│   │   ├── core/              # Core module (guards, services, models)
│   │   ├── shared/            # Shared components (navbar)
│   │   ├── pages/             # Page components
│   │   ├── app.module.ts      # Main app module
│   │   ├── app-routing.module.ts
│   │   └── app.component.ts
│   ├── environments/          # Environment configs
│   ├── styles.css             # Global styles (Tailwind)
│   ├── index.html             # HTML entry point
│   └── main.ts                # TypeScript entry point
├── angular.json               # Angular CLI config
├── tsconfig.json              # TypeScript config
├── tailwind.config.js         # Tailwind config
├── package.json               # Dependencies
└── README.md                  # Documentation
```

## 🌐 API Integration

The frontend expects a backend API with these endpoints:

### Authentication Endpoints
```
POST   /api/auth/login         - User login
POST   /api/auth/signup        - User signup
```

### Leave Endpoints
```
GET    /api/leaves/employee/:employeeId   - Get employee leaves
GET    /api/leaves/balance/:employeeId    - Get leave balance
POST   /api/leaves/apply                  - Apply for leave
GET    /api/leaves/pending                - Get pending leaves
POST   /api/leaves/approve                - Approve leave
POST   /api/leaves/reject                 - Reject leave
POST   /api/leaves/cancel/:leaveId        - Cancel leave
```

### Holiday Endpoints
```
GET    /api/holidays                      - Get all holidays
GET    /api/holidays?year=2024            - Get holidays by year
GET    /api/holidays?month=3&year=2024    - Get holidays by month
```

## 🔒 Backend Setup

You'll need a Spring Boot backend API. Ensure:

1. Backend is running on `http://localhost:8080`
2. CORS is enabled for `http://localhost:4200`
3. All required endpoints are implemented
4. JWT token authentication is configured

## 🧪 Testing

### Run Unit Tests

```bash
npm test
```

### Run Tests with Coverage

```bash
npm run test:coverage
```

Coverage report will be generated in `coverage/` folder.

### Run Tests in CI Mode (No Watch)

```bash
ng test --watch=false --code-coverage
```

## 🛠️ Troubleshooting

### Port Already in Use

If port 4200 is already in use:

```bash
ng serve --port 4201
```

### Dependencies Installation Issues

Clear npm cache and reinstall:

```bash
npm cache clean --force
rm -rf node_modules
rm package-lock.json
npm install
```

### Tailwind CSS Not Working

Rebuild Tailwind CSS:

```bash
npm run build
```

### TypeScript Errors

Check TypeScript configuration:

```bash
npx tsc --version
```

Update tsconfig.json if needed.

### CORS Errors

Ensure backend allows requests from frontend:
- Check backend CORS configuration
- Verify API URL in `environment.ts`
- Check browser console for errors

### Port 4200 Not Opening

Try:
```bash
ng serve --open
```

Or manually open http://localhost:4200

## 🚀 Build for Production

### Step 1: Build

```bash
npm run build -- --configuration production
```

Output will be in `dist/leave-management-frontend/`

### Step 2: Deploy

Options:
- **Firebase Hosting**: `firebase deploy`
- **Netlify**: Drag & drop dist folder or use CLI
- **GitHub Pages**: Configure for gh-pages deployment
- **Any Web Server**: Copy `dist/` contents to web server

### Step 3: Production Configuration

Update `src/environments/environment.prod.ts`:

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://api.leavemanagement.com/api'  // Production API
};
```

## 📊 Development Workflow

### Generate New Components

```bash
ng generate component pages/my-page
ng g c pages/my-page  # Short form
```

### Generate Services

```bash
ng generate service core/services/my-service
ng g s core/services/my-service  # Short form
```

### Generate Guards

```bash
ng generate guard core/guards/my-guard
ng g gd core/guards/my-guard  # Short form
```

### Generate Models

```bash
ng generate interface core/models/my-model
ng g i core/models/my-model  # Short form
```

## 📝 Environment Variables

Create a `.env` file (optional):

```
NG_APP_API_URL=http://localhost:8080/api
```

Access in code:
```typescript
const apiUrl = process.env.NG_APP_API_URL;
```

## 🔐 Security Notes

1. Never commit `.env` files with sensitive data
2. Use HTTPS in production
3. Keep Angular and dependencies updated
4. Review security updates regularly
5. Use strong JWT tokens
6. Validate all inputs
7. Use HTTPS for API calls

## 📚 Resources

- [Angular Documentation](https://angular.io/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [RxJS Documentation](https://rxjs.dev/docs)
- [Angular Testing Guide](https://angular.io/guide/testing)

## 💡 Tips

- Use Angular DevTools browser extension
- Enable strict mode in TypeScript
- Use Prettier for code formatting
- Keep commits small and focused
- Write tests alongside code
- Use component decorators properly
- Leverage dependency injection
- Use trackBy in *ngFor loops
- Unsubscribe from observables

## 🤝 Contributing

1. Create a new branch for each feature
2. Follow the code structure
3. Write unit tests
4. Test before committing
5. Use meaningful commit messages

## 📞 Support

For issues or questions:
- Check the main README.md
- Look at existing code examples
- Review browser console for errors
- Check backend logs for API issues

---

**Happy Coding! 🎉**
