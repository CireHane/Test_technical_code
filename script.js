
var inp;
var num;
var canvas;

window.onload = function start(){
    inp = document.getElementById('inp');
    num = document.getElementById('nums');

}

async function onClickGanjil(){
    // alert("boo")
    console.log(inp.value)
    const result = await fetch("http://localhost:3000/ganjil" ,{
        method: "POST",
        // mode:"no-cors",
        headers: {
            "Accept" : "*/*",
            "Content-Type":"application/json"
        },
        body: JSON.stringify({
            num: Number(inp.value)
        })
    })
    const re = await result.json()

    num.innerHTML = re.output
}

async function onClickPrime(){
    console.log(inp.value)
    const result = await fetch("http://localhost:3000/prime" ,{
        method: "POST",
        // mode:"no-cors",
        headers: {
            "Accept" : "*/*",
            "Content-Type":"application/json"
        },
        body: JSON.stringify({
            num: Number(inp.value)
        })
    })
    const re = await result.json()

    num.innerHTML = re.output
}

async function onClickTri(){
    console.log(inp.value)
    const result = await fetch("http://localhost:3000/tri" ,{
        method: "POST",
        // mode:"no-cors",
        headers: {
            "Accept" : "*/*",
            "Content-Type":"application/json"
        },
        body: JSON.stringify({
            num: Number(inp.value)
        })
    })
    const re = await result.json()

    num.innerHTML = re.output
}