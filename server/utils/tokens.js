const jwt = require("jsonwebtoken");
const config = require("../configs/config");

const generateToken = ( user ) => {
  return jwt.sign({ _id: user._id }, 
    config.JWT_SECRET, {
    expiresIn: "7d",
  })
}

module.exports = generateToken;
