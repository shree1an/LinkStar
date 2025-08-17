import { useState, type ChangeEvent, type FormEvent } from 'react'
import { AxiosError, type AxiosResponse } from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from "react-hook-form";

import './login.css'
import { login } from '../../../shared/config/api';

function Login() {

    const [formData, setFormData] = useState({username: '', password: ''});
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate()


    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {

        const {name, value} = e.target;

        setFormData({...formData, [name]: value})
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
       
        if (loading) {
            return;
        }
        setLoading(true);
        login(formData)
            .then((res: AxiosResponse) => {
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('currentUser', JSON.stringify(res.data.userData));
                navigate('/home');
            })
            .catch((err: AxiosError) => {
                console.error("Login failed:", err);
                alert("Invalid credentials or server error");
            })
            .finally(() => setLoading(false));
    }

    return(
        <div className = "form-wrapper">
            <form onSubmit={handleSubmit} action="" className="login-form" >
                <h2>Login</h2>
                <input name="username" onChange={handleChange} value={formData.username} placeholder="username" type="text" />
                <input name="password" onChange={handleChange}value={formData.password} placeholder="password" type="password" />
                <button type='submit'>Submit</button>
                <p>Don't have an Account? <Link to="/register">Register</Link></p>
            </form>


        </div>
    )
}

export default Login;


