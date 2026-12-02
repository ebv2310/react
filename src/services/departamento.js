const API_URL = "http://localhost:8080/api/departamentos";

export async function listarTodosDepartamentos(){
    const respuesta = await fetch(API_URL);

    if(!respuesta.ok){
        throw new Error("Error al listar los departamentos");
    }

    return await respuesta.json();
}