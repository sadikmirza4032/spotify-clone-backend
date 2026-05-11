const userModel = require("../models/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


async function registerUser(req, res) {
  try {
    const { username, email, password, role = "user" } = req.body;

    const isUserAlreadyExists = await userModel.findOne({
      $or: [{ username }, { email }]
    });

    if (isUserAlreadyExists) {
      return res.status(409).json({
        message: "user already exists",
      });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      username,
      email,
      password: hash,
      role,
    });

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,{ expiresIn: "7d" }
    );

    res.cookie("token", token);

    res.status(201).json({
      message: "user register successfully",
      username: user.username,
      email: user.email,
      id: user._id,
      role: user.role,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Internal server error",
    });
  }
}



async function loginUser(req, res) {
 const {username,email,password} = req.body

const user = await userModel.findOne({
  $or:[
    {username},
    {email}
  ]
})

if(!user){
  res.status(401).json({message:'invalid user or email'})
}

const isPasswordIsValid = await bcrypt.compare(password, user.password)

  if(!isPasswordIsValid){
    return res.status(401).json({
        message:"invalid credentials"
    })
 }

 const token = jwt.sign({
  id:user._id,
  role:user.role
 },process.env.JWT_SECRET) 

 res.cookie('token', token)

res.status(200).json({
        message:"user login successfully",
        username:user.username,
        id:user._id,
        email:user.email,
        role:user.role

    })
}

async function logoutUser(req, res) {
  res.clearCookie('token')
  res.status(200).json({
    message:"user logOut"
  })
}

module.exports = { registerUser,loginUser,logoutUser };
