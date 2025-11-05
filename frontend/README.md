# Seminar Management Frontend

Modern React-based database administration interface built with Next.js and TypeScript.

## 🚀 Quick Start

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Start Development Server**

   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to http://localhost:3000

## 🏗️ Architecture

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **HTTP Client**: Axios
- **Icons**: Heroicons
- **Notifications**: React Hot Toast
- **Code Editor**: Monaco Editor (for SQL console)

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css                 # Global styles
│   ├── layout.tsx                  # Root layout
│   └── page.tsx                    # Main dashboard page
├── components/
│   ├── Sidebar.tsx                 # Navigation sidebar
│   ├── TableViewer.tsx             # Database table viewer
│   ├── SQLConsole.tsx              # SQL query console
│   ├── DDLOperations.tsx           # Schema operations
│   └── DMLOperations.tsx           # Data operations
└── services/
    └── api.ts                      # API service layer
```

## 🎯 Features

### 📊 Table Viewer

- Browse all database tables
- View table schema and metadata
- Paginated data display
- Column information with data types
- Primary key and foreign key indicators

### 💻 SQL Console

- Execute raw SQL queries
- Syntax highlighting with Monaco Editor
- Query history management
- Tabular result display
- Execution time and row count metrics

### 🔧 DDL Operations

- Create new tables
- Alter existing tables
- Drop tables with confirmation
- Create and manage indexes
- Example SQL templates

### ✏️ DML Operations

- Insert new records with form validation
- Update existing records
- Delete records with confirmation
- Dynamic form generation based on schema
- Data type-aware input fields

## 🎨 UI Components

### Navigation

- Responsive sidebar navigation
- Table list with quick selection
- Active state indicators

### Forms

- Dynamic form generation
- Schema-based validation
- Required field indicators
- Data type-specific inputs

### Data Display

- Responsive tables
- Pagination controls
- Loading states
- Error handling

## 🔌 API Integration

### Service Layer

The `api.ts` service provides typed interfaces for all backend operations:

```typescript
// Schema operations
getTables(): Promise<TableMetadata[]>
getTableColumns(tableName: string): Promise<ColumnMetadata[]>

// Data operations
getTableData(tableName: string, page?: number, size?: number)
insertRecord(tableName: string, data: Record<string, any>)
updateRecord(tableName: string, id: string, data: Record<string, any>)
deleteRecord(tableName: string, id: string)

// Query execution
executeQuery(request: QueryRequest): Promise<QueryResponse>
```

### Error Handling

- Axios interceptors for global error handling
- Toast notifications for user feedback
- Graceful degradation for network issues

## 🎨 Styling

### TailwindCSS Configuration

```javascript
// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eff6ff",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
        },
      },
    },
  },
};
```

### Custom Styles

- Responsive design for mobile and desktop
- Dark mode support (configurable)
- Consistent spacing and typography
- Accessible color contrasts

## 🧪 Development

### Running Tests

```bash
npm test
```

### Linting

```bash
npm run lint
```

### Type Checking

```bash
npx tsc --noEmit
```

## 📦 Building for Production

1. **Build the application**

   ```bash
   npm run build
   ```

2. **Start production server**

   ```bash
   npm start
   ```

3. **Static export (optional)**
   ```bash
   npm run build && npm run export
   ```

## ⚙️ Configuration

### Environment Variables

Create `.env.local` for local development:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

### Next.js Configuration

```javascript
// next.config.js
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://localhost:8080/api/:path*",
      },
    ];
  },
};
```

## 🔧 Customization

### Adding New Components

1. Create component in `src/components/`
2. Add TypeScript interfaces
3. Implement responsive design
4. Add to main dashboard

### Extending API Service

1. Add new methods to `api.ts`
2. Define TypeScript interfaces
3. Handle errors appropriately
4. Update components to use new endpoints

## 📱 Responsive Design

The application is fully responsive and works on:

- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🎯 Performance

### Optimization Features

- Next.js automatic code splitting
- Image optimization
- Static generation where possible
- Lazy loading of components

### Bundle Analysis

```bash
npm run build && npm run analyze
```

## 🆘 Troubleshooting

### Common Issues

1. **API Connection Failed**

   - Check if backend is running on port 8080
   - Verify CORS configuration
   - Check network connectivity

2. **Build Errors**

   - Clear `.next` folder: `rm -rf .next`
   - Reinstall dependencies: `rm -rf node_modules && npm install`
   - Check TypeScript errors: `npx tsc --noEmit`

3. **Styling Issues**
   - Rebuild TailwindCSS: `npm run build:css`
   - Check for conflicting CSS classes
   - Verify TailwindCSS configuration
