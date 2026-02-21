const jwt = require("jsonwebtoken")

const jwtMiddleware =(req ,res ,next)=>{
    console.log("inside jwt middileware");
    const token = req.headers['authorization'].split(" ")[1]
    console.log(token);
    if(token){
        try {
        const jwtResponse = jwt.verify(token,process.env.jwtSecretkey)
        console.log(jwtResponse);
        req.role = jwtResponse.role
        req.payload = jwtResponse.email
        req.userId = jwtResponse.userId
        next()
    } catch (error) {
        res.status(500).json("invalid token",error)
    }
    }else{
        res.status(404).json("Authorization failed... Token Missing!!!")
    }
    
    
}
module.exports = jwtMiddleware