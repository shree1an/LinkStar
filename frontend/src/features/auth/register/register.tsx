import { useState, type ChangeEvent, type FormEvent } from 'react'
import './register.css'
import { Link } from 'react-router-dom';
import { AxiosError, type AxiosResponse } from 'axios';
import { register } from '../../../shared/config/api'; 
import { useNavigate } from 'react-router-dom';

function Register() {

    const [formData, setFormData] = useState({
        username: '', 
        email: '', 
        password: ''
    });

    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;
        setFormData({...formData, [name]: value})
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (loading) return;
        setLoading(true);

        register(formData)
            .then((res: AxiosResponse) => {
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('currentUser', JSON.stringify(res.data.userData));
                navigate('/login');
            })
            .catch((err: AxiosError) => {
                console.error('Registration failed:', err);
                alert('Registration error or server issue.');
            })
            .finally(() => setLoading(false));
    }

    return(
        <div className = "form-wrapper">
            <form onSubmit={handleSubmit} action="" className="register-form" >
                <h2>Register</h2>
                <input name="username" onChange={handleChange} value={formData.username} placeholder="username" type="text" />
                <input name="email" onChange={handleChange} value={formData.email} placeholder="email" type="text" />
                <input name="password" onChange={handleChange}value={formData.password} placeholder="password" type="text" />
                <button>Submit</button>
                <p>Don't have account? <Link to='/login'>Log In</Link></p>
            </form>


        </div>
    )
}

export default Register;