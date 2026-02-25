export { getProductos };
import { API } from '@/app/config';

async function getProductos() {
    const res = await fetch(`${API}/productos`);
    if (!res.ok) {
        throw new Error('Error al obtener los productos');
    }
    return res.json();
}