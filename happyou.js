"use strict";

const quizContainer = document.getElementById("quizContainer");

const questions = [
    {
        question: "第1世代(JPD10)のMIRAIには水素タンクが何本搭載されていますか？",
        options: ["2本", "3本", "4本"],
        answerIndex: 0
    },
    {
        question: "第1世代(JPD10)のMIRAIには駆動用電池と補機電池はどこに搭載されていますか？",
        options: [
                 "「ボンネットの中」と「後部座席とトランクの間」",
                 "「トランクの中」と「後部座席とトランクの間」",
                 "「ボンネットの中」と「トランクの中」"
                ],
        answerIndex: 1
    }   
];

let currentQuestionIndex = 0;
let score = 0;

document.getElementById("quizBtn").addEventListener("click", function(){
    startQuiz();
});

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    showQuestion();
}

function showQuestion() {
    const quizData = questions[currentQuestionIndex];  
    const quizTextElement = document.getElementById("quizText");

    quizTextElement.textContent = "問題 " + (currentQuestionIndex + 1) + ": " + quizData.question;
    
    document.getElementById("quizBtn").style.display = "none";
    const optionsContainer = document.getElementById("quizOptions");

    optionsContainer.innerHTML = "";
    for (let i = 0; i < quizData.options.length; i++) {
          const button = document.createElement("button");
          button.textContent = quizData.options[i];
          button.className = "optionBtn";
          button.addEventListener("click", function() {
            checkAnswer(i); // 何番目のボタンかを中に伝える
        });
          optionsContainer.appendChild(button);
    }
}

// 選択肢ボタンを押したときに動く関数
window.checkAnswer = function(selectedIndex) {
    const quizData = questions[currentQuestionIndex];
    
    // 正解か不正解か判定してポップアップを出す
    if (selectedIndex === quizData.answerIndex) {
        alert("正解！");
        score++;
    } else {
        alert(`不正解！ 正解は「${quizData.options[quizData.answerIndex]}」です。`);
    }
    
    // 次の問題へ進む
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        showQuestion(); // まだ問題があれば次の問題を表示
    } else {
        // 全問終わったら結果を表示
        quizContainer.innerHTML = `
            <p><strong>テスト終了！</strong></p>
            <p>あなたの点数は ${score} / ${questions.length} 点です！</p>
            <button onclick="location.reload()">もう一度挑戦する</button>
        `;
    }
};

const steps = [
    {
        text:"1. ボールバルブを閉じる",
        image:"a.png"
    },

    {
        text:"2. 前方電磁バルブのマニュアルバルブを閉じる",
        image:"b.png"
    },

    {
        text:"3. 後方電磁バルブのマニュアルバルブを閉じる",
        image:"c.png"
    },

    {
        text:"4. 中圧ポートのプラグを外す",
        image:"d.png"
    },

    {
        text:"5. 専用ツールを中圧ポートに接続する",
        image:"e.png"
    },

    {
        text:"6. 両タンクのコネクターを外し、電磁バルブ駆動用スイッチのコネクターと付け替える",
        image:"f.png"
    }
];
// 今何番目か？
let currentStep = 0;

// ボタン
const nextBtn = document.getElementById("nextBtn");

// 表示エリア
const stepContainer = document.getElementById("stepContainer");

// 手順用ボタンを押した時
nextBtn.addEventListener("click", function(){
    if(currentStep >= steps.length){
        alert("これで終わりです。手順は確実に覚えてください。");
        return;
    }

stepContainer.innerHTML +=
    steps[currentStep].text + "<br>" +
    "<img src='" + steps[currentStep].image + "' width='300'><br><br>";
currentStep++;

// stepContainer.scrollIntoView({ behavior: 'smooth', block: 'end' });
});
