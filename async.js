//Async javascript

async function myfunc(){
    return await "Helloworld";
}
var a=myfunc();

//await keyword

async function fetchfiledata(){
    const textdata await fetch("myfile.txt");
    const finaldta=textdata.textdata
    console.log(finaldta);
}