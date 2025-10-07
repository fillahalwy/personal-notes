import PropTypes from "prop-types";
import React, { useState } from "react";

function RegisterInput({ register }){
    
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState(password);

    const onNameChangeHandler = (event) => {
        setName(event.target.value)
    }

    const onEmailChangeHandler = (event) => {
        setEmail(event.target.value)
    }

    const onPasswordChangeHandler = (event) => {
        setPassword(event.target.value)
    }

    const onConfirmPasswordChangeHandler = (event) => {
        setConfirmPassword(event.target.value)   
    }

    const onSubmitHandler = (event) => {
        event.preventDefault();
        if(confirmPassword === password){
            register({
                name: name,
                email: email,
                password: confirmPassword,
            })
        }else{
            alert('Konfirmasi password salah!');
        }
    }

    return(
        <form className="input-register" onSubmit={onSubmitHandler}> 
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="email" value={name} onChange={onNameChangeHandler} />
            <label htmlFor="email">Email</label>
            <input type="email" name="email" id="email" value={email} onChange={onEmailChangeHandler}/>
            <label htmlFor="password">Password</label>
            <input type="password" name="password" id="password" value={password} onChange={onPasswordChangeHandler}/>
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input type="password" name="confirmPassword" id="confirmPassword" value={confirmPassword} onChange={onConfirmPasswordChangeHandler}/>
            <button>Register</button>
        </form>
    )
}

RegisterInput.propTypes = {
    register: PropTypes.func.isRequired,
}

export default RegisterInput;