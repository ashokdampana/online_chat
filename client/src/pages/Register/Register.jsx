

import React, { useState } from 'react';
import useAuthContext from '../../hooks/useAuthContext';

const Register = () => {
    const { register } = useAuthContext();

    const [formData, setFormData] = useState({
        username: '',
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
        register(formData);
        
    }
    
    return (
    <div>
        <h2>Register form</h2>
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor='username'>Username</label>
                <input type='text' name='username' required onChange={handleChange}/>
            </div>
            <div>
                <label htmlFor='email'>Email</label>
                <input type='email' name='email' required onChange={handleChange}/>
            </div>
            <div>
                <label htmlFor='password'>Password</label>
                <input type='password' name='password' required onChange={handleChange}/>
            </div>
            <div>
                <button type='submit'>Register</button>
            </div>
        </form>
        <p>
            Already have an account? 
            <Link to="/login"> Login</Link>
        </p>
    </div>
    )
}

export default Register
