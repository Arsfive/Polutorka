document.addEventListener("DOMContentLoaded", function () {
    startSearch();
    startQuiz();
    startFeedback();
});


function startSearch() {
    var form = document.getElementById("page-search");
    var input = document.getElementById("search-text");

    if (form && input) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            var word = input.value.trim();

            if (word === "") {
                alert("Введите слово для поиска.");
                return;
            }

            var found = window.find(word);

            if (!found) {
                alert("На странице ничего не найдено.");
            }
        });
    }
}


function startQuiz() {
    var place = document.getElementById("quiz-content");
    var progress = document.getElementById("quiz-progress");

    if (!place || !progress) {
        return;
    }


    var isEnglish = window.location.pathname.includes("/en/");


    var jsConfetti = null;

    if (typeof JSConfetti !== "undefined") {
        jsConfetti = new JSConfetti();
    }


    var questions = isEnglish ? [
        {
            text: "Which vehicle was the GAZ-AA based on?",
            answers: ["Ford-AA", "Ford-A", "ZIS-5", "GAZ-M1"],
            right: 0
        },
        {
            text: "In which year did GAZ-AA production begin?",
            answers: ["1929", "1932", "1938", "1941"],
            right: 1
        },
        {
            text: "What was the payload capacity of the truck?",
            answers: ["500 kg", "1 ton", "1.5 tons", "2 tons"],
            right: 2
        },
        {
            text: "What was the engine power of the GAZ-AA?",
            answers: ["30 hp", "40 hp", "50 hp", "60 hp"],
            right: 1
        },
        {
            text: "What was the name of the upgraded truck introduced in 1938?",
            answers: ["GAZ-MM", "GAZ-M1", "ZIS-5", "NAZ-AA"],
            right: 0
        },
        {
            text: "Which lake did the Road of Life cross?",
            answers: ["Lake Onega", "Lake Peipus", "Lake Ladoga", "Lake Baikal"],
            right: 2
        }
    ] : [
        {
            text: "На базе какого автомобиля был создан ГАЗ-АА?",
            answers: ["Ford-AA", "Ford-A", "ЗИС-5", "ГАЗ-М1"],
            right: 0
        },
        {
            text: "В каком году началось производство ГАЗ-АА?",
            answers: ["1929", "1932", "1938", "1941"],
            right: 1
        },
        {
            text: "Какую грузоподъёмность имела «полуторка»?",
            answers: ["500 кг", "1 тонна", "1,5 тонны", "2 тонны"],
            right: 2
        },
        {
            text: "Какую мощность имел двигатель ГАЗ-АА?",
            answers: ["30 л. с.", "40 л. с.", "50 л. с.", "60 л. с."],
            right: 1
        },
        {
            text: "Как называлась модернизированная версия грузовика, появившаяся в 1938 году?",
            answers: ["ГАЗ-ММ", "ГАЗ-М1", "ЗИС-5", "НАЗ-А"],
            right: 0
        },
        {
            text: "По какому озеру проходила «Дорога жизни»?",
            answers: ["Онежскому", "Чудскому", "Ладожскому", "Байкалу"],
            right: 2
        }
    ];


    var text = isEnglish ? {
        question: "Question",
        of: "of",
        correct: "Correct!",
        wrong: "Incorrect. The correct answer is highlighted.",
        result: "Result",
        next: "Next question",
        completed: "Quiz completed",
        yourResult: "Your result:",
        restart: "Try again"
    } : {
        question: "Вопрос",
        of: "из",
        correct: "Верно!",
        wrong: "Неверно. Правильный ответ выделен.",
        result: "Результат",
        next: "Следующий вопрос",
        completed: "Тест завершён",
        yourResult: "Ваш результат:",
        restart: "Пройти ещё раз"
    };

    var number = 0;
    var score = 0;


    function showQuestion() {
        var question = questions[number];

        progress.textContent =
            text.question + " " + (number + 1) + " " +
            text.of + " " + questions.length;

        var html = '<p class="quiz-question">' +
            question.text + '</p>';

        html += '<div class="quiz-options">';

        for (var i = 0; i < question.answers.length; i++) {
            html +=
                '<button class="quiz-option" type="button" data-answer="' +
                i + '">' + question.answers[i] + '</button>';
        }

        html += '</div><p class="quiz-feedback" id="answer-feedback"></p>';

        place.innerHTML = html;

        var buttons = place.querySelectorAll(".quiz-option");

        for (var j = 0; j < buttons.length; j++) {
            buttons[j].addEventListener("click", checkAnswer);
        }
    }


    function checkAnswer() {
        var chosen = Number(this.getAttribute("data-answer"));
        var right = questions[number].right;

        var buttons = place.querySelectorAll(".quiz-option");
        var feedback = place.querySelector("#answer-feedback");


        for (var i = 0; i < buttons.length; i++) {
            buttons[i].disabled = true;
        }

        if (chosen === right) {
            score++;

            this.classList.add("correct");
            feedback.textContent = text.correct;
        } else {
            this.classList.add("wrong");
            buttons[right].classList.add("correct");

            feedback.textContent = text.wrong;
        }


        var next = document.createElement("button");

        next.className = "button";
        next.type = "button";

        if (number === questions.length - 1) {
            next.textContent = text.result;
        } else {
            next.textContent = text.next;
        }

        next.addEventListener("click", function () {
            number++;

            if (number < questions.length) {
                showQuestion();
            } else {
                showResult();
            }
        });

        place.appendChild(next);
    }


    function showResult() {
        progress.textContent = text.completed;

        place.innerHTML =
            '<div class="quiz-result">' +
            '<h3>' + text.yourResult + ' ' +
            score + ' ' + text.of + ' ' +
            questions.length + '</h3>' +
            '<button class="button" id="restart-quiz" type="button">' +
            text.restart + '</button>' +
            '</div>';

        if (score === questions.length && jsConfetti) {
            jsConfetti.addConfetti({
                confettiNumber: 200,
                confettiRadius: 6,
                confettiColors: [
                    '#c23b22',
                    '#8ca66d',
                    '#d6a64f',
                    '#512b24'
                ]
            });
        }

        document.getElementById("restart-quiz").addEventListener("click", function () {
            number = 0;
            score = 0;

            showQuestion();
        });
    }

    showQuestion();
}


function startFeedback() {
    var form = document.getElementById("feedback-form");
    var status = document.getElementById("feedback-status");

    if (!form || !status) {
        return;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (form.checkValidity() === false) {
            alert("Заполните все поля правильно.");
            return;
        }

        status.textContent = "Спасибо! Форма заполнена.";
        form.reset();
    });
}
