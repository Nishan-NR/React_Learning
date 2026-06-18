import React, { useState} from "react";
function Form(){

    const [formData, setformData] = useState(
        {email:"",password:""}
    )

    const handleEmailChange = (e) => {
        setformData({...formData, email:e.target.value})
    }
     const handlePasswordChange = (e) => {
        setformData({...formData, password:e.target.value})
    }

    const handleSubmit = (e) =>{
        e.preventDefault();
        setformData({email:"", password:""})
    };

    
    return(
        <>
            <h2>Form</h2>
            <form onSubmit={handleSubmit}>

                <input
                id="email"
                name="email"
                type="text"
                placeholder="Enter your Email"
                value={formData.email}
                onChange={handleEmailChange}
                />

                 <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your Password"
                value={formData.password }
                onChange={handlePasswordChange}
                />
                <button> Submit</button>

                

            </form>
        </>
    )

}
export default Form;