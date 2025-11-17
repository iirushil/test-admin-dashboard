# React Admin Dashboard

A full-featured, production-ready React Admin Dashboard with role-based access control, internationalization, and dark mode support.

## Features

- ✅ **Authentication & Authorization**
  - Login with role-based access (Admin/User)
  - Protected routes with role guards
  - Persistent authentication state

- ✅ **Users Management (Admin Only)**
  - Full CRUD operations
  - Search, filter by role, pagination
  - User details page

- ✅ **Products Management**
  - Full CRUD for Admin
  - Read-only access for Users
  - Search, filter by category/price, pagination

- ✅ **Internationalization (i18n)**
  - English and Spanish support
  - Language switcher in header
  - All UI text translated

- ✅ **Dark Mode**
  - Light/Dark theme toggle
  - Persistent theme preference
  - Full UI theme support

- ✅ **Responsive Design**
  - Mobile-first approach
  - Collapsible sidebar
  - Responsive tables and forms

- ✅ **Modern UI Components**
  - Reusable atomic components
  - Loading states
  - Error handling
  - Toast notifications

## Tech Stack

- **React 18+** - UI library
- **Redux Toolkit + RTK Query** - State management & API calls
- **React Router v6** - Routing
- **Tailwind CSS** - Styling
- **i18next** - Internationalization
- **Vite** - Build tool

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

## Login Credentials

### Admin
- **Email:** admin@company.com
- **Password:** admin123

### User
- **Email:** user@company.com
- **Password:** user123

## Project Structure

```
src/
  api/              # RTK Query API endpoints
  app/              # Redux store configuration
  components/       # Reusable components
    common/         # Button, Input, Modal, etc.
    layout/         # Header, Sidebar, Footer
    ui/             # Table, Card
  features/         # Feature modules
    auth/           # Authentication slice
    users/          # Users CRUD
    products/       # Products CRUD
  hooks/            # Custom hooks
  i18n/             # Internationalization files
  pages/            # Page components
  routes/           # Route protection components
  utils/            # Utility functions
```

## Routes

- `/login` - Login page
- `/dashboard` - Dashboard (protected)
- `/users` - Users list (admin only)
- `/users/create` - Create user (admin only)
- `/users/:id` - User details (admin only)
- `/users/:id/edit` - Edit user (admin only)
- `/products` - Products list
- `/products/create` - Create product (admin only)
- `/products/:id` - Product details
- `/products/:id/edit` - Edit product (admin only)
- `/settings` - Settings page
- `/403` - Forbidden page
- `/404` - Not found page

## Features in Detail

### Authentication
- Mock authentication with localStorage persistence
- Role-based route protection
- Automatic redirect on unauthorized access

### Users Management
- List with search and role filter
- Create/Edit forms with validation
- Delete with confirmation modal
- Optimistic updates

### Products Management
- List with search, category, and price filters
- Create/Edit forms with validation
- Delete with confirmation modal
- Admin has full access, Users can only view

### Internationalization
- Switch between English and Spanish
- All UI text externalized
- Language preference saved in localStorage

### Dark Mode
- Toggle between light and dark themes
- Theme preference saved in localStorage
- Full UI support for both themes

## Development Notes

- Mock API endpoints simulate server delays
- Data is stored in memory (resets on page refresh)
- All forms include client-side validation
- Error handling with user-friendly messages
- Loading states for all async operations

## License

MIT

