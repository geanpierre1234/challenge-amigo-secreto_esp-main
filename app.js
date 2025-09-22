let listaAmigos =[];

function agregarAmigo() {
    let input=document.getElementById("amigo")
    let nombre=input.value.trim();

    if(nombre==""){
        alert("Por favor, ingrese un nombre válido.");
        return;
    }

    listaAmigos.push(nombre);
    input.value="";
    mostrarLista(); 
}
function mostrarLista() {
    const ul = document.getElementById("listaAmigos");
    ul.innerHTML = ""; 

    listaAmigos.forEach((amigo) => {
        const li = document.createElement("li");
        li.textContent = amigo;
        ul.appendChild(li);
    });
}

function sortearAmigo() {
    if (listaAmigos.length === 0) {
        alert(" Agregue al menos un nombre antes de sortear.");
        return;
    }

    
    const indiceAleatorio = Math.floor(Math.random() * listaAmigos.length);
    const amigoSorteado = listaAmigos[indiceAleatorio];

   
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>🎉 El amigo secreto es: <strong>${amigoSorteado}</strong></li>`;
}

