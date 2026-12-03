// Prompt Quizzer - A Quiz Game

// Array containing quiz questions and their correct answers
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Which language is used to create interactive web pages?",
        answer: "javascript"
    },
    {
        question: "Which keyword is used to declare a constant in JavaScript?",
        answer: "const"
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        answer: "a"
    },
    {
        question: "What does CSS stand for?",
        answer: "cascading style sheets"
    }
];

// Function to run the quiz
function runQuiz() {
    let score = 0; // Initialize the score

    // Loop through every question in the array
    for (let i = 0; i < quizQuestions.length; i++) {
        // Ask the current question and take the user's answer
        const userInput = prompt(
            `Question ${i + 1} of ${quizQuestions.length}\n\n${quizQuestions[i].question}`
        );

        // Stop the quiz if the user presses Cancel
        if (userInput === null) {
            alert(`Quiz cancelled.\nYour score so far: ${score} out of ${i}`);
            return;
        }

        // Convert the answer to lowercase and remove extra spaces
        const userAnswer = userInput.toLowerCase().trim();

        // Compare the user's answer with the correct answer
        if (userAnswer === quizQuestions[i].answer) {
            score++; // Increase score for a correct answer
            alert("Correct answer! Well done.");
        } else {
            alert(`Incorrect answer.\nCorrect answer: ${quizQuestions[i].answer}`);
        }
    }

    // Display the final score after all questions
    alert(`Quiz completed!\nYour final score is ${score} out of ${quizQuestions.length}.`);
}

// Start the quiz
runQuiz();
