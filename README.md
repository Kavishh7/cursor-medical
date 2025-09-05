# MediCare Pharmacy - Medical Retail SaaS

A complete, production-ready medical retail management system built with Next.js, TypeScript, and modern web technologies.

## Features

### 🏥 Core Functionality
- **Inventory Management**: Complete product catalog with barcode scanning, stock tracking, and low stock alerts
- **Point of Sale**: Modern POS interface with cart management, multiple payment methods, and receipt generation
- **Sales Analytics**: Comprehensive reporting with charts, export capabilities, and performance metrics
- **Accounting**: Income/expense tracking with financial summaries and reporting
- **User Management**: Role-based access control with multi-tenant support
- **Stock Alerts**: Real-time notifications for low stock and expiring products

### 🔐 Security & Authentication
- JWT-based authentication with refresh tokens
- Role-based access control (RBAC)
- Multi-tenant organization support
- Audit logging for all operations
- CSRF protection and security headers

### 🎨 Modern UI/UX
- Responsive design for all screen sizes
- Modern SaaS design with teal and blue accents
- Reusable component library
- Accessibility features (ARIA, keyboard navigation)
- Dark/light mode support

### 📊 Analytics & Reporting
- Real-time dashboard with KPI cards
- Interactive charts and graphs
- Export capabilities (PDF, Excel)
- Custom date range filtering
- Performance metrics and growth tracking

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Radix UI components
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT with refresh tokens
- **Charts**: Chart.js with React integration
- **Forms**: React Hook Form with Zod validation
- **State Management**: Zustand
- **Payments**: Stripe integration
- **Email**: Nodemailer for transactional emails

## Getting Started

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd medical-retail-saas
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Update the `.env` file with your database URL and other configuration.

4. **Set up the database**
   ```bash
   npm run db:generate
   npm run db:push
   npm run db:seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

### Demo Credentials

- **Super Admin**: admin@medicare.com / password123
- **Manager**: manager@medicare.com / password123  
- **Cashier**: cashier@medicare.com / password123

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── dashboard/         # Dashboard pages
│   ├── inventory/         # Inventory management
│   ├── sales/            # Point of sale
│   ├── reports/          # Analytics & reporting
│   └── settings/         # Configuration
├── components/           # Reusable UI components
│   ├── ui/              # Base UI components
│   ├── layout/          # Layout components
│   └── dashboard/       # Dashboard-specific components
├── lib/                 # Utility functions and configurations
├── prisma/              # Database schema and migrations
├── types/               # TypeScript type definitions
└── hooks/               # Custom React hooks
```

## Key Features Implementation

### Authentication System
- Secure JWT-based authentication
- Role-based access control
- Multi-tenant organization support
- Password reset functionality
- Session management

### Inventory Management
- Product catalog with search and filtering
- Barcode scanning support
- Stock level tracking
- Low stock and expiry alerts
- Batch management

### Point of Sale
- Modern cart interface
- Multiple payment methods
- Customer information capture
- Receipt generation
- Real-time stock updates

### Reporting & Analytics
- Interactive dashboard
- Revenue and sales analytics
- Product performance metrics
- Export capabilities
- Custom date ranges

### User Management
- Role-based permissions
- User invitation system
- Activity logging
- Branch management

## API Documentation

The application includes a comprehensive API with the following endpoints:

- `POST /api/auth/login` - User authentication
- `POST /api/auth/logout` - User logout
- `GET /api/products` - List products
- `POST /api/products` - Create product
- `GET /api/sales` - List sales
- `POST /api/sales` - Create sale
- `GET /api/reports` - Generate reports

## Database Schema

The application uses PostgreSQL with the following main entities:

- **Organizations**: Multi-tenant support
- **Users**: Authentication and authorization
- **Products**: Inventory management
- **Sales**: Transaction records
- **Accounting**: Financial tracking
- **Audit Logs**: Activity tracking

## Security Features

- JWT token authentication
- Role-based access control
- CSRF protection
- Input validation with Zod
- SQL injection prevention with Prisma
- XSS protection
- Secure headers with Helmet

## Deployment

### Environment Variables
```env
DATABASE_URL="postgresql://username:password@localhost:5432/medical_retail_saas"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-nextauth-secret"
JWT_SECRET="your-jwt-secret"
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
```

### Production Build
```bash
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team or create an issue in the repository.