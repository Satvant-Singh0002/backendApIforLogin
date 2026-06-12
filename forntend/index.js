document.getElementById('signupForm').addEventListener('submit',async (e)=>{
    e.preventDefault();
    const userData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        password: document.getElementById('password').value
    };
    try{
        const response = await axios.post('http://localhost:8080/user/signup',
            userData
        );
        console.log(response.data);

    }catch(error){
         if (error.response.status === 409) {
        alert("User already exists");
    } else {
        alert("Something went wrong");
    }
        console.log('Error signing up:',error);

    }
})