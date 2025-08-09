let currentQuestionIndex = 0;
let score = 0;
let selectedAnswers = [];

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const answerButtons = document.getElementById('answer-buttons');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const progressBar = document.getElementById('progress');
const explanationBox = document.getElementById('explanation-box');
const resultText = document.getElementById('result-text');
const explanationText = document.getElementById('explanation-text');
const finalScore = document.getElementById('final-score');
const resultMessage = document.getElementById('result-message');

totalQuestionsSpan.textContent = quizData.length;

startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswers = [];
    startScreen.classList.remove('active');
    quizScreen.classList.add('active');
    showQuestion();
}

function showQuestion() {
    resetState();
    const currentQuestion = quizData[currentQuestionIndex];
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    questionText.textContent = currentQuestion.question;
    
    updateProgressBar();
    
    currentQuestion.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.textContent = answer;
        button.classList.add('answer-btn');
        button.addEventListener('click', () => selectAnswer(index));
        answerButtons.appendChild(button);
    });
}

function resetState() {
    explanationBox.classList.add('hidden');
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(answerIndex) {
    const currentQuestion = quizData[currentQuestionIndex];
    const isCorrect = answerIndex === currentQuestion.correct;
    selectedAnswers.push(answerIndex);
    
    if (isCorrect) {
        score++;
        resultText.textContent = '正解！すごい！';
        resultText.style.color = '#4caf50';
    } else {
        resultText.textContent = '残念...でも大丈夫！';
        resultText.style.color = '#f44336';
    }
    
    const answerBtns = answerButtons.getElementsByClassName('answer-btn');
    Array.from(answerBtns).forEach((btn, index) => {
        btn.disabled = true;
        if (index === currentQuestion.correct) {
            btn.classList.add('correct');
        } else if (index === answerIndex && !isCorrect) {
            btn.classList.add('incorrect');
        }
    });
    
    explanationText.textContent = currentQuestion.explanation;
    explanationBox.classList.remove('hidden');
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function updateProgressBar() {
    const progress = ((currentQuestionIndex + 1) / quizData.length) * 100;
    progressBar.style.width = progress + '%';
}

function showResult() {
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    finalScore.textContent = score;
    
    let message = '';
    const percentage = (score / quizData.length) * 100;
    
    if (percentage === 100) {
        message = 'パーフェクト！あなたは量子物理学マスターです！✨';
    } else if (percentage >= 80) {
        message = 'すばらしい！量子の世界がよくわかってますね！';
    } else if (percentage >= 60) {
        message = 'いいね！量子物理学の基本はバッチリ！';
    } else if (percentage >= 40) {
        message = 'がんばりました！もう一度チャレンジしてみよう！';
    } else {
        message = '量子の世界は不思議がいっぱい！また挑戦してね！';
    }
    
    resultMessage.textContent = message;
}

function restartQuiz() {
    resultScreen.classList.remove('active');
    startScreen.classList.add('active');
}