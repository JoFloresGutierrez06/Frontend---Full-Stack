'use client';
import { useEffect, useState } from "react";
import { API } from '@/app/config';

export default function PrivadoPage() {
    const [data, setData] = useState({})

    useEffect(async () => {
        (async () => {
            const token = localStorage.getItem('token');
            const res = await fetch(`${API}/privado`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            const result = await res.json();
            setData(result);
        }) (); // se llama a sí misma para evitar problemas con el async del useEffect
    })();

    return (
        <main className="p-4">
            <pre>{data}</pre>
            {/* <p>Email: {data.user.email}</p>
            <p>Rol: {data.user.role}</p> */}
        </main>
    );
}