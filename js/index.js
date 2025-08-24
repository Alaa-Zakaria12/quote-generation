var quotes = [
    `"The people who are crazy enough to think they can change the world are the ones who do.— Steve Jobs"`,
    `"It does not matter how slowly you go as long as you do not stop."`,
    `"It always seems impossible until it's done.-Nelson Mandela"`,
    `"Success is not final, failure is not fatal: It is the courage to continue that counts.— Winston Churchill"`,
    `"You are never too old to set another goal or to dream a new dream.— C.S. Lewis"`,
    `"Believe you can and you're halfway there.— Theodore Roosevelt"`,
    `"What you get by achieving your goals is not as important as what you become by achieving your goals.— Zig Ziglar"`,
    `"The future belongs to those who believe in the beauty of their dreams.— Eleanor Roosevelt"`,
    `"The only way to do great work is to love what you do.— Steve Jobs"`,
    `"Don't watch the clock; do what it does. Keep going.— Sam Levenson"`,
    `"Keep your face always toward the sunshine—and shadows will fall behind you.— Walt Whitman"`,
    `"The best way to predict the future is to create it.— Peter Drucker"`,
    `"You miss 100% of the shots you don't take.— Wayne Gretzky"`,
    `"The only limit to our realization of tomorrow will be our doubts of today.— Franklin D. Roosevelt"`,
    `"The harder the conflict, the greater the triumph.— George Washington"`,
];

var currentIndex = -1;

function showQuote() {
  var randomIndex;

  do {
    randomIndex = Math.floor(Math.random() * quotes.length);
  } while (randomIndex === currentIndex);

  currentIndex = randomIndex;
  var randomQuote = quotes[randomIndex];

  document.getElementById("quote").innerText = randomQuote;
}
