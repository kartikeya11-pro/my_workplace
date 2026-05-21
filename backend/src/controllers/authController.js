const { admin } = require('../config/firebase');
const User = require('../models/User');

// This endpoint is called right after Firebase login to ensure
// the user exists in our MySQL DB.
const syncUser = async (req, res) => {
  try {
    const { uid, email, name, role } = req.body;
    
    // Check if user already exists
    let user = await User.findOne({ where: { uid } });
    
    if (!user) {
      // Setup a sensible default role if not provided in the request
      let userRole = role || 'customer';
      
      // If first user, make them engineer
      const usersCount = await User.count();
      if (usersCount === 0) {
        userRole = 'engineer';
      }

      user = await User.create({
        uid,
        email,
        name: name || email.split('@')[0],
        role: userRole
      });
    }
    
    res.status(200).json({ success: true, user });
  } catch (error) {
    console.error('Error in syncUser:', error);
    res.status(500).json({ success: false, message: 'Server error during user sync' });
  }
};

const getMe = async (req, res) => {
  try {
    if (req.dbUser) {
      res.status(200).json({ success: true, user: req.dbUser });
    } else {
      res.status(404).json({ success: false, message: 'User not found' });
    }
  } catch (error) {
    console.error('Error in getMe:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const createCustomer = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (req.dbUser.role !== 'engineer') {
      return res.status(403).json({ success: false, message: 'Only engineers can create customers' });
    }

    // 1. Create user in Firebase Auth
    const userRecord = await admin.auth().createUser({
      email,
      password,
      displayName: name,
    });

    // 2. Create user in MySQL
    const user = await User.create({
      uid: userRecord.uid,
      email,
      name,
      role: 'customer'
    });

    res.status(201).json({ success: true, user });
  } catch (error) {
    console.error('Error creating customer:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const getCustomers = async (req, res) => {
  try {
    if (req.dbUser.role !== 'engineer') {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }
    const users = await User.findAll({ where: { role: 'customer' } });
    res.status(200).json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { syncUser, getMe, createCustomer, getCustomers };
