const jwt = require("jsonwebtoken");

const jwtMiddleware = (req, res, next) => {
  console.log("Inside JWT middleware");
  console.log(req.headers);

  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(401).json("Authorization failed: token missing");
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json("Authorization failed: token missing");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_PASSWORD);
    req.userId = decoded.userId;
    next();
  } catch (err) {
    return res.status(401).json("Authorization failed: invalid token");
  }
};

module.exports = jwtMiddleware;
