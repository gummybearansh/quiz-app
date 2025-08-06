import { quizData } from './data.js';

let formIdx = 0;
let score = 0;

createForm();
createStar();

function clearForm(){
    document.querySelector("#form").innerHTML = "";
}

function createForm(){
    // console.log(formIdx);
    // const form = document.createElement("form");
    // form.id = "form";

    const form = document.querySelector("#form");

    const question = document.createElement("h2");
    question.innerHTML = quizData[formIdx]["question"];

    const optionA = createOption("a");
    const optionB = createOption("b");
    const optionC = createOption("c");
    const optionD = createOption("d");


    const button = document.createElement("button");
    button.id = "submit";
    button.innerHTML = "Submit";

    form.appendChild(question);
    form.appendChild(optionA);
    form.appendChild(optionB);
    form.appendChild(optionC);
    form.appendChild(optionD);

    form.appendChild(button);

    // document.querySelector("#container").appendChild(form);

}

function createOption(optn){

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.id = `option-${optn}`;
    radio.name = "answer";
    radio.value = `${optn}`;

    const label = document.createElement("label");
    label.for= `option-${optn}`;
    label.innerHTML = quizData[formIdx][optn];

    const option = document.createElement("div");
    option.setAttribute("class", "option");
    option.appendChild(radio);
    option.appendChild(label);

    return option;
}

function displayResult(){
    const container = document.querySelector("#container");
    container.innerHTML = "";

    const display = document.createElement("h2");

    display.innerHTML = `You answered ${score}/${quizData.length} questions correctly`;

    const button = document.createElement("button");
    button.innerHTML = "Play again";
    button.setAttribute("onclick", "window.location.reload()")

    container.appendChild(display);
    container.appendChild(button);
}

document.querySelector("form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = document.querySelector("form");
    const data = new FormData(form);

    // radio buttons with the same 'name' attribute form a group
    // can get this value using the get() on FormData 

    const chosen = data.get("answer");
    if (chosen === quizData[formIdx]["correct"]) score++;
    formIdx++;
    if (formIdx < 4){
        clearForm();
        createForm();
    } else {
        clearForm();
        displayResult();
    } 
});

function createStar(){
    for (let i = 0; i < 100; i++){
        const starDiv = document.createElement("div");
        starDiv.className = "star";
        starDiv.style.top = `${Math.random()*100}%`
        starDiv.style.left = `${Math.random()*100}%`

        starDiv.style.animationDelay = `${Math.random()*2}s`;
        document.querySelector(".stars").appendChild(starDiv);
    }
}
