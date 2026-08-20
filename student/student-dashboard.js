/* =====================================================
   SIDEBAR
===================================================== */

function toggleSidebar() {

    document
        .getElementById("sidebar")
        .classList.toggle("show");

}


/* =====================================================
   QUIZ DATA
===================================================== */

const quizData = {

    1: {

        subjects: [

            {
                name: "Programming Fundamentals",
                icon: "bi-code-slash",
                description: "C / C++ Programming"
            },

            {
                name: "Engineering Mathematics-I",
                icon: "bi-calculator",
                description: "Mathematics"
            },

            {
                name: "Physics",
                icon: "bi-lightning-charge",
                description: "Engineering Physics"
            },

            {
                name: "Basic Electrical Engineering",
                icon: "bi-lightning",
                description: "Electrical Engineering"
            }

        ]

    },


    2: {

        subjects: [

            {
                name: "Data Structures",
                icon: "bi-diagram-3",
                description: "DS & Algorithms"
            },

            {
                name: "Discrete Mathematics",
                icon: "bi-grid-3x3",
                description: "Mathematics"
            },

            {
                name: "Digital Logic",
                icon: "bi-cpu",
                description: "Digital Electronics"
            },

            {
                name: "Object Oriented Programming",
                icon: "bi-braces",
                description: "Java / C++"
            }

        ]

    },


    3: {

        subjects: [

            {
                name: "Database Management System",
                icon: "bi-database",
                description: "DBMS"
            },

            {
                name: "Operating Systems",
                icon: "bi-pc-display",
                description: "OS Concepts"
            },

            {
                name: "Computer Networks",
                icon: "bi-diagram-2",
                description: "Networking"
            },

            {
                name: "Software Engineering",
                icon: "bi-kanban",
                description: "Software Development"
            }

        ]

    },


    4: {

        subjects: [

            {
                name: "Artificial Intelligence",
                icon: "bi-robot",
                description: "AI Concepts"
            },

            {
                name: "Machine Learning",
                icon: "bi-bar-chart-line",
                description: "ML Algorithms"
            },

            {
                name: "Web Technology",
                icon: "bi-globe",
                description: "Web Development"
            },

            {
                name: "Compiler Design",
                icon: "bi-code-square",
                description: "Compiler"
            }

        ]

    }

};


/* =====================================================
   QUIZ PAPERS
===================================================== */

const quizPapers = [

    {
        id: 1,

        title: "Quiz Paper - 01",

        type: "MCQ",

        questions: 10,

        duration: "15 Min",

        difficulty: "Easy"
    },


    {
        id: 2,

        title: "Quiz Paper - 02",

        type: "Mixed",

        questions: 15,

        duration: "20 Min",

        difficulty: "Medium"
    },


    {
        id: 3,

        title: "Quiz Paper - 03",

        type: "Advanced",

        questions: 20,

        duration: "30 Min",

        difficulty: "Hard"
    }

];


/* =====================================================
   QUESTIONS
===================================================== */

const questions = [

    {
        type: "mcq",

        question:
            "Which data structure follows the LIFO principle?",

        options: [

            "Queue",

            "Stack",

            "Linked List",

            "Tree"

        ],

        answer: 1
    },


    {
        type: "multiple",

        question:
            "Which of the following are programming languages?",

        options: [

            "Java",

            "Python",

            "HTML",

            "C++"

        ],

        answer: [0, 1, 3]
    },


    {
        type: "fill",

        question:
            "The process of finding and correcting errors in a program is called ______.",

        answer: "debugging"
    },


    {
        type: "mcq",

        question:
            "Which algorithm is commonly used to find the shortest path?",

        options: [

            "Dijkstra's Algorithm",

            "Bubble Sort",

            "Binary Search",

            "Selection Sort"

        ],

        answer: 0
    },


    {
        type: "multiple",

        question:
            "Which of the following are operating systems?",

        options: [

            "Linux",

            "Windows",

            "Oracle",

            "macOS"

        ],

        answer: [0, 1, 3]
    }

];


/* =====================================================
   VARIABLES
===================================================== */

let selectedSemester = null;

let selectedSubject = null;

let currentQuestion = 0;

let userAnswers = [];

let timerInterval;

let timeRemaining = 900;


/* =====================================================
   SELECT SEMESTER
===================================================== */

function selectSemester(semester, element) {

    selectedSemester = semester;


    document
        .querySelectorAll(".semester-btn")
        .forEach(btn => {

            btn.classList.remove("selected");

        });


    element.classList.add("selected");


    const subjectSection =
        document.getElementById("subjectSection");

    subjectSection.classList.remove("hidden-section");


    document.getElementById("semesterText").innerText =
        `Subjects available for Semester ${semester}`;


    document.getElementById("currentStep").innerText = "2";


    loadSubjects(semester);


    subjectSection.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}


/* =====================================================
   LOAD SUBJECTS
===================================================== */

function loadSubjects(semester) {

    const grid =
        document.getElementById("subjectGrid");

    grid.innerHTML = "";


    const data =
        quizData[semester];


    if (!data) {

        grid.innerHTML = `
            <div class="alert alert-info">
                Subjects for this semester will be
                available soon.
            </div>
        `;

        return;
    }


    data.subjects.forEach((subject, index) => {

        const card =
            document.createElement("div");


        card.className =
            "subject-card";


        card.innerHTML = `

            <div class="subject-icon">

                <i class="bi ${subject.icon}"></i>

            </div>

            <h5>
                ${subject.name}
            </h5>

            <p>
                ${subject.description}
            </p>

        `;


        card.onclick = function () {

            selectSubject(
                subject.name,
                card
            );

        };


        grid.appendChild(card);

    });

}


/* =====================================================
   SELECT SUBJECT
===================================================== */

function selectSubject(subject, element) {

    selectedSubject = subject;


    document
        .querySelectorAll(".subject-card")
        .forEach(card => {

            card.classList.remove("selected");

        });


    element.classList.add("selected");


    document.getElementById("subjectText").innerText =
        `${subject} — Select a quiz paper`;


    document
        .getElementById("quizSection")
        .classList.remove("hidden-section");


    document.getElementById("currentStep").innerText = "3";


    loadQuizPapers();


    document
        .getElementById("quizSection")
        .scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

}


/* =====================================================
   LOAD QUIZ PAPERS
===================================================== */

function loadQuizPapers() {

    const grid =
        document.getElementById("quizGrid");


    grid.innerHTML = "";


    quizPapers.forEach(quiz => {

        const card =
            document.createElement("div");


        card.className =
            "quiz-card";


        card.innerHTML = `

            <span class="quiz-tag">

                ${quiz.type}

            </span>


            <h5>

                ${quiz.title}

            </h5>


            <p>

                Test your knowledge of
                ${selectedSubject}.

            </p>


            <div class="quiz-meta">

                <span>

                    <i class="bi bi-question-circle"></i>

                    ${quiz.questions} Questions

                </span>


                <span>

                    <i class="bi bi-clock"></i>

                    ${quiz.duration}

                </span>

            </div>


            <button
                class="start-quiz-btn"
                onclick="startQuiz()">

                Start Quiz

                <i class="bi bi-arrow-right"></i>

            </button>

        `;


        grid.appendChild(card);

    });

}


/* =====================================================
   START QUIZ
===================================================== */

function startQuiz() {

    currentQuestion = 0;

    userAnswers = [];

    timeRemaining = 900;


    document
        .getElementById("quizSection")
        .classList.add("hidden-section");


    document
        .getElementById("questionSection")
        .classList.remove("hidden-section");


    document.getElementById("quizTitle").innerText =
        `${selectedSubject} Quiz`;


    startTimer();


    renderQuestion();


    document
        .getElementById("questionSection")
        .scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

}


/* =====================================================
   TIMER
===================================================== */

function startTimer() {

    clearInterval(timerInterval);


    timerInterval =
        setInterval(() => {

            let minutes =
                Math.floor(
                    timeRemaining / 60
                );

            let seconds =
                timeRemaining % 60;


            document.getElementById("timer")
                .innerText =
                `${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;


            if (timeRemaining <= 0) {

                clearInterval(timerInterval);

                finishQuiz();

            }


            timeRemaining--;

        }, 1000);

}


/* =====================================================
   RENDER QUESTION
===================================================== */

function renderQuestion() {

    const question =
        questions[currentQuestion];


    const card =
        document.getElementById("questionCard");


    document.getElementById("questionNumber")
        .innerText =
        currentQuestion + 1;


    document.getElementById("totalQuestions")
        .innerText =
        questions.length;


    const percentage =
        Math.round(
            ((currentQuestion + 1) /
                questions.length) * 100
        );


    document.getElementById("quizProgress")
        .style.width =
        percentage + "%";


    document.getElementById("progressPercent")
        .innerText =
        percentage + "%";


    let html = "";


    if (question.type === "mcq") {

        html = `

            <span class="question-type">

                <i class="bi bi-ui-radios"></i>

                Multiple Choice

            </span>


            <h2 class="question-title">

                ${question.question}

            </h2>


            <div class="option-list">

                ${question.options.map((option,index) => `

                    <label
                        class="option
                        ${userAnswers[currentQuestion] === index ? "selected" : ""}">

                        <input
                            type="radio"
                            name="question"
                            value="${index}"
                            ${userAnswers[currentQuestion] === index ? "checked" : ""}>

                        <span>

                            ${option}

                        </span>

                    </label>

                `).join("")}

            </div>

        `;

    }


    if (question.type === "multiple") {

        let saved =
            userAnswers[currentQuestion] || [];


        html = `

            <span class="question-type">

                <i class="bi bi-check2-square"></i>

                Multiple Answers

            </span>


            <h2 class="question-title">

                ${question.question}

            </h2>


            <div class="option-list">

                ${question.options.map((option,index) => `

                    <label
                        class="option
                        ${saved.includes(index) ? "selected" : ""}">

                        <input
                            type="checkbox"
                            value="${index}"
                            ${saved.includes(index) ? "checked" : ""}>

                        <span>

                            ${option}

                        </span>

                    </label>

                `).join("")}

            </div>

        `;

    }


    if (question.type === "fill") {

        html = `

            <span class="question-type">

                <i class="bi bi-pencil-square"></i>

                Fill in the Blank

            </span>


            <h2 class="question-title">

                ${question.question}

            </h2>


            <input
                type="text"
                class="fill-input"
                id="fillAnswer"
                placeholder="Type your answer here..."
                value="${userAnswers[currentQuestion] || ""}">

        `;

    }


    card.innerHTML = html;


    attachOptionEvents();


    document.getElementById("prevBtn")
        .disabled =
        currentQuestion === 0;


    const nextBtn =
        document.getElementById("nextBtn");


    nextBtn.innerHTML =
        currentQuestion === questions.length - 1

            ? `Submit Quiz <i class="bi bi-check-lg"></i>`

            : `Next <i class="bi bi-arrow-right"></i>`;

}


/* =====================================================
   OPTION EVENTS
===================================================== */

function attachOptionEvents() {

    const question =
        questions[currentQuestion];


    if (
        question.type === "mcq" ||
        question.type === "multiple"
    ) {

        const options =
            document.querySelectorAll(
                ".option"
            );


        options.forEach(option => {

            option.addEventListener(
                "click",
                function () {

                    const input =
                        this.querySelector("input");


                    if (question.type === "mcq") {

                        document
                            .querySelectorAll(".option")
                            .forEach(o =>
                                o.classList.remove(
                                    "selected"
                                )
                            );


                        input.checked = true;


                        this.classList.add(
                            "selected"
                        );


                        userAnswers[currentQuestion] =
                            Number(input.value);

                    }


                    if (question.type === "multiple") {

                        let selected =
                            userAnswers[currentQuestion] || [];


                        const value =
                            Number(input.value);


                        if (input.checked) {

                            if (!selected.includes(value)) {

                                selected.push(value);

                            }

                        } else {

                            selected =
                                selected.filter(
                                    x => x !== value
                                );

                        }


                        userAnswers[currentQuestion] =
                            selected;


                        this.classList.toggle(
                            "selected",
                            input.checked
                        );

                    }

                }
            );

        });

    }


    if (question.type === "fill") {

        const input =
            document.getElementById(
                "fillAnswer"
            );


        input.addEventListener(
            "input",
            function () {

                userAnswers[currentQuestion] =
                    this.value;

            }
        );

    }

}


/* =====================================================
   NEXT QUESTION
===================================================== */

function nextQuestion() {

    saveCurrentAnswer();


    if (
        currentQuestion <
        questions.length - 1
    ) {

        currentQuestion++;

        renderQuestion();

    } else {

        finishQuiz();

    }

}


/* =====================================================
   SAVE CURRENT ANSWER
===================================================== */

function saveCurrentAnswer() {

    const question =
        questions[currentQuestion];


    if (question.type === "fill") {

        const input =
            document.getElementById(
                "fillAnswer"
            );


        if (input) {

            userAnswers[currentQuestion] =
                input.value;

        }

    }

}


/* =====================================================
   PREVIOUS
===================================================== */

function previousQuestion() {

    saveCurrentAnswer();


    if (currentQuestion > 0) {

        currentQuestion--;

        renderQuestion();

    }

}


/* =====================================================
   FINISH QUIZ
===================================================== */

function finishQuiz() {

    clearInterval(timerInterval);


    let correct = 0;


    questions.forEach(
        (question,index) => {

            const answer =
                userAnswers[index];


            if (question.type === "mcq") {

                if (
                    answer ===
                    question.answer
                ) {

                    correct++;

                }

            }


            if (question.type === "multiple") {

                if (
                    Array.isArray(answer) &&
                    JSON.stringify(
                        [...answer].sort()
                    ) ===
                    JSON.stringify(
                        [...question.answer].sort()
                    )
                ) {

                    correct++;

                }

            }


            if (question.type === "fill") {

                if (
                    answer &&
                    answer.trim()
                        .toLowerCase() ===
                    question.answer
                ) {

                    correct++;

                }

            }

        }
    );


    const percentage =
        Math.round(
            (correct / questions.length) *
            100
        );


    document.getElementById("finalScore")
        .innerText =
        percentage + "%";


    document.getElementById("correctAnswers")
        .innerText =
        correct;


    document.getElementById("wrongAnswers")
        .innerText =
        questions.length - correct;


    document
        .getElementById("questionSection")
        .classList.add("hidden-section");


    document
        .getElementById("resultSection")
        .classList.remove("hidden-section");


    document
        .getElementById("resultSection")
        .scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

}


/* =====================================================
   RESTART
===================================================== */

function restartQuiz() {

    currentQuestion = 0;

    userAnswers = [];


    document
        .getElementById("resultSection")
        .classList.add("hidden-section");


    document
        .getElementById("quizSection")
        .classList.remove("hidden-section");


    document
        .getElementById("currentStep")
        .innerText = "3";


    loadQuizPapers();


    document
        .getElementById("quizSection")
        .scrollIntoView({

            behavior: "smooth"

        });

}