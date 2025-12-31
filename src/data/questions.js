const questions = [
  {
    question: "What is the main purpose of useState hook in React?",
    options: [
      { text: "To manage state in functional components", correct: true },
      { text: "To handle side effects", correct: false },
      { text: "To optimize performance", correct: false },
      { text: "To create custom hooks", correct: false }
    ]
  },
  {
    question: "Which method updates state in React functional components?",
    options: [
      { text: "setState()", correct: false },
      { text: "this.setState()", correct: false },
      { text: "State setter from useState", correct: true },
      { text: "updateState()", correct: false }
    ]
  },
  {
    question: "What does 'key' prop do in React lists?",
    options: [
      { text: "Styles list items", correct: false },
      { text: "Helps React identify changed items", correct: true },
      { text: "Sets list index", correct: false },
      { text: "Makes items clickable", correct: false }
    ]
  },
  {
    question: "What is useEffect hook used for?",
    options: [
      { text: "State management", correct: false },
      { text: "Handling side effects & API calls", correct: true },
      { text: "Conditional rendering", correct: false },
      { text: "Form validation", correct: false }
    ]
  },
  {
    question: "In JS, === operator compares?",
    options: [
      { text: "Values only", correct: false },
      { text: "Values AND data types", correct: true },
      { text: "Strings only", correct: false },
      { text: "Objects only", correct: false }
    ]
  },
  {
    question: "Prevent default form submission?",
    options: [
      { text: "e.stopPropagation()", correct: false },
      { text: "e.preventDefault()", correct: true },
      { text: "return false", correct: false },
      { text: "form.stop()", correct: false }
    ]
  },
  {
    question: "Purpose of React Fragment?",
    options: [
      { text: "Add animation", correct: false },
      { text: "Group elements without extra DOM node", correct: true },
      { text: "Create reusable components", correct: false },
      { text: "Handle routing", correct: false }
    ]
  },
  {
    question: "Lifecycle method after component updates?",
    options: [
      { text: "componentDidMount", correct: false },
      { text: "useEffect([])", correct: false },
      { text: "componentDidUpdate", correct: true },
      { text: "componentWillMount", correct: false }
    ]
  },
  {
    question: "Conditional rendering in React?",
    options: [
      { text: "if(condition) {}", correct: false },
      { text: "{condition && <Comp/>}", correct: true },
      { text: "switch(condition)", correct: false },
      { text: "*ngIf", correct: false }
    ]
  },
  {
    question: "localStorage.getItem() returns?",
    options: [
      { text: "Object", correct: false },
      { text: "Array", correct: false },
      { text: "String", correct: true },
      { text: "Boolean", correct: false }
    ]
  }
];

export default questions;