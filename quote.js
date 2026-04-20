const quotes=[
  "Believe you can and you're halfway there.",
  "Every day is a fresh start.",
  "You are stronger than you think.",
  "Dream big and dare to fail.",
  "Happiness is a choice you make.",
  "Stay positive, work hard, make it happen.",
  "Your only limit is your mind.",
  "Good things take time.",
  "Be yourself; everyone else is already taken.",
  "Success is the sum of small efforts repeated daily.",
  "You are capable of amazing things.",
  "Difficult roads often lead to beautiful destinations.",
  "Start where you are. Use what you have. Do what you can.",
  "Keep going. Everything you need will come to you.",
  "Believe in yourself and all that you are.",
  "Positive thoughts create positive results.",
  "Do something today that your future self will thank you for.",
  "You are enough just as you are.",
  "Great things never come from comfort zones.",
  "Turn your dreams into plans."

]; 
function generateQuote(){

  const text=document.getElementById("quote");
  
  const index = Math.floor(Math.random()*quotes.length)
  text.textContent=quotes[index];
}

document.addEventListener("keydown",function(event){
  generateQuote();
})


// const btn = document.getElementById("b");
//     btn.addEventListener('click', function generateQuote(){

//     const text=document.getElementById("quote");
//     // console.log(text);
//     const index = Math.floor(Math.random()*quotes.length)
//     text.textContent=quotes[index];
// });