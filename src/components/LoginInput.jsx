import React from 'react';
import PropTypes from 'prop-types';
import { useState } from 'react';

function LoginInput({ login }){
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const onEmailChangeHandler = (event) => {
        setEmail(event.target.value)
    }

    const onPasswordChangeHandler = (event) => {
        setPassword(event.target.value)
    }

    const onSubmitHandler = (event) => {
        event.preventDefault();
        login({
            email: email,
            password: password,
        })
    }

    return(
        <form onSubmit={onSubmitHandler} className="input-login">
            <label htmlFor="email">Email</label>
            <input type="email" name="email" id="email" value={email} onChange={onEmailChangeHandler}/>
            <label htmlFor="password">Password</label>
            <input type="password" name="password" id="password" value={password} onChange={onPasswordChangeHandler}/>
            <button>Login</button>
        </form>
    )
}

LoginInput.propTypes = {
    login: PropTypes.func.isRequired
}

export default LoginInput;