// Revenue data for bar chart
export const revenueData = [
  { day: '01', lastWeek: 450000, last6Days: 520000 },
  { day: '02', lastWeek: 380000, last6Days: 480000 },
  { day: '03', lastWeek: 520000, last6Days: 610000 },
  { day: '04', lastWeek: 480000, last6Days: 550000 },
  { day: '05', lastWeek: 610000, last6Days: 680000 },
  { day: '06', lastWeek: 550000, last6Days: 620000 },
  { day: '07', lastWeek: 680000, last6Days: 750000 },
  { day: '08', lastWeek: 620000, last6Days: 690000 },
  { day: '09', lastWeek: 750000, last6Days: 820000 },
  { day: '10', lastWeek: 690000, last6Days: 760000 },
  { day: '11', lastWeek: 820000, last6Days: 890000 },
  { day: '12', lastWeek: 760000, last6Days: 850000 }
];

// Order time data for donut chart
export const orderTimeData = [
  { period: 'Morning', orders: 1890, percentage: 28, color: 'bg-blue-200' },
  { period: 'Afternoon', orders: 1890, percentage: 40, color: 'bg-blue-600' },
  { period: 'Evening', orders: 2160, percentage: 32, color: 'bg-blue-400' }
];

// Rating data for circular progress charts
export const ratingData = [
  { category: 'Hygiene', percentage: 85, color: 'purple' },
  { category: 'Packaging', percentage: 92, color: 'teal' },
  { category: 'Food Taste', percentage: 85, color: 'orange' }
];

// Most ordered food items
export const mostOrderedFood = [
  { 
    id: 1, 
    name: 'Fresh Salad Bowl', 
    price: 'IDR 45.000',
    image: '🥗'
  },
  { 
    id: 2, 
    name: 'Chicken Noodles', 
    price: 'IDR 75.000',
    image: '🍜'
  },
  { 
    id: 3, 
    name: 'Smoothie Fruits', 
    price: 'IDR 45.000',
    image: '🥤'
  },
  { 
    id: 4, 
    name: 'Hot Chicken Wings', 
    price: 'IDR 45.000',
    image: '🍗'
  }
];

// Order data for line chart
export const orderData = [
  { day: '01', lastWeek: 120, last6Days: 135 },
  { day: '02', lastWeek: 95, last6Days: 110 },
  { day: '03', lastWeek: 140, last6Days: 155 },
  { day: '04', lastWeek: 125, last6Days: 140 },
  { day: '05', lastWeek: 160, last6Days: 175 },
  { day: '06', lastWeek: 145, last6Days: 160 }
];

export const communityMembers = [
  { id: 1, name: "Sarah Johnson", role: "Community Manager", status: "online" },
  { id: 2, name: "Mike Chen", role: "Lead Developer", status: "online" },
  { id: 3, name: "Emily Rodriguez", role: "UX Designer", status: "away" },
  { id: 4, name: "Alex Thompson", role: "Frontend Developer", status: "online" },
  { id: 5, name: "David Kim", role: "Backend Developer", status: "offline" },
  { id: 6, name: "Lisa Wang", role: "Full Stack Developer", status: "online" },
  { id: 7, name: "James Wilson", role: "DevOps Engineer", status: "away" },
  { id: 8, name: "Maria Garcia", role: "Product Manager", status: "online" },
  { id: 9, name: "Tom Brown", role: "QA Engineer", status: "offline" }
];

export const recentActivities = [
  { 
    id: 1, 
    description: "Sarah Johnson created a new project: AI-Powered Analytics Dashboard",
    timestamp: "2 hours ago",
    type: "project_created"
  },
  { 
    id: 2, 
    description: "Mike Chen joined the community",
    timestamp: "4 hours ago",
    type: "member_joined"
  },
  { 
    id: 3, 
    description: "Emily Rodriguez updated the design system guidelines",
    timestamp: "6 hours ago",
    type: "system_update"
  },
  { 
    id: 4, 
    description: "Alex Thompson commented on 'React Best Practices Workshop'",
    timestamp: "8 hours ago",
    type: "comment"
  },
  { 
    id: 5, 
    description: "David Kim completed the backend API integration",
    timestamp: "1 day ago",
    type: "task_completed"
  },
  { 
    id: 6, 
    description: "Lisa Wang shared a new resource in the community",
    timestamp: "1 day ago",
    type: "resource_shared"
  }
];
