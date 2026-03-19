# Frontend Application

The Quovoy Lead Manager frontend is a high-performance Next.js application with Tailwind CSS.

##  Technologies
- **Next.js 16**: React framework with App Router.
- **React 19**: UI library.
- **Tailwind CSS 4**: Utility-first CSS framework.
- **Jest & React Testing Library**: Component testing.

##  Structure
- `app/`: Next.js pages and layouts.
- `components/`: UI components (e.g., LeadForm, LeadList).
- `hooks/`: Custom hooks (e.g., `useLeads`).
- `__tests__/`: Unit tests for components.
- `__mocks__/`: Testing mocks for static assets.

##  Getting Started

### Installation
```bash
npm install
```

### Environment Variables
Create a `.env.local` file:
```env
NEXT_PUBLIC_API_URL=<url>
```

### Running
```bash
# Development mode
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

##  Testing
```bash
npm test
```
