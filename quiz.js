// Assignment 4: Prompt Quizzer
// Name: Komal | Web Development I Lab

// Questions and answers are stored in an array of objects.
const quizQuestions = [
    {
        question: "Which language is used to structure a web page?",
        answer: "html"
    },
    {
        question: "Which language is used to style a web page?",
        answer: "css"
    },
    {
        question: "Which language adds interactivity to a web page?",
        answer: "javascript"
    },
    {
        question: "Which HTML tag is used for the largest heading?",
        answer: "h1"
    },
    {
        question: "Which keyword is used to declare a variable that can be changed in JavaScript?",
        answer: "let"
    }
];

// This function runs the quiz.
function runQuiz() {
    let score = 0; // Start score from zero.

    // Ask each question one by one.
    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);

        // Convert answer to lowercase and remove extra spaces.
        userAnswer = userAnswer.toLowerCase().trim();

        // Check if the answer is correct.
        if (userAnswer === quizQuestions[i].answer) {
            score = score + 1;
            alert("Correct! Good job. ✨");
        } else {
            alert("Not quite! The correct answer is: " + quizQuestions[i].answer);
        }
    }

    // Show the final score.
    alert("Quiz finished! Your score is " + score + " out of " + quizQuestions.length + ".");
}

// Start the quiz.
runQuiz();
