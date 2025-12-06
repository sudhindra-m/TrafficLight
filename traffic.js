let r=document.getElementById("red");
let y=document.getElementById("yellow");
let g=document.getElementById("green");

function stop(){
    r.style.backgroundColor="red";
    y.style.backgroundColor="gray";
    g.style.backgroundColor="gray";
}
function wait(){
    y.style.backgroundColor="yellow";
    r.style.backgroundColor="gray";
    g.style.backgroundColor="gray";
}
function go(){
    g.style.backgroundColor="green";
    y.style.backgroundColor="gray";
    r.style.backgroundColor="gray";
}
function reset(){
    r.style.backgroundColor="gray";
    y.style.backgroundColor="gray";
    g.style.backgroundColor="gray";
}