let seconds = 0;
let interval;
let score = 0;

const questions = [
{q:"Що означає КОД 1?", a:"стабільний стан"},
{q:"Що означає КОД 2?", a:"підозріла особа"},
{q:"Що означає КОД 3?", a:"тривога"},
{q:"Що означає КОД 5?", a:"побудова"},
{q:"Що означає 10-4?", a:"прийнято"},
{q:"Що таке субординація?", a:"підпорядкування"},
{q:"Що робити при нападі?", a:"оборона"}
];

function startInterview(){

const name = document.getElementById("name").value;
if(!name){
alert("Введіть Nick_Name");
return;
}

score = 0;
seconds = 0;

document.getElementById("score").innerText = 0;
document.getElementById("result").innerText = "";

clearInterval(interval);

interval = setInterval(()=>{
seconds++;
let m = String(Math.floor(seconds/60)).padStart(2,'0');
let s = String(seconds%60).padStart(2,'0');
document.getElementById("timer").innerText = `${m}:${s}`;
},1000);

renderQuestions();
}

function renderQuestions(){

const box = document.getElementById("questions");
box.innerHTML = "";

const list = questions.sort(()=>Math.random()-0.5).slice(0,7);

list.forEach((item)=>{

const div = document.createElement("div");
div.className = "question";

div.innerHTML = `
<h3>${item.q}</h3>
<input type="text" placeholder="Відповідь">
`;

const input = div.querySelector("input");

input.addEventListener("input", ()=>{
check(input, item.a);
});

box.appendChild(div);
});

const btn = document.createElement("button");
btn.innerText = "Завершити";
btn.className = "green";
btn.onclick = finish;

box.appendChild(btn);
}

function check(input, answer){

let val = input.value.toLowerCase();
let correct = answer.toLowerCase();

if(val.includes(correct) && !input.dataset.ok){

input.dataset.ok = "1";
score++;
document.getElementById("score").innerText = score;
}
}

function finish(){

clearInterval(interval);

let result;

if(score >= 6){
result = "Постійний склад";
}
else if(score >= 4){
result = "Випробувальний термін";
}
else{
result = "Не пройшов";
}

document.getElementById("result").innerText = result;
}