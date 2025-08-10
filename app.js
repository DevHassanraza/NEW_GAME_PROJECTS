const questions = [
    {
        Question : "Which is the largest animal in the world",
        answers : [
            {text: "Shark", correct : "false"},
            {text: "Blue Whale", correct : "true"},
            {text: "Elephant", correct : "false"},
            {text: "Giraffe", correct : "false"},
        ]
    },
    {
        Question : "Which is the smallest city in the world",
        answers : [
            {text: "Nepal", correct : "false"},
            {text: "Bhutan", correct : "true"},
            {text: "Oman", correct : "false"},
            {text: "Gopal", correct : "false"},
        ]
    },
    {
        Question : "Which is the largest desert in the world",
        answers : [
            {text: "Kalahari", correct : "false"},
            {text: "Gobi", correct : "true"},
            {text: "Sahara", correct : "false"},
            {text: "Antractica", correct : "false"},
        ]

    },
    {
        Question : "Which is the smallest continent in the world",
        answers : [
            {text: "Asia", correct : "false"},
            {text: "Australia", correct : "true"},
            {text: "Arctic", correct : "false"},
            {text: "Africa", correct : "false"},
        ]
    }
];
const questionElement = document.querySelector("#question");
const answerButtons = document.getElementById("anser-btn");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score  = 0;
function startquiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + "." + currentQuestion
    .Question;

    currentQuestion.answers.forEach(answers => {
        const button = document.createElement("button");
        button.innerHTML = answers.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);

        if(answers.correct){
            button.dataset.correct = answers.correct;
        }
        button.addEventListener("click" , selectAnser);
    });
}
function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }

}

function selectAnser(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("Correct");
        score++;
    }else{
        selectedBtn.classList.add("inCorrect");
    }
    Array.from(answerButtons.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("Correct");
        }
        button.disabled = true;

    });
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = ` You scored ${score} out of ${questions.length}`;
    nextButton.innerHTML = "Play agian";
    nextButton.style.display = "block";
}
function handleNextbutton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}
nextButton.addEventListener("click" , () =>{
    if(currentQuestionIndex < questions.length){
        handleNextbutton();
    }else{
        startquiz;
    }
});

startquiz();