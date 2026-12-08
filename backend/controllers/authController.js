const crypto = require('crypto');
const { DEMO_USER, DEMO_EMPLOYEE_PASSWORD } = require('../config');
const store = require('../db/store');

const login = (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  const normalizedEmail = String(email).trim().toLowerCase();

  // Check IT Admin demo account
  if (normalizedEmail === DEMO_USER.email && password === DEMO_USER.password) {
    const token = crypto.randomBytes(24).toString('hex');
    return res.json({
      token,
      user: {
        name: DEMO_USER.name,
        email: DEMO_USER.email,
        role: DEMO_USER.role,
        department: DEMO_USER.department,
        initials: DEMO_USER.initials,
        isAdmin: true,
      },
    });
  }

  // Check Employee user accounts (e.g. john.doe@progience.com / user123)
  const employee = store.employees.find((e) => e.email.toLowerCase() === normalizedEmail);
  if (employee && password === DEMO_EMPLOYEE_PASSWORD) {
    const token = crypto.randomBytes(24).toString('hex');
    const initials = employee.name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    return res.json({
      token,
      user: {
        employeeId: employee.id,
        name: employee.name,
        email: employee.email,
        role: employee.role,
        department: employee.department,
        location: employee.location,
        initials,
        isAdmin: false,
      },
    });
  }

  return res.status(401).json({
    message: 'Invalid credentials. Use the Admin or User demo login details shown on the page.',
  });
};

const getDemo = (req, res) => {
  res.json({
    admin: { email: DEMO_USER.email, password: DEMO_USER.password },
    user: { email: 'john.doe@progience.com', password: DEMO_EMPLOYEE_PASSWORD },
  });
};

module.exports = { login, getDemo };
