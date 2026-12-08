module.exports = {
  PORT: process.env.PORT || 5001,
  DEMO_USER: {
    email: 'admin@progience.com',
    password: 'progience123',
    name: 'Teja Geddada',
    role: 'IT Administrator',
    department: 'IT Support',
    initials: 'TG',
    isAdmin: true,
  },
  DEMO_EMPLOYEE_PASSWORD: 'user123',
  CATEGORIES: ['Laptop', 'Desktop', 'Monitor', 'Printer', 'Server', 'Network', 'Mobile', 'Peripheral'],
  DEPARTMENTS: ['Engineering', 'Design', 'Product', 'Operations', 'Finance', 'HR', 'IT Support', 'Sales'],
};
