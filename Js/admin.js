let data = {1:0};
let id = 2;

// PROGRESO
function updateProgress(i, val){

    if(!data[i]) data[i]=0;

    data[i]+=val;
    if(data[i]<0) data[i]=0;
    if(data[i]>100) data[i]=100;

    document.getElementById("bar-"+i).style.width = data[i]+"%";
    document.getElementById("percent-"+i).innerText = data[i]+"%";

    let sem = document.getElementById("sem-"+i);
    let txt = document.getElementById("estado-"+i);

    sem.className="semaforo";

    if(data[i]==0){
        sem.classList.add("rojo");
        txt.innerText="Iniciado";
    }
    else if(data[i]<100){
        sem.classList.add("amarillo");
        txt.innerText="Proceso";
    }
    else{
        sem.classList.add("verde");
        txt.innerText="Terminado";
    }
}

// MODAL
function abrirModal(){
    document.getElementById("modal").classList.remove("hidden");
}

function cerrarModal(){
    document.getElementById("modal").classList.add("hidden");
}

// AGREGAR
function guardar(){

    let nombre=document.getElementById("name").value;
    let dane=document.getElementById("dane").value;

    if(!nombre || !dane) return alert("Completa datos");

    let grid=document.getElementById("cards-grid");
    let add=grid.querySelector(".add-card");

    let card=document.createElement("div");
    card.className="card";
    card.id="inst-"+id;

    card.innerHTML=`
        <div class="card-tag">DANE: ${dane}</div>
        <h3>${nombre}</h3>
        <p>📍 Cauca</p>

        <div class="progress">
            <div class="bar" id="bar-${id}"></div>
            <span id="percent-${id}">0%</span>
        </div>

        <div class="estado">
            <span class="semaforo rojo" id="sem-${id}"></span>
            <span id="estado-${id}">Iniciado</span>
        </div>

        <div class="card-footer">
            <button onclick="updateProgress(${id},10)">+</button>
            <button onclick="updateProgress(${id},-10)">-</button>
        </div>
    `;

    grid.insertBefore(card, add);

    data[id]=0;
    id++;

    cerrarModal();
}