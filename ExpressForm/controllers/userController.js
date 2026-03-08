const bcrypt = require("bcrypt");
const User = require("../models/User");
const validator = require("validator");

// signup api
const signup = async (req, res) => {

    try {
        const { name, username, bio, email, password } = req.body;
    
        const exists = await User.findOne({email});
        if(exists){
            return res.json({ success: false, message: "User already exists." });
        }

        const usernameAlreadyExists = await User.findOne({username});
        if(usernameAlreadyExists){
            return res.json({ success: false, message: "username already exists"});
        }
    
        if(!username || !password || !email || !bio){
            return res.json({success: false, message: "Missing Details!"})
        }
    
        if(!validator.isEmail(email)){
            return res.json({ success: false, message: "Please Enter a valid Email."})
        }
    
        if(!validator.isStrongPassword(password)){
            return res.json({ success: false, message: "Please Enter a strong password."}) // minLength:8, minUpperCase:1, minLowerCase:1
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
    
        res.json({ message: "User added successfully", data: { name: savedUser.name, username: savedUser.username, bio: savedUser.bio, email: savedUser.email }});
    } catch (error) {
        res.status(400).json({ success: false, message: "Error: " + error.message });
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

        res.json({ success: true, message: "Login successfully", data: { name: user.name, username: user.username, bio: user.bio, email: user.email } });

    } catch (error) {
        res.status(400).json({ success: false, message: "Error: " + error.message });
    }
}

module.exports = {
    signup,
    login,
}