const jwt = require("jsonwebtoken");

const authUser = async (req, res, next) => {

    try {
        const token = req.headers.authorization?.split(" ")[1];

        if(!token){
            return res.json({success: false, message: "Not Authorized"});
        }

        const decode_token = jwt.verify(token, "secretkey");

        if(decode_token.id){
            req.userId = decode_token.id;
            next();
        }else{
            return res.json({success: false, message: "Not Authorized"});
        }
    } catch (error) {
        res.json({success: false, message: error.message});
    }
}

module.exports = authUser;