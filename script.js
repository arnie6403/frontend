const API_URL = "https://localhost:7097/api/pacientes";

const tablaPacientes = document.getElementById("tablaPacientes");

const formPaciente = document.getElementById("formPaciente");



function mostrarTablero(){

    document.getElementById("tablero")
        .classList.remove("d-none");

    document.getElementById("formulario")
        .classList.add("d-none");
}



function mostrarFormulario(){

    document.getElementById("formulario")
        .classList.remove("d-none");

    document.getElementById("tablero")
        .classList.add("d-none");
}



async function cargarPacientes(){

    try{

        const response = await fetch(API_URL);

        const data = await response.json();

        tablaPacientes.innerHTML = "";

        data.forEach(paciente => {

            let clase = "";

            if(paciente.nivelGravedad == 5){
                clase = "gravedad5";
            }
            else if(paciente.nivelGravedad == 4){
                clase = "gravedad4";
            }
            else if(paciente.nivelGravedad == 3){
                clase = "gravedad3";
            }

            tablaPacientes.innerHTML += `
                <tr class="${clase}">
                    <td>${paciente.idPaciente}</td>
                    <td>${paciente.nombreCompleto}</td>
                    <td>${paciente.sintomas}</td>
                    <td>${paciente.nivelGravedad}</td>
                    <td>${paciente.estado}</td>
                </tr>
            `;
        });

    }
    catch(error){

        alert("Error al conectar con la API");

        console.error(error);
    }
}



formPaciente.addEventListener("submit", async (e) => {

    e.preventDefault();

    const nuevoPaciente = {

        nombreCompleto: document.getElementById("nombre").value,

        sintomas: document.getElementById("sintomas").value,

        nivelGravedad: parseInt(
            document.getElementById("gravedad").value
        ),

        carnetMedico: document.getElementById("medico").value
    };

    try{

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(nuevoPaciente)
        });

        if(response.status === 401){

            alert("Acceso Denegado");

            return;
        }

        if(response.ok){

            alert("Paciente registrado");

            formPaciente.reset();

            mostrarTablero();

            cargarPacientes();
        }

    }
    catch(error){

        alert("Error al guardar");

        console.error(error);
    }

});



cargarPacientes();