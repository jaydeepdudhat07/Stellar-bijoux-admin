# 💎 Jewelry Showcase - Admin Panel

Admin panel for managing jewelry products, categories, subcategories, stones, and settings.

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- Backend API running on port 5000
- Cloudinary account

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## 📱 Features

### Authentication
- Secure login with JWT tokens
- Protected routes

### Dashboard
- Overview of all categories, subcategories, stones, and products
- Quick stats at a glance

### Category Management
- Add, edit, and delete categories
- Auto-generated slugs

### Subcategory Management
- Add, edit, and delete subcategories
- Link to parent categories
- Filter by category

### Stone Management
- Add, edit, and delete stones (e.g., Diamonds)
- Dynamic stone types

### Product Management
- Complete CRUD operations for products
- Multi-image upload to Cloudinary
- Fields: Title, Category, Subcategory, Colors, Carat, Stones, Price, Description
- Mark products as featured
- Support for multiple colors per product

### Settings
- Manage WhatsApp contact number
- Configure store settings

## 🎨 Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Material-UI** - UI components
- **React Hook Form** - Form management
- **Axios** - API requests
- **React Hot Toast** - Notifications
- **Cloudinary** - Image hosting

## 📄 Pages

| Route | Description |
|-------|-------------|
| `/` | Redirects to login |
| `/login` | Admin authentication |
| `/dashboard` | Dashboard with stats |
| `/categories` | Manage categories |
| `/subcategories` | Manage subcategories |
| `/stones` | Manage stone types |
| `/products` | List all products |
| `/products/add` | Add new product |
| `/products/edit/[id]` | Edit product |
| `/settings` | Store settings |

## 🔐 Default Login

You need to create an admin account first using the backend API:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@jewelry.com",
    "password": "admin123"
  }'
```

Then login with:
- Username: `admin`
- Password: `admin123`

## 🌐 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import in Vercel
3. Add environment variables
4. Deploy

### Other Platforms

Build for production:
```bash
npm run build
npm start
```

## 📝 License
MIT
