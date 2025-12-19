var btn_mostrar=document.getElementById('btn_mostrar');
var btn_contar=document.getElementById('btn_contar');
var txt_completadas=document.getElementById('completadas');
var txt_pendientes=document.getElementById('pendientes');

var tareas =[{titulo: "Tarea 1", estado:true,fn_estado:function(){ if(estado){return "completado"} else {return "pendiente"}}},
                {titulo:"Tarea 2",estado:false,fn_estado:function(){ if(estado){return "completado"} else {return "pendiente"}}},
                {titulo:"Tarea 3",estado:true,fn_estado:function(){ if(estado){return "completado"} else {return "pendiente"}}},
                ];


btn_mostrar.addEventListener('click',function(event){
    mostrarTareas();
})

btn_contar.addEventListener('click',function(event){
    let completadas = contarCompletadas();
    txt_completadas.textContent= "Completadas:" + completadas;
    console.log(completadas);
    let pendiente= contarPendientes();
    txt_pendientes.textContent="pendientes" + pendiente;
    console.log(pendiente);
})


function mostrarTareas(){
    let lista = document.getElementById("listaPersonas");
    lista.innerHTML = "";

    tareas.forEach(function(tarea) {
        console.log(tarea);
        let item = document.createElement("li");
        item.classList.add('list-group-item');
        item.textContent=tarea.nombre; 
        //item.textContent=tarea.titulo;    
        lista.appendChild(item);
    });
}


function contarCompletadas(){
    let completada=0;
    tareas.forEach(function(tarea) {
        if(tarea.estado){
        completada++;
        }
    })
    return completada;
}
function contarPendientes(){
    let pendiente=0;
    tareas.forEach(function(tarea) {
        if(!tarea.estado){
        pendiente++;
        }
    })
    return pendiente;
}