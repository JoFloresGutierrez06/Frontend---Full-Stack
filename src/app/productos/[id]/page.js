import { API } from '@/app/config';

async function getProductoByID(id) {

    const res = await fetch(`${API}/productos/${id}`);

    if (!res.ok) {
        throw new Error("Error al obtener el producto");
    }
    return res.json();
}

export default async function ProductoPage({ params }) {
    const parametros = await params;
    const id = parametros.id;

    const producto = await getProductoByID(id);

    console.log(producto);

    return (
        <main className="bg-cyan-100 border border-gray-300 rounded-lg p-4 m-1.5">
            <h1 className="text-2xl font-bold text-gray-800 p-4">{producto.nombre}</h1>
            <p className="text-sm text-gray-500">${producto.precio}</p>
            <p className="text-gray-700">Cantidad disponible: {producto.stock}</p>
            <p className="text-gray-700">Descripción: {producto.descripcion}</p>
        </main>
    );
}