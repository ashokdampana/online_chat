
import React, { useState } from 'react';
import useAuthContext from '../../hooks/useAuthContext';

const Login = () => {
    const { login } = useAuthContext();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    
    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }
    async function handleSubmit(e) {
        e.preventDefault();
        // console.log(formData);
        login(formData);
        
    }

    return (
    <div>
        <h2>Login form</h2>
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor='email'>Email</label>
                <input type='email' name='email' required onChange={handleChange}/>
            </div>
            <div>
                <label htmlFor='password'>Password</label>
                <input type='password' name='password' required onChange={handleChange}/>
            </div>
            <div>
                <button type='submit'>Login</button>
            </div>
        </form>
        <p>
            Don't have an account? 
            <Link to="/register"> Register</Link>
        </p>
    </div>
    )
}

export default Login
