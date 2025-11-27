
let marks = 0, worngAnwer = 0;
let questions;
let count = 0;
let correctAnswer,selectBtn

async function  loadQuestions() {
    const res = await fetch("./question2.json");
    const data = await res.json();
    questions = data;
    showQuestion(data[count]);
}

loadQuestions();

let show_result = document.querySelector(".show_result");
let total_correct = document.querySelector('.total_correct .span')
let total_worng = document.querySelector('.total_worng .span')
// console.log(total_correct);

show_result.addEventListener("click",()=>{
    total_correct.innerHTML = marks;
    total_worng.innerHTML = worngAnwer;

    // console.log(`wrongAnswer = ${worngAnwer} and correctAnswer = ${marks}`)
})

let answer_container = document.querySelector(".answer_container");
let button = answer_container.querySelectorAll("button");


const pre_btn = document.getElementById("pre_btn");
const next_btn = document.getElementById("next_btn");
// console.log(button)
const button_a = document.getElementById("button_a")
const button_b = document.getElementById("button_b")
const button_c = document.getElementById("button_c")
const button_d = document.getElementById("button_d")


 button_a.addEventListener('click',()=> checkAnswer(button_a))
 button_b.addEventListener('click',()=> checkAnswer(button_b))
 button_c.addEventListener('click',()=> checkAnswer(button_c))
 button_d.addEventListener('click',()=> checkAnswer(button_d))
    




next_btn.addEventListener("click",()=>{
    button.forEach((btn)=>{
        btn.classList.remove("worng","correct")
    })


    count++;
    if(count >= questions.length) count = 0;
    showQuestion(questions[count]);
    
})

pre_btn.addEventListener("click",()=>{
    button.forEach((btn)=>{
        btn.classList.remove("worng","correct")
    })
    
    
    count--;
     if(count <0) count = questions.length -1;
    showQuestion(questions[count]);
    
})


function showQuestion(question){
    // console.log(question)
     document.getElementById("question").innerHTML = question.question;
    button_a.innerText = question.a;
    button_b.innerText = question.b;
    button_c.innerText = question.c;
    button_d.innerText = question.d;
    
     correctAnswer = question.correctAnswer;
    
}

function checkAnswer(btn){
    selectBtn = btn;
    if(btn.textContent === correctAnswer){
        marks++;
        console.log("Yes");
        btn.classList.add("correct");
       
    }else{
        worngAnwer++;
        console.log("no");
        btn.classList.add('worng')
         
    }
   
}