'use client';

import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import { getToken } from '@/lib/auth'

export default function AuthGuard({ children }) {
    const router = userRouter();
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const token = getToken();
        if(!token) {
            router.replace('/login');
            return;
        }

        setReady(true);
    }, [router]); // UseEffect se ejecuta cada vez que el componente se monta o cuando el router cambia
}

if (!ready) return <p className="p-4">Verificando sesión...</p>

return children;
