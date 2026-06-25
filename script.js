const moodButton = document.querySelector("#btn-mood");
const moods = [
  "😴 Хочу спати...",
  "🍝 Дайте лазанью!",
  "😤 Ненавиджу понеділки.",
  "💅 Режим енергозбереження.",
  "🐶 Оді знову набридає.",
];
const moodDisplay = document.getElementById("mood-display");
moodButton.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * moods.length);
  const randomMood = moods[randomIndex];
  moodDisplay.textContent = randomMood;
});
const inputField = document.getElementById("chat-input");
const chatWindow = document.querySelector(".chat-window");
// inputField.addEventListener('input', (event) => {
//     const userInput = inputField.value;
//     chatWindow.textContent = userInput;
//     });
const btnSend = document.querySelector(".btn-send");
const randomReplies = [
  "Гм. Цікаво. Ні.",
  "zzz...",
  "Мені ліньки про це думати.",
  "Поговоримо про це після порції лазаньї.",
  "Я б відповів, але вже почалися вихідні.",
  "Я ненавиджу понеділки і цей пристрій.",
  "Будь ласка, залиш повідомлення після звуку хропіння.",
  "Моя відповідь: мяу. А тепер дай поспати.",
  "Запитай у Одді, він дурніший — йому й думати.",
  "Світ почекає. Я зайнятий нічим.",
  "Я не ледачий, я просто в режимі енергозбереження."
];
 const replies = {
      "привіт": "Відстань, я сплю.",
      "лазанья": "О, це я люблю! Давай сюди.",
      "робота": "Я лінивий кіт, яка робота?",
      "оді": "Тільки не нагадуй про цього дурного пса."
    };
btnSend.addEventListener("click", () => {
  const userInput = inputField.value;
  // chatWindow.textContent = userInput;
  // inputField.value = ''; // Clear the input field after sending
  chatWindow.innerHTML += `<div class="user-message">${userInput}</div>`; // Add user message to chat window
      const randomIndex = Math.floor(Math.random() * randomReplies.length);
  const randomReply = randomReplies[randomIndex];
  let botReply;
  if (replies[userInput.toLowerCase()]) {
    botReply = replies[userInput.toLowerCase()];
  } else if  (userInput.toLowerCase().includes("привіт")) {
    botReply = replies["привіт"];
    
  }else if  (userInput.toLowerCase().includes("оді")) {
    botReply = replies["оді"];}
    else if  (userInput.toLowerCase().includes("лазанья")) {
    botReply = replies["лазанья"];}
    else if  (userInput.toLowerCase().includes("робота")) {
    botReply = replies["робота"];}
    else {
    botReply = randomReply;
  }
  setTimeout(() => {
    chatWindow.innerHTML += `<div class="g-message">${botReply}</div>`; // Add user message to chat window
  }, 3000); // Simulate delay for bot response
  inputField.value = ''; // Clear the input field after sending
});
