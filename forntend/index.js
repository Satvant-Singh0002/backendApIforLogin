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
        console.log('Error signing up:',error);

    }
})