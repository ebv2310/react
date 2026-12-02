import { useState, useEffect} from 'react';
import {eliminar, listarFuncionarios, calcularBono, calcularBonoPersonalizado} from "../services/funcionario.js";
import {Link} from "react-router-dom";

export default function Funcionarios(){
    const [funcionarios, setFuncionario] = useState([]);
    useEffect(()=>{
        async function cargarFuncionarios(){
            const datos = await listarFuncionarios();
            setFuncionario(datos);
        }
        cargarFuncionarios();
    },[]);

    async function eliminarFuncionario(id_funcionario){
        if(window.confirm("¿Desea eliminar este funcionario?")){
            await eliminar(id_funcionario);

            const datos = await listarFuncionarios();
            setFuncionario(datos);
        }
    }

    async function calcularBonoFuncionario(id) {
        const bono = await calcularBono(id);
        alert("El bono del funcionario es: ₡" + bono);
    }

    async function mostrarBonoPersonalizado(id) {
        const porcentaje = window.prompt("Ingrese el porcentaje:");

        if (porcentaje === null) {
            return;
        }

        try {
            const bono = await calcularBonoPersonalizado(
                id, Number(porcentaje)
            );

            alert("El bono personalizado es: ₡" + bono);

        } catch (error) {
            alert(error.message);
            console.error(error);
        }
    }


    return(
        <div className="container mt-4">
            <h1>Lista de funcionarios</h1>

            <Link to="/funcionarios/crear" className="btn btn-success mb-3">
                Nuevo curso
            </Link>

            <table className="table table-hover table-striped table-bordered">
                <thead className="table-dark">
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Correo</th>
                    <th>Puesto</th>
                    <th>Salario</th>
                    <th>Departamento</th>
                    <th>Acciones</th>
                </tr>
                </thead>
                <tbody>
                {funcionarios.map(funcionario=>(
                    <tr key={funcionario.id_funcionario}>
                        <td>{funcionario.id_funcionario}</td>
                        <td>{funcionario.nombre}</td>
                        <td>{funcionario.correo}</td>
                        <td>{funcionario.puesto}</td>
                        <td>{funcionario.salario}</td>
                        <td>{funcionario.departamentos?.nombre}</td>
                        <td>
                            <Link to={`/funcionarios/editar/${funcionario.id_funcionario}`}  className="btn btn-warning btn-sm me-2">
                                Editar
                            </Link>

                            <button
                                className="btn btn-primary btn-sm me-2" onClick={() => calcularBonoFuncionario(funcionario.id_funcionario)}>
                                Ver bono
                            </button>

                            <button onClick={() => eliminarFuncionario(funcionario.id_funcionario)} className="btn btn-danger btn-sm me-2">
                                Eliminar
                            </button>
                            <button
                                className="btn btn-success btn-sm"
                                onClick={() => mostrarBonoPersonalizado(funcionario.id_funcionario)}>
                                Bono personalizado
                            </button>

                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}
