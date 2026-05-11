const jwt = require("jsonwebtoken");

async function authArtist(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "user Unauthorized",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "artist") {
      return res.status(401).json({
        message: "user Unauthorized",
      });
    }
    req.user = decoded;
    next();
    
  } catch (error) {
    console.log(error);
    return res.status(401).json({
      message: "user Unauthorized",
    });
  }
}

async function authUser(req, res, next) {
    const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({
      message: "user Unauthorized",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "artist" && decoded.role !== "user") {
      return res.status(401).json({
        message: "user Unauthorized",
      });
    }
    req.user = decoded;
    next();
  } catch (error) {
    console.log(error);
    return res.status(401).json({
      message: "user Unauthorized",
    });
  }
}

module.exports = { authArtist, authUser };
