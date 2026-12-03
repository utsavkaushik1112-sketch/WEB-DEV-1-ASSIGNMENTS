// 1. Quiz Questions Array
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
    question: "Which language is primarily used for web page structure?",
    answer: "html"
  },
  {
    question: "What keyword is used to declare a constant variable in JavaScript?",
    answer: "const"
  }
];

// 2. Function to Run the Quiz
function runQuiz() {
  // 3. Score Initialization
  let score = 0;

  // 4. Loop Through Questions
  for (let i = 0; i < quizQuestions.length; i++) {
    // 5. Prompt for User Input
    const userAnswer = prompt(quizQuestions[i].question);

    // Handle if the user clicks "Cancel"
    if (userAnswer === null) {
      alert(`Quiz cancelled. Your score so far is ${score} out of ${quizQuestions.length}.`);
      return; 
    }

    // 6. Normalize the Input
    const formattedUserAnswer = userAnswer.toLowerCase().trim();
    const formattedCorrectAnswer = quizQuestions[i].answer.toLowerCase().trim();

    // 7. Check the Answer & 8. Provide Immediate Feedback
    if (formattedUserAnswer === formattedCorrectAnswer) {
      score++;
      alert("Correct!");
    } else {
      alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  // 9. Display the Final Score
  alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}.`);
}

// Start the quiz
runQuiz();
