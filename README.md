# Crossmint AI - Global Payment & Tax Compliance Platform

Get paid globally. Stay compliant automatically. A full-stack SaaS platform for freelancers in Southeast Asia.

## 🚀 Features

- **Payment Tracking**: Manual entry + CSV import for multiple currencies
- **AI Tax Estimator**: Smart calculations for Singapore, Malaysia, Philippines & more
- **Compliance Alerts**: Real-time notifications about tax deadlines and requirements
- **Income Dashboard**: Beautiful analytics and financial insights
- **Modern UI**: Gradient theme with dark mode support

## 🏗️ Architecture

```
├── /frontend (React + Vite + TailwindCSS)
│    ├── /src
│    │    ├── /components (Reusable UI components)
│    │    ├── /pages (Landing, Auth, Dashboard)
│    │    ├── /services (Supabase client)
│    │    ├── /hooks (Custom React hooks)
│    │    └── /styles (TailwindCSS)
│
├── /backend (Node.js + Express + Supabase)
│    ├── /config (Supabase client)
│    ├── /controllers (Business logic)
│    ├── /routes (API endpoints)
│    ├── /services (Database & tax calculations)
│    └── /middlewares (Auth & error handling)
```

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI framework
- **Vite** - Lightning fast build tool
- **TailwindCSS** - Utility-first styling
- **Lucide React** - Beautiful icons
- **React Router** - Client-side routing
- **Supabase** - Authentication & database

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Supabase** - Database & auth
- **JWT** - Token-based authentication

## 📦 Installation

### Prerequisites
- Node.js 18+
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd crossmint-ai
   ```

2. **Install dependencies**
   ```bash
   # Frontend
   cd frontend
   npm install
   
   # Backend
   cd ../backend
   npm install
   ```

3. **Environment setup**
   ```bash
   # Copy .env file and update with your Supabase credentials
   cp .env.example .env
   ```

4. **Start development servers**
   ```bash
   # Backend (Terminal 1)
   cd backend
   npm run dev
   
   # Frontend (Terminal 2)
   cd frontend
   npm run dev
   ```

## 🌐 Access

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

## 📊 Database Schema

### Users Table
- id (uuid, primary key)
- email (text, unique)
- created_at (timestamp)
- updated_at (timestamp)

### Income Table
- id (uuid, primary key)
- user_id (uuid, foreign key)
- amount (decimal)
- currency (text)
- source (text)
- date (date)
- description (text)
- created_at (timestamp)

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Income
- `GET /api/income` - Get all user income
- `POST /api/income` - Add new income
- `PUT /api/income/:id` - Update income
- `DELETE /api/income/:id` - Delete income
- `GET /api/income/stats` - Get income statistics

### Tax
- `GET /api/tax/estimate` - Get tax estimation
- `GET /api/tax/summary` - Get tax summary

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `GET /api/users/settings` - Get user settings

## 🎨 UI Components

### Reusable Components
- `Button` - Multiple variants (primary, secondary, outline, ghost)
- `Card` - Consistent card layout
- `Input` - Form inputs with validation
- `Navbar` - Navigation with auth state
- `Sidebar` - Dashboard navigation

### Dashboard Components
- `StatsCards` - Key metrics display
- `IncomeTable` - Sortable income records
- `AddIncomeForm` - Income entry form
- `TaxSummary` - Tax calculation display
- `AlertsPanel` - Notification system

### Landing Page Components
- `Hero` - Main landing section
- `Features` - Feature showcase
- `Pricing` - Pricing plans
- `CTA` - Call-to-action
- `Footer` - Site footer

## 🧪 Testing

```bash
# Run frontend tests
cd frontend
npm test

# Run backend tests
cd backend
npm test
```

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy dist/ folder
```

### Backend (Heroku/Railway)
```bash
cd backend
npm start
# Deploy with Node.js runtime
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue on GitHub
- Email: support@crossmint-ai.com

---

**Built with ❤️ for freelancers in Southeast Asia**
