import {useEffect, useState} from 'react';
import {actualizar, listarPorId} from "../services/funcionario.js";
import {useParams, useNavigate} from "react-router-dom";
import {listarTodosDepartamentos} from "../services/departamento.js";

export default function EditarFuncionarios(){
    const {id} = useParams();
    const navigate = useNavigate();
    const [funcionario, setFuncionario] = useState({nombre:"",correo:"",
        puesto:"",salario:""});
    useEffect(()=>{
        async function cargarFuncionarios(){
            const datos = await listarPorId(id);
            setFuncionario(datos);
        }
        cargarFuncionarios();
    },[id]);

    const [departamentos, setDepartamentos] = useState([]);

    useEffect(()=>{
        async function listarDepartamentos(){
            const datos = await listarTodosDepartamentos();
            setDepartamentos(datos);
        }
        listarDepartamentos();
    }, []);

    function cargarCambios(e){
        setFuncionario({...funcionario, [e.target.name]:e.target.value});
    }
    async function actualizarFuncionario(e){
        e.preventDefault();

        const datos = {
            nombre: funcionario.nombre,
            correo: funcionario.correo,
            puesto: funcionario.puesto,
            salario: Number(funcionario.salario),
            departamentos: {
                id_departamento: Number(funcionario.id_departamento)
            }
        };

        await actualizar(id, datos);

        alert("Funcionario actualizados correctamente");

        setFuncionario({
            nombre:"",
            correo:"",
            puesto:"",
            salario:"",
            id_departamento:""
        });
        navigate("/");
    }

    return(
        <div className="container mt-4 card p-4">
            <h1>Registrar Funcionario</h1>
            <form onSubmit={actualizarFuncionario} className="form-control" >
                <label htmlFor="nombre" className="form-label">Nombre: </label>
                <input type="text" name="nombre" className="form-control mb-3" value={funcionario.nombre} onChange={cargarCambios} required/>
                <label htmlFor="correo" className="form-label">Correo: </label>
                <input type="text" name="correo" className="form-control mb-3" value={funcionario.correo} onChange={cargarCambios} required/>
                <label htmlFor="puesto" className="form-label">Puesto:</label>
                <input type="text" name="puesto" className="form-control mb-3" value={funcionario.puesto} onChange={cargarCambios} required/>
                <label htmlFor="salario" className="form-label">Salario:</label>
                <input type="number" name="salario" className="form-control mb-3" value={funcionario.salario} onChange={cargarCambios} required/>

                <label className="form-label">Departamento:</label>

                <select name="id_departamento"
                        className="form-select mb-3"
                        value={funcionario.id_departamento}
                        onChange={cargarCambios}
                        required>

                    <option value="">Seleccione un departamento</option>

                    {departamentos.map(d => (
                        <option key={d.id_departamento}
                                value={d.id_departamento}>
                            {d.nombre}
                        </option>
                    ))}

                </select>

                <button type="submit" className="btn btn-dark mt-4">Guardar</button>
            </form>
        </div>
    );
}