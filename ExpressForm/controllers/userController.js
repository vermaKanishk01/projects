const bcrypt = require("bcrypt");
const User = require("../models/User");
const validator = require("validator");
const jwt = require("jsonwebtoken");

// signup api
const signup = async (req, res) => {

    try {
        const { name, username, bio, email, password } = req.body;
    
        const existingUser = await User.findOne({
            $or: [{ email }, { username }]
        });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists"
            });
        }
    
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
    
        const newUser = new User({
            name,
            username,
            bio,
            email,
            password: hashedPassword,
        });
    
        const savedUser = await newUser.save();
    
        res.json({ message: "User added successfully", data: savedUser});
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }

}

const login = async (req, res) => {
    try {
        const { email, username, password } = req.body;

        const user = await User.findOne({
            $or: [
                {username: username},
                {email: email}
            ]
        });

        if(!user){
            return res.json({ success: false, message: "Invalid username or email." });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if(!isMatch){
            return res.json({ success: false, message: "Incorrect Password" });
        }

        const token = jwt.sign({id: user._id}, "secretkey", {expiresIn: '1h'});

        res.json({ success: true, message: "Login successfully", token });

    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
}

const userProfile = async (req, res) => {
    try {
        const userId = req.userId;

        const user = await User.findById(userId);

        if(user){
            return res.json(user);
        }
    } catch (error) {
        res.json({success: false, message: error.message})
    }
}

module.exports = {
    signup,
    login,
    userProfile
}