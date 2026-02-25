// Nueva ruta. Se busca como localhost:3000/login
'use client';
import {useState} from 'react';
import { API } from '@/app/config';

export default function LoginPage() {
    const [ email, setEmail ] = useState('');
    const [ password, setPassword ] = useState('');
    const [ msg, setMsg ] = useState('');

    const login = async (ev) => {
        ev.preventDefault();

        const res = await fetch(`${API}/users/login`, {
            method: 'POST',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await res.json();

        if (!res.ok) {
            setMsg(data.error || 'Error');
            return;
        }

        localStorage.setItem('token', data.token);
        setMsg('Login correcto')
    }

    return (
        <main className='p-4'>
            <h1 className="text-2xl font-bold bg-amber-700 p-4">Login</h1>

            <form className="pt-4" onSubmit={login}>
                <label className="block mb-1 text-gray-300">Email:</label>
                <input className='block border bg-gray-300 text-gray-800 mr-2 h-9' value={email} placeholder='Email' onChange={e => setEmail(e.target.value)}/>
                <label className="block mb-1 text-gray-300">Password:</label>
                <input className='block border bg-gray-300 text-gray-800 mr-2 h-9' value={password} placeholder='Password' onChange={e => setPassword(e.target.value)}/>
                <button type='submit' className='mt-3 mb-3 border cursor-pointer bg-amber-700 text-white p-2 rounded-md'>Entrar</button>
            </form>
            {msg && <p className='text-amber-400'>{msg}</p>}
        </main>
    );
}

