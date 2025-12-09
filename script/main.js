function changetext(){
     const title = document.getElementById("title");
    title.textContent = "Hello Kgotlelelo";
    title.style.fontSize = "30px";
}
function changebackground(){
    document.body.style.backgroundColor="blue";

}

function toggletext(){
    const info=document.getElementById("info");

    if (info.style.display==="none"){
        info.style.display="block";
    }
    else{
        info.style.display="none";
    }

}

function changecolors(){
    document.querySelectorAll(".heading").forEach(heading=>{
        heading.style.color="white";
    });
}

function add(){
    const a=document.getElementById("count");
    let b = Number(a.textContent) + 1;
    a.textContent=b;
}

function minus(){
    const a=document.getElementById("count");
   let b = Number(a.textContent) - 1;
    a.textContent=b;
}

function paris(){
    const score=document.getElementById("score");
    score.textContent="1";
    const result=document.getElementById("result");
    result.textContent="Correct!";
    result.style.color="green";

}

function london(){
    const score=document.getElementById("score");
    score.textContent="-1";
    const result=document.getElementById("result");
    result.textContent="Incorrect!";
    result.style.color="red";

}

function rome(){
    const score=document.getElementById("score");
    score.textContent="-1";
    const result=document.getElementById("result");
    result.textContent="Incorrect!";
    result.style.color="red";

}