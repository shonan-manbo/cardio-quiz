let questions = [];
let currentQuestion = {};
let questionIndex = 0;

// ページ読み込み時にJSONを取得して最初の問題を表示
window.onload = async function () {
  const response = await fetch("questions.json");
  questions = await response.json();
  showQuestion();
};

function showQuestion() {
  // ランダムで1問選ぶ
  questionIndex = Math.floor(Math.random() * questions.length);
  currentQuestion = questions[questionIndex];

  const questionEl = document.getElementById("question");
  const choicesEl = document.getElementById("choices");
  const resultEl = document.getElementById("result");
  const explanationEl = document.getElementById("explanation");

  questionEl.innerText = currentQuestion.question;
  choicesEl.innerHTML = "";
  resultEl.innerText = "";
  explanationEl.innerText = "";

  // 選択肢を表示
  currentQuestion.choices.forEach((choice, index) => {
    const label = document.createElement("label");
    label.style.display = "block";

    const input = document.createElement("input");
    input.type = "checkbox"; // 複数解答に対応
    input.name = "choice";
    input.value = index + 1;

    label.appendChild(input);
    label.append(` ${choice}`);
    choicesEl.appendChild(label);
  });
}

document.getElementById("submit").addEventListener("click", function () {
  const selected = Array.from(document.querySelectorAll("input[name='choice']:checked")).map(
    (el) => el.value
  );

  const correctAnswers = currentQuestion.answer;

  // 正誤判定（順不同・複数対応）
  const isCorrect =
    selected.length === correctAnswers.length &&
    selected.every((val) => correctAnswers.includes(val));

  const resultEl = document.getElementById("result");
  const explanationEl = document.getElementById("explanation");

  if (isCorrect) {
    resultEl.innerText = "正解！✅";
    resultEl.style.color = "green";
  } else {
    resultEl.innerText = `不正解 ❌（正解: ${correctAnswers.join(", ")}）`;
    resultEl.style.color = "red";
  }

  explanationEl.innerText = "解説：" + currentQuestion.explanation;
});

// 次の問題へ
document.getElementById("next").addEventListener("click", function () {
  showQuestion();
});
