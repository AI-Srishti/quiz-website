/* =====================================================
   SIDEBAR
===================================================== */

const menuBtn =
    document.getElementById("menuBtn");

const sidebar =
    document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {

    sidebar.classList.toggle("show");

});


/* Close sidebar after clicking menu */

document.querySelectorAll(".menu-link")
    .forEach(link => {

        link.addEventListener("click", () => {

            if (window.innerWidth <= 768) {

                sidebar.classList.remove("show");

            }

        });

    });


/* =====================================================
   QUESTION TYPE
===================================================== */

let currentQuestionType = "mcq";

const questionTypes =
    document.querySelectorAll(".question-type");

const mcqOptions =
    document.getElementById("mcqOptions");

const blankAnswer =
    document.getElementById("blankAnswer");


questionTypes.forEach(button => {

    button.addEventListener("click", () => {

        questionTypes.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentQuestionType =
            button.dataset.type;

        updateQuestionType();

    });

});


function updateQuestionType() {

    if (currentQuestionType === "blank") {

        mcqOptions.classList.add("d-none");

        blankAnswer.classList.remove("d-none");

    }

    else {

        mcqOptions.classList.remove("d-none");

        blankAnswer.classList.add("d-none");


        if (currentQuestionType === "multiple") {

            document
                .querySelectorAll(
                    'input[name="correctAnswer"]'
                )
                .forEach(input => {

                    input.type = "checkbox";

                    input.name =
                        "multipleAnswer";

                });

        }

        else {

            document
                .querySelectorAll(
                    'input[name="multipleAnswer"]'
                )
                .forEach(input => {

                    input.type = "radio";

                    input.name =
                        "correctAnswer";

                });

        }

    }

}


/* =====================================================
   QUESTIONS
===================================================== */

let questions = [];

const addQuestion =
    document.getElementById("addQuestion");

const questionText =
    document.getElementById("questionText");

const marks =
    document.getElementById("marks");

const blankInput =
    document.getElementById("blankInput");

const questionsList =
    document.getElementById("questionsList");

const questionCount =
    document.getElementById("questionCount");


addQuestion.addEventListener("click", () => {

    const text =
        questionText.value.trim();


    if (!text) {

        alert("Please enter the question.");

        questionText.focus();

        return;

    }


    let question = {

        id: Date.now(),

        type: currentQuestionType,

        text: text,

        marks: parseInt(marks.value) || 1,

        options: [],

        answer: []

    };


    /* MCQ / MULTIPLE */

    if (
        currentQuestionType === "mcq" ||
        currentQuestionType === "multiple"
    ) {

        const optionInputs =
            document.querySelectorAll(".option-input");


        optionInputs.forEach((input, index) => {

            const value =
                input.value.trim();


            if (value) {

                question.options.push({

                    label:
                        String.fromCharCode(65 + index),

                    text: value

                });

            }

        });


        if (question.options.length < 2) {

            alert(
                "Please enter at least two options."
            );

            return;

        }


        const selected =
            document.querySelectorAll(
                'input[name="correctAnswer"]:checked, input[name="multipleAnswer"]:checked'
            );


        selected.forEach(input => {

            question.answer.push(
                input.value
            );

        });


        if (question.answer.length === 0) {

            alert(
                "Please select the correct answer."
            );

            return;

        }

    }


    /* FILL BLANK */

    if (
        currentQuestionType === "blank"
    ) {

        const answer =
            blankInput.value.trim();


        if (!answer) {

            alert(
                "Please enter the correct answer."
            );

            return;

        }


        question.answer = [answer];

    }


    questions.push(question);

    renderQuestions();

    clearQuestionForm();

});


/* =====================================================
   RENDER QUESTIONS
===================================================== */

function renderQuestions() {

    questionCount.textContent =
        questions.length;


    if (questions.length === 0) {

        questionsList.innerHTML = `

            <div class="empty-question">

                <i class="bi bi-question-circle"></i>

                <h5>
                    No questions added yet
                </h5>

                <p>
                    Create your first question using the question builder.
                </p>

            </div>

        `;

        return;

    }


    questionsList.innerHTML = "";


    questions.forEach((question, index) => {

        let optionsHTML = "";


        if (
            question.type === "mcq" ||
            question.type === "multiple"
        ) {

            optionsHTML = `

                <div class="question-options">

                    ${question.options.map(option => {

                        const isCorrect =
                            question.answer.includes(
                                option.label
                            );

                        return `

                            <div class="
                                question-option
                                ${isCorrect ? "correct" : ""}
                            ">

                                <strong>
                                    ${option.label}.
                                </strong>

                                ${option.text}

                                ${
                                    isCorrect
                                    ? " ✓"
                                    : ""
                                }

                            </div>

                        `;

                    }).join("")}

                </div>

            `;

        }


        if (
            question.type === "blank"
        ) {

            optionsHTML = `

                <div class="question-option correct mt-3">

                    <strong>
                        Answer:
                    </strong>

                    ${question.answer[0]}

                </div>

            `;

        }


        const typeName =
            question.type === "mcq"
                ? "MCQ"
                : question.type === "multiple"
                    ? "Multiple Answer"
                    : "Fill in Blank";


        questionsList.innerHTML += `

            <div class="question-item">

                <div class="question-item-header">

                    <div class="d-flex align-items-center gap-2">

                        <span class="question-number">

                            ${index + 1}

                        </span>

                        <span class="question-type-badge">

                            ${typeName}

                        </span>

                    </div>


                    <button
                        class="delete-question"
                        onclick="deleteQuestion(${question.id})">

                        <i class="bi bi-trash"></i>

                    </button>

                </div>


                <div class="question-text">

                    ${question.text}

                </div>


                ${optionsHTML}


                <div class="question-item-footer">

                    <span class="question-marks">

                        <i class="bi bi-award"></i>

                        ${question.marks}
                        mark${question.marks > 1 ? "s" : ""}

                    </span>

                </div>

            </div>

        `;

    });

}


/* =====================================================
   DELETE QUESTION
===================================================== */

function deleteQuestion(id) {

    questions =
        questions.filter(
            question => question.id !== id
        );

    renderQuestions();

}


/* =====================================================
   CLEAR FORM
===================================================== */

document
    .getElementById("clearQuestion")
    .addEventListener(
        "click",
        clearQuestionForm
    );


function clearQuestionForm() {

    questionText.value = "";

    blankInput.value = "";

    marks.value = 1;


    document
        .querySelectorAll(".option-input")
        .forEach(input => {

            input.value = "";

        });


    document
        .querySelectorAll(
            'input[name="correctAnswer"], input[name="multipleAnswer"]'
        )
        .forEach(input => {

            input.checked = false;

        });

}


/* =====================================================
   PREVIEW
===================================================== */

const previewButton =
    document.getElementById("previewQuiz");


previewButton.addEventListener(
    "click",
    showPreview
);


function showPreview() {

    if (questions.length === 0) {

        alert(
            "Please add at least one question."
        );

        return;

    }


    const previewContent =
        document.getElementById(
            "previewContent"
        );


    previewContent.innerHTML = `

        <div class="mb-4">

            <h4>
                ${document.getElementById("quizName").value || "Untitled Quiz"}
            </h4>

            <p class="text-muted">

                ${
                    document.getElementById("subject").value
                    || "No Subject"
                }

                •

                ${
                    document.getElementById("semester").value
                    || "-"
                }
                Semester

            </p>

        </div>


        ${questions.map((question, index) => `

            <div class="border rounded p-3 mb-3">

                <strong>

                    Q${index + 1}.
                    ${question.text}

                </strong>

                ${
                    question.options.length
                    ? `
                        <ol class="mt-3">

                            ${question.options.map(option => `

                                <li class="mb-2">

                                    ${option.text}

                                </li>

                            `).join("")}

                        </ol>
                    `
                    : `
                        <div class="mt-3">

                            <input
                                class="form-control"
                                placeholder="Type your answer">

                        </div>
                    `
                }

            </div>

        `).join("")}

    `;


    const modal =
        new bootstrap.Modal(
            document.getElementById(
                "previewModal"
            )
        );

    modal.show();

}


/* =====================================================
   PUBLISH QUIZ
===================================================== */

function publishQuiz() {

    const semester =
        document.getElementById(
            "semester"
        ).value;


    const subject =
        document.getElementById(
            "subject"
        ).value;


    const quizName =
        document.getElementById(
            "quizName"
        ).value;


    if (!semester) {

        alert(
            "Please select a semester."
        );

        return;

    }


    if (!subject) {

        alert(
            "Please select a subject."
        );

        return;

    }


    if (!quizName) {

        alert(
            "Please enter quiz paper name."
        );

        return;

    }


    if (questions.length === 0) {

        alert(
            "Please add questions."
        );

        return;

    }


    alert(
        "Quiz published successfully! 🎉"
    );


    document.getElementById(
        "totalQuizzes"
    ).textContent = 13;


    const modal =
        bootstrap.Modal.getInstance(
            document.getElementById(
                "previewModal"
            )
        );

    modal.hide();

}


/* =====================================================
   SCROLL TO CREATE QUIZ
===================================================== */

function scrollToCreateQuiz() {

    document
        .getElementById("createQuiz")
        .scrollIntoView({

            behavior: "smooth"

        });

}


/* =====================================================
   INITIALIZATION
===================================================== */

renderQuestions();