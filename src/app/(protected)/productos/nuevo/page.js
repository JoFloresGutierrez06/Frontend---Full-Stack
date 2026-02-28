'use client'; // indicar que se hace uso de hooks, solo funciona del lado del cliente
import { useState } from "react";
import { API } from '@/app/config';
import { apiFetch } from "@/lib/api";
import StatusBox from '@/components/StatusBox'
import { useRouter } from "next/router";
import { clearToken } from '@/lib/auth'

export default function NuevoProductoPage() {
    const [nombre, setNombre] = useState(''); // Use state es un hook, solo funciona del lado del cliente
    const [precio, setPrecio] = useState('');
    const [stock, setStock] = useState('');
    const [marca, setMarca] = useState('');
    const [categoria, setCategoria] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [sku, setSku] = useState('');
    const [imagen, setImagen] = useState('');
    const [modelo, setModelo] = useState('');
    // el hook trae un valor y una función para actualizar ese valor, el valor inicial es 0
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    function validar() {
        if (!nombre.trim()) return 'Nombre requerido';
        const p = Number(precio);
        if (!Number.isFinite(p) || p <= 0) return 'Precio inválido'
    }

    const crear = async (evento) => {
        const token = localStorage.getItem('token');
        evento.preventDefault(); // evitar que se recargue la página al enviar el formulario

        try {

            await apiFetch('/productos', {
                method: 'POST',
                body: JSON.stringify({ nombre: nombre.trim(), precio: Number(precio) })
            })
            const res = await fetch(`${API}/productos`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    nombre,
                    precio: Number(precio), // convertir el precio a un número
                    stock: Number(stock),
                    marca,
                    categoria,
                    descripcion,
                    sku,
                    imagen,
                    modelo
                })
            });
            const data = await res.json().catch(() => ({}))
            if (!res.ok) {
                setMsg(data.error || 'Error al crear el producto');
                return;
            }

            setMsg('Producto creado correctamente');
            setNombre('');
            setPrecio('');
            setStock('');
            setMarca('');
            setCategoria('');
            setDescripcion('');
            setSku('');
            setImagen('');
            setModelo('');

        } catch (error) {
            if (error.status === 403) {
                setError('No autorizado, necesitas rol de admin')
                return;
            }
            if (error.status === 401) {
                clearToken();
                router.replace('/login');
                return;
            }
        }
    }

    return (
        <main className="flex flex-col">
            <h1>Nuevo Producto</h1>

            <form onSubmit={crear}>
                <div>
                    <input className="m-1 p-1 border border-blue-100 rounded-md bg-gray-400 text-gray-700"
                    placeholder="Nombre" 
                    value={nombre} //valor que se actualiza
                    onChange={(e) => setNombre(e.target.value)}
                    />
                </div>
                <div>
                    <input className="m-1 p-1 border border-blue-100 rounded-md bg-gray-400 text-gray-700"
                    placeholder="Precio" 
                    value={precio} //valor que se actualiza
                    onChange={(e) => setPrecio(e.target.value)}
                    />
                </div>
                <div>
                    <input className="m-1 p-1 border border-blue-100 rounded-md bg-gray-400 text-gray-700"
                    placeholder="Stock" 
                    value={stock} //valor que se actualiza
                    onChange={(e) => setStock(e.target.value)}
                    />
                </div>
                <div>
                    <input className="m-1 p-1 border border-blue-100 rounded-md bg-gray-400 text-gray-700"
                    placeholder="Marca" 
                    value={marca} //valor que se actualiza
                    onChange={(e) => setMarca(e.target.value)}
                    />
                </div>
                <div>
                    <input className="m-1 p-1 border border-blue-100 rounded-md bg-gray-400 text-gray-700"
                    placeholder="Categoria" 
                    value={categoria} //valor que se actualiza
                    onChange={(e) => setCategoria(e.target.value)}
                    />
                </div>
                <div>
                    <input className="m-1 p-1 border border-blue-100 rounded-md bg-gray-400 text-gray-700"
                    placeholder="Descripcion" 
                    value={descripcion} //valor que se actualiza
                    onChange={(e) => setDescripcion(e.target.value)}
                    />
                </div>
                <div>
                    <input className="m-1 p-1 border border-blue-100 rounded-md bg-gray-400 text-gray-700"
                    placeholder="SKU" 
                    value={sku} //valor que se actualiza
                    onChange={(e) => setSku(e.target.value)}
                    />
                </div>
                <div>
                    <input className="m-1 p-1 border border-blue-100 rounded-md bg-gray-400 text-gray-700"
                    placeholder="Imagen" 
                    value={imagen} //valor que se actualiza
                    onChange={(e) => setImagen(e.target.value)}
                    />
                </div>
                <div>
                    <input className="m-1 p-1 border border-blue-100 rounded-md bg-gray-400 text-gray-700"
                    placeholder="Modelo" 
                    value={modelo} //valor que se actualiza
                    onChange={(e) => setModelo(e.target.value)}
                    />
                </div>
                <button type="submit" className="cursor-pointer p-2 border-2 border-amber-600 rounded-md hover:bg-amber-600">{loading ? 'Creando' : 'Crear'}</button>
            </form>
            <StatusBox loading={loading} error={error} success={success}/>
        </main>
    )
}


/* export default function NuevoProductoPage() {
    const [contador, setContador] = useState(0) // Use state es un hook, solo funciona del lado del cliente
    
    const aumentarContador = () => {
        setContador(contador + 1)
    }

    // el hook trae un valor y una función para actualizar ese valor, el valor inicial es 0
    return (
        <main className="flex flex-col">
            <span> {contador} </span>
            <button className="border-2 p-2 bg-amber-800" onClick={aumentarContador}>Aumentar</button>
        </main>
    )
} */

