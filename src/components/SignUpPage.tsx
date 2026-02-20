import {registerApi} from '../api/authService';
import React, { useState } from "react";
import './SignUpPage.css'
import { Link } from 'react-router';

interface formDataType{
    name: string;
    email: string,
    password: string,
    age: number,
    gender: string,
    weight: number,
    height: number,
    activity: string,
    climate: string,
    userType: string,
    unit: string
}

export default function SignUp():React.ReactNode {
    const [formData, setFormData] = useState<formDataType>({
            name: '',
            email: '',
            password: '',
            age: 0,
            gender: '',
            weight: 0,
            height: 0,
            activity: '',
            climate: '',
            userType: '',
            unit: ''
    })
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: 
                ( name === 'age' || name === 'weight' || name === 'height' ) ?
                Number(value) : value,
        })); 
    }

    const handleSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            const result = await registerApi(formData);
            console.log(result.data);
        } catch (error: any) {
            console.log("Backend error:", error.response?.data);
        }
    }

    return (
        <div className='sign-up-container'>
            <h1>SignUp</h1>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    placeholder='name' 
                    name='name' 
                    value={formData.name} 
                    onChange={handleChange}
                    required
                />

                <input 
                    type="text" 
                    placeholder='email' 
                    name='email' 
                    value={formData.email} 
                    onChange={handleChange}
                    required
                />

                <input 
                    type="password" 
                    placeholder='password' 
                    name='password' 
                    value={formData.password} 
                    onChange={handleChange}
                    required
                />

                <input 
                    type="text" 
                    placeholder='age' 
                    name='age' 
                    value={formData.age} 
                    onChange={handleChange}
                    required
                />

                <input 
                    type="text" 
                    placeholder='gender' 
                    name='gender' 
                    value={formData.gender} 
                    onChange={handleChange}
                    required
                />

                <input 
                    type="text" 
                    placeholder='weight' 
                    name='weight' 
                    value={formData.weight} 
                    onChange={handleChange}
                    required
                />

                <input 
                    type="text" 
                    placeholder='height' 
                    name='height' 
                    value={formData.height} 
                    onChange={handleChange}
                    required
                />

                <input 
                    type="text" 
                    placeholder='activity' 
                    name='activity' 
                    value={formData.activity} 
                    onChange={handleChange}
                    required
                />

                <input 
                    type="text" 
                    placeholder='climate' 
                    name='climate' 
                    value={formData.climate} 
                    onChange={handleChange}
                    required
                />

                <input 
                    type="text" 
                    placeholder='userType' 
                    name='userType' 
                    value={formData.userType} 
                    onChange={handleChange}
                    required
                />

                <input 
                    type="text" 
                    placeholder='unit' 
                    name='unit' 
                    value={formData.unit} 
                    onChange={handleChange}
                    required
                />
                <button type='submit'>Register</button>
            </form>
            <p><Link to={"/login"}>Login</Link></p>
        </div>
    )
}