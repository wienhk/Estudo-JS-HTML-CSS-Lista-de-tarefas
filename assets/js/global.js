//Váriaveis
let contar = 0
let Input = document.getElementById('Input1');
let Add = document.getElementById('addID1');
let main = document.getElementById('Lista');
let AvisoDIV = document.getElementById('ID1');
//Função de adicionar tarefa
function AddTarefa(){
    let ValorInput = Input.value;
    if((ValorInput !=="") && (ValorInput !==null) && (ValorInput!==undefined)){
        let Aviso = `<div class="falar" align="center">
       Clique no círculo para marcar como concluído.
       </div>`
        ++contar;
        let NovoItem = `<div id="${contar}" class="item">
            <div onclick="MarcarTarefa(${contar})" class="item-icone">
            <i id="icone_${contar}" class="mdi mdi-circle-outline"></i>
            </div>
            <div onclick="MarcarTarefa(${contar})" class="item-nome">
            ${ValorInput}
            </div>
            <div class="item-botao">
            <button onclick="Deletar(${contar})" class="Delete"><i class="mdi mdi-delete">Deletar</i></button>
        </div>`;
        //Adicionando

       main.innerHTML += NovoItem;
       //sistema do aviso
       AvisoDIV.innerHTML = Aviso;
       const time = setTimeout(TirarAviso, 10000); 

        //Zerando
        Input.value="";
        Input.focus();

    }

}
//Aviso
function TirarAviso(){
    AvisoDIV.innerHTML = null;
}
//Deletar
function Deletar(id){
    var tarefa = document.getElementById(id);
    tarefa.remove();
}
//tarefa marca
function MarcarTarefa(id){
    var item = document.getElementById(id);
    var classe = item.getAttribute('class');

    if(classe =="item"){
        item.classList.add('feito');

        var icone = document.getElementById('icone_'+id);
        icone.classList.remove('mdi-circle-outline');
        icone.classList.add('mdi-check-circle');

        item.parentNode.appendChild(item);

    }else{
        item.classList.remove('feito');
        
        var icone = document.getElementById('icone_'+id);
        icone.classList.remove('mdi-check-circle');
        icone.classList.add('mdi-circle-outline');
    }
}
//Enter == botao
Input.addEventListener("keyup",function(event){
    if(event.keyCode===13){
        event.preventDefault();
        Add.click();
    }
})