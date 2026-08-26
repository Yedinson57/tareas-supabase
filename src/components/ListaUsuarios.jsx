import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient' 
function ListaUsuarios() {
    const [usuarios, setUsuarios] = useState([])
    const [cargando, setCargando] = useState(true)
    useEffect(() => {
        obtenerUsuarios()
    }, [])
    async function obtenerUsuarios() {
        const { data, error } = await supabase
            .from('usuarios')
            .select('*')
        if (error) {
            console.error('Error al traer usuarios:', error)
        } else {
            setUsuarios(data)
        }
        setCargando(false)
    }
    if (cargando) return <p>Cargando usuarios...</p>
    return(
        <div>
            <h2>Lista de usuarios</h2>
            <ul>
                {usuarios.map((u) => (
                    <li key={u.id}>
                        {u.nombre} — {u.correo} ({u.edad ?? 'sin edad'})
                    </li>
                ))}
            </ul>

        </div>
    );
}
export default ListaUsuarios
