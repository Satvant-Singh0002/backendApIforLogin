const db=require('../utils/db.connection');
const User = require('../model/signupModel');

const addData= async(req,res)=>{
    try{
        const {name,email,password}=req.body;
        const existingUser = await User.findOne({
            where:{email}
        }) ;
        
        if(existingUser){
             return res.status(409).json({
                message: "User already exists"
            });
        }


        const signup=User.create({
            name:name,
            email:email,
            password:password
        })
        res.status(200).json({
            message:"signupData add successfully"
        })


    }catch(error){
        console.log(error);
        res.status(500).send("error while adding signup data")
        
    }
}
module.exports={
    addData
}