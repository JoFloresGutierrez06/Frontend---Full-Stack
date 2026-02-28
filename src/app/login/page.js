// Nueva ruta. Se busca como localhost:3000/login
'use client';
import {useState} from 'react';
import { useRouter } from 'next/navigation'
import { API } from '@/app/config';
import { setToken } from '@/lib/auth';
import StatusBox from '@/components/StatusBox';

export default function LoginPage() {
    const router = useRouter();

    const [ email, setEmail ] = useState('');
    const [ password, setPassword ] = useState('');
    // const [ msg, setMsg ] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    
    const login = async (ev) => {
        ev.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        try {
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
    
            const data = await res.json().catch(()=>({}));
    
            if (!res.ok) {
                setError(data.error || 'Credenciales incorrectas') 
                return;
            }
    
            setToken(data.token)
            setSuccess('Login correcto')
            router.replace('/productos');
    
            localStorage.setItem('token', data.token);
            setMsg('Login correcto')

        } catch(err) {
            setError('Error de red / API no disponible')
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className='p-4'>
            <h1 className="text-2xl font-bold bg-amber-700 p-4">Login</h1>

            <form className="pt-4" onSubmit={login}>
                <label className="block mb-1 text-gray-300">Email:</label>
                <input className='block border bg-gray-300 text-gray-800 mr-2 h-9' value={email} placeholder='Email' onChange={e => setEmail(e.target.value)}/>
                <label className="block mb-1 text-gray-300">Password:</label>
                <input className='block border bg-gray-300 text-gray-800 mr-2 h-9' value={password} placeholder='Password' onChange={e => setPassword(e.target.value)}/>
                <button type='submit' className='mt-3 mb-3 border cursor-pointer bg-amber-700 text-white p-2 rounded-md'>{ loading ? 'Entrando...' : 'Entrar' }</button>
            </form>
            <div className='mt-3'>
                <StatusBox loading={loading} error={error} success={success} />
            </div>
        </main>
    );
}

