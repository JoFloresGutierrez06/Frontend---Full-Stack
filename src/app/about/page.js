export default function AboutPage() {
    return (
        <main>
            <h1 className="text-2xl font-bold bg-purple-600 p-4">Sobre mi</h1>
            <p>Hola, soy una desarrolladora de software amateur que esta aprendiendo a hacer paginas!</p>
            <ul className="list-disc list-inside">
                <li className="hover:text-blue-900">El proyecto es de productos</li>
                <li className="hover:text-amber-300">Manejo de JavaScript</li>
                <li className="hover:text-green-500">Manejo de Python</li>
                <li className="hover:text-red-500">Manejo de Java</li>
                <li className="hover:text-yellow-500">Manejo de C++</li>
                <li className="hover:text-purple-500">Manejo de HTML y CSS</li>
            </ul>
        </main>
    );
}