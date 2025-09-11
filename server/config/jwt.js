const jwt = require('jsonwebtoken');

const generatetoken = (user) => {
  try {
    // Make sure process.env.JWT_SECRET is defined
    if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET not set');
    return jwt.sign(
      { id: user._id }, // or your payload structure
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );
  } catch (error) {
    throw new Error('Error generating token');
  }
};

module.exports = generatetoken;