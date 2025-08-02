exports.allowRoles = (...roles) => (req, res, next) => {
  if (roles.includes(req.user.role)) return next();
  res.status(403).json({ error: 'Forbidden' });
};
