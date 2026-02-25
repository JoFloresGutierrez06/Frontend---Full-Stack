// Nueva ruta. Se busca como localhost:3001/productos
// Un componente es como una etiqueta html
// Importar una paquetería que tiene node.js

import { getProductos } from "../utils/api/getProductos";
import Link from 'next/link';

export default async function ProductosPage() {

    const productos = await getProductos();
    // console.log(productos)

    return (
        <main className="text-gray-700 p-4">
            <h1 className="text-2xl font-bold text-cyan-100 p-4">Productos</h1>

            {productos.length === 0 && <p>No hay productos disponibles</p>}

            Total de productos: {productos.length}

            <ul className="list-disc">
                {productos.map((producto) => (
                    <li key={producto.id} className="flex flex-col mt-3 bg-cyan-100 border-2 border-gray-300 rounded-lg p-4">
                        <p className="text-gray-800 font-bold">{producto.nombre}</p>
                        <span className="text-sm text-gray-500">${producto.precio}</span>
                        <Link className="hover:text-orange-600" href={`/productos/${producto.id}`}>Ver detalles </Link>
                    </li>
                ))}
            </ul>
        </main>
    );
}