const mongoose = require("mongoose")
 
const connectionString = process.env.DATABASE

mongoose.connect(connectionString).then(res=>{
    console.log(" DB connected successfully");
    
}).catch(err=>{
    console.log(`mongodb failed to connect due to:${err}`);
    
})
