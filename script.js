const checkbox=document.querySelector('input[type="checkbox"]');

const textfields=document.getElementsByClassName('textfield');

const button=document.querySelector('button');

const div=document.getElementById('box');

function handleInput(e) {
    console.log(e.target);

    let inputId = e.target.id;
    
    if (inputId === "content") {
        div.innerHTML = e.target.value;
    }
}
