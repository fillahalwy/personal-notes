import React from "react";
import RegisterInput from "../components/RegisterInput";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../utils/network-data";
import { LocaleConsumer } from "../contexts/LocaleContext";

function RegisterPage(){
    const navigate = useNavigate();

    async function onRegisterHandler(user){
        const {error} = await register(user);
        if(!error){
            navigate('/');
        }
    }

    return(
        <LocaleConsumer>
            {({language}) => {
                return(
                    <section className="register-page">
                        <h2>{language === 'id' ? 'Isi form untuk mendaftar akun.' : 'Fill the form to register account.'}</h2>
                        <RegisterInput register={onRegisterHandler} />
                        <p>
                            {language === 'id' ? 'Sudah punya akun? ' : 'Already have an account? '} 
                            <Link to='/*'>{language === 'id' ? 'Login di sini' : 'Login here'}</Link>
                        </p>
                    </section>
                )
            }}
        </LocaleConsumer>
    )
}

export default RegisterPage;
