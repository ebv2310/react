const API_URL ="http://localhost:8080/api/funcionarios";
export async function listarFuncionarios(){
    const respuesta = await fetch(API_URL);
    if(!respuesta.ok){
        throw new Error("Error al encontrar los funcionarios");
    }
    return await respuesta.json();
}

export async function guardar(funcionario){
    const respuesta = await fetch(API_URL, {method:"POST",
        headers:{"Content-Type":"application/json"},
    body: JSON.stringify(funcionario)});
    if(!respuesta.ok){
        throw new Error("Error al guardar el funcionario");
    }
    return await respuesta.json();
}

export async function listarPorId(id){
    const respuesta= await fetch(`${API_URL}/${id}`);
    if(!respuesta.ok){
        throw new Error("Error al encontar el funcionarios")
    }
    return await respuesta.json();
}

export async function actualizar(id, funcionario){
    const respuesta = await fetch(`${API_URL}/${id}`,
        {method:"PUT", headers:{"Content-Type":"application/json"},
        body: JSON.stringify(funcionario)});
    if(!respuesta.ok){
        throw new Error("Error al actualizar el funcionario");
    }
    return await respuesta.json();
}
export async function eliminar(id){
    const respuesta = await fetch(`${API_URL}/${id}`,
        {method:"DELETE"});

    if(!respuesta.ok){
        throw new Error("Error al eliminar el funcionario");
    }

}
export async  function  calcularBono(id) {
    const respuesta = await fetch(`${API_URL}/${id}/bono`);
    if(!respuesta.ok){throw new Error("No se pudo calcular el bono")}
    return await respuesta.json();
}

export async function calcularBonoPersonalizado(id, porcentaje) {
    const respuesta = await fetch(
        `${API_URL}/${id}/bono/personalizado?porcentaje=${porcentaje}`
    );

    if (!respuesta.ok) {
        throw new Error("No se pudo calcular el bono personalizado");
    }

    return await respuesta.json();
}
