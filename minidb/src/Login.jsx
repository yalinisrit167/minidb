import React, {useState} from 'react';
import {useUserStore} from './Store';
import './App.css'

const Login = ({onLogin}) => {
    const [name,setName] = useState('');
    const setUsername = useUserStore((state) => state.setUsername);

    const handleLogin =() => {
        if(name.trim() !== ''){
            setUsername(name);
            onLogin();
        }
    }


return (
    <div className='login-container'>
        <h2>Welcome </h2>
        <input 
          type="text"
          placeholder='Enter your name'
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={handleLogin}>Login</button>
    </div>

);
};

export default Login;