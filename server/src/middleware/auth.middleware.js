export default function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      error: "Authorization header missing"
    });
  }

  // Expected format: Bearer admin-secret-key
  const parts = authHeader.split(" ");

  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return res.status(403).json({
      error: "Invalid authorization format"
    });
  }

  const token = parts[1];

  // DEMO TOKEN CHECK (simple & safe for college project)
  if (token !== "admin-secret-key") {
    return res.status(403).json({
      error: "Invalid authorization token"
    });
  }

  // Auth success
  req.user = { role: "admin" };
  next();
}
