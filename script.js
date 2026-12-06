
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
// viktigt att koppla eventlyssnarna sist eftersom både element 
// och funkioner bör vara hämtade och skapade innan
checkbox.addEventListener("change", function () {
    div.style.backgroundColor = document.getElementById("color").value;
});

for (let textfield of textfields) {
    textfield.addEventListener("input", handleInput);
}

button.addEventListener("click", function () {
    div.remove();
});