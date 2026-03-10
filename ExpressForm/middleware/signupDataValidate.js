const validator = require("validator");

const signupDataValidate = async (req, res, next) => {

    try { 
        const { name, username, bio, email, password } = req.body;
    
        if (!name || !username || !email || !password) {
            return res.status(400).json({ success: false, message: "Required fields missing" });
        }
    
        if(!validator.isEmail(email)){
            return res.json({ success: false, message: "Please Enter a valid Email."})
        }
    
        if(!validator.isStrongPassword(password)){
            return res.json({ success: false, message: "Please Enter a strong password."}) // minLength:8, minUpperCase:1, minLowerCase:1
        }
    
        next();
    } catch (error) {
        res.json({success: false, message: error.message});
        console.log(error.message)
    }
}

module.exports = signupDataValidate;