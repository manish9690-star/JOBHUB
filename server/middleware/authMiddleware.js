import jwt from 'jsonwebtoken'
import Company from '../models/company.js'

export const protectCompany = async (req, res, next) => {
  // yahan se token header se read karega
  const token = req.headers.token;

  if (!token) {
    return res.json({ success: false, message: 'Not authorized, Login Again' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.company = await Company.findById(decoded.id).select("-password");  // ✅ lower-case company
    next();
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};