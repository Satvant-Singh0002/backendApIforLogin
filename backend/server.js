const express = require('express');
const app = express();
app.use(express.json());
const cors = require('cors');
app.use(cors());
app.post('/user/signup',(req,res)=>{
    const {name,email,password}=req.body;
    console.log(name,email,password);
    res.status(201).json({
        message:"user registered successfully"
    });
});

    const port = 8080;
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);

})


