document.getElementById('loginForm').addEventListener('submit',async(e)=>{
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const userObj={
        email,
        password
    }

    try{
        const response=await axios.post( "http://localhost:8080/user/login",
            userObj
        )
        
          alert("Logged successfully");
     
    }catch(error){
       
        if(error.response.status===404){
            alert("user not found");
        } 
        else if(error.response.status===401){
            alert("Password incorrect");
        }
        
        

    }
})