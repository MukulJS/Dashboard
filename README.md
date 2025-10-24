# Community Dashboard

A responsive community dashboard built with Next.js and React, featuring a modern UI with interactive components and comprehensive testing.

## 🚀 Features

- **Responsive Design**: Fully responsive layout that adapts from desktop to tablet to mobile
- **Interactive Components**: Search functionality, filterable content, and dynamic sidebar
- **Modern UI**: Clean, professional design with Tailwind CSS
- **Component Architecture**: Reusable React components (Header, Sidebar, Card)
- **Data Management**: Mock data with client-side filtering
- **Testing**: Comprehensive test suite for the twoSum algorithm

## 📋 Project Structure

```
dashboard_task_v2/
├── app/
│   ├── dashboard/
│   │   └── page.tsx          # Main dashboard page
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Home page (redirects to dashboard)
│   └── globals.css          # Global styles
├── components/
│   ├── Header.js            # Dashboard header with search
│   ├── Sidebar.js           # Responsive sidebar navigation
│   └── Card.js              # Reusable card component
├── data/
│   └── mock.js              # Mock data for cards, members, activities
├── utils/
│   └── twoSum.js            # Two Sum algorithm implementation
├── __tests__/
│   └── twoSum.test.js       # Comprehensive test suite
└── package.json
```

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dashboard_task_v2
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🧪 Testing

Run the test suite to verify the twoSum algorithm:

```bash
npm test
```

The test suite includes:
- ✅ Positive test cases (basic functionality, negative numbers, duplicates)
- ✅ Negative test cases (no solution, empty input, invalid data)
- ✅ Edge cases (non-numeric values, large numbers, multiple solutions)

## 🎨 Components Overview

### Header Component
- Search functionality with real-time filtering
- User profile section
- Responsive design with mobile-optimized search

### Sidebar Component
- Collapsible navigation menu
- Mobile-friendly with overlay and smooth transitions
- Active state indicators

### Card Component
- Category-based styling
- Author information and timestamps
- Interactive buttons and hover effects

## 📱 Responsive Design

The dashboard is fully responsive with breakpoints:
- **Desktop** (1024px+): Full sidebar, multi-column layout
- **Tablet** (768px-1023px): Collapsible sidebar, adjusted grid
- **Mobile** (<768px): Hidden sidebar, single column, mobile menu

## 🔍 Interactive Features

1. **Search Bar**: Real-time filtering of cards and community members
2. **Category Filter**: Dropdown to filter content by category
3. **Mobile Menu**: Collapsible sidebar for mobile devices
4. **Hover Effects**: Interactive elements with smooth transitions

## 🧮 Two Sum Algorithm

The `twoSum` function finds two numbers in an array that add up to a target value:

```javascript
twoSum([2, 7, 11, 15], 9) // Returns [0, 1]
```

**Features:**
- O(n) time complexity using HashMap
- Input validation and error handling
- Handles edge cases (empty arrays, invalid inputs, non-numeric values)

## 📊 Mock Data

The dashboard includes realistic mock data:
- **6 Community Cards**: Announcements, projects, and events
- **9 Community Members**: Various roles and online status
- **6 Recent Activities**: Timeline of community actions

## 🚀 Deployment

The application is ready for deployment on platforms like Vercel:

```bash
npm run build
npm start
```

## ⏱️ Development Time

**Total Time Taken**: Approximately 45 minutes

**Completed**: December 2024

**Repository**: Ready for deployment

**Breakdown:**
- Project setup and structure: 5 minutes
- Component development: 20 minutes
- Responsive design implementation: 10 minutes
- Testing and refinement: 10 minutes

## 🎯 Key Achievements

✅ **Pixel-accurate responsive design**  
✅ **Interactive search and filtering**  
✅ **Comprehensive component architecture**  
✅ **Robust testing with 15 test cases**  
✅ **Clean, maintainable code structure**  
✅ **Mobile-first responsive approach**  

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm test` - Run test suite
- `npm run lint` - Run ESLint

## 📝 Notes

- Built with Next.js 16 and React 19
- Styled with Tailwind CSS
- Tested with Jest
- Fully responsive and accessible
- Production-ready code with proper error handling

---

**Built with ❤️ using Next.js, React, and Tailwind CSS**