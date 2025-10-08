const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function showMenu() {
  console.log(`
Welcome to the Number Guessing Game!
I'm thinking of a number between 1 and 100.
You have 5 chances to guess the correct number. 
 `);
}
function level() {
  console.log(`
Please select the difficulty level:
1. Easy (10 chances)
2. Medium (5 chances)
3. Hard (3 chances)
    `);
  rl.question("Please enter your choice: ", (input) => {
    if (input === "1") {
      easy();
    } else if (input === "2") {
      medium();
    } else if (input === "3") {
      hard();
    } else {
      console.log("choose a number between 1 to 3");
      rl.close();
    }
  });
}
function easy() {
  const randomNumber = Math.floor(Math.random() * 100) + 1;
  let attempt = 0;
  let maxAttempt = 10;
  console.log(`
Great! You have selected the easy difficulty level.
Let's start the game!
    `);
  function askQuestion() {
    rl.question("Enter your guess ", (guess) => {
      guess = parseInt(guess);
      attempt++;
      if (guess > randomNumber) {
        console.log(`Incorrect! the number is less than ${guess} `);
        if (attempt < maxAttempt) {
          askQuestion();
        } else {
          console.log(
            `Sorry you have used all ${maxAttempt} attempts.The correct number was ${randomNumber}`
          );
          rl.close();
        }
      } else if (guess < randomNumber) {
        console.log(`Incorrect! the number is greater than ${guess} `);
        if (attempt < maxAttempt) {
          askQuestion();
        } else {
          console.log(
            `Sorry you have used all ${maxAttempt} attempts.The correct number was ${randomNumber}`
          );
          rl.close();
        }
      } else {
        console.log(
          `Congratulations! You guessed the correct number in ${attempt} attempts.`
        );
        rl.close();
      }
    });
  }
  //

  askQuestion();
}
function medium() {
  const randomNumber = Math.floor(Math.random() * 100) + 1;
  console.log(randomNumber);
  let attempt = 0;
  let maxAttempt = 5;
  console.log(`
Great! You have selected the Medium difficulty level.
Let's start the game!
    `);
  function askQuestion() {
    rl.question("Enter your guess ", (guess) => {
      guess = parseInt(guess);
      attempt++;
      if (guess > randomNumber) {
        console.log(`Incorrect! the number is less than ${guess} `);
        if (attempt < maxAttempt) {
          askQuestion();
        } else {
          console.log(
            `Sorry you have used all ${maxAttempt} attempts.The correct number was ${randomNumber}`
          );
          rl.close();
        }
      } else if (guess < randomNumber) {
        console.log(`Incorrect! the number is greater than ${guess} `);
        if (attempt < maxAttempt) {
          askQuestion();
        } else {
          console.log(
            `Sorry you have used all ${maxAttempt} attempts.The correct number was ${randomNumber}`
          );
          rl.close();
        }
      } else {
        console.log(
          `Congratulations! You guessed the correct number in ${attempt} attempts.`
        );
        rl.close();
      }
    });
  }
  //

  askQuestion();
}
function hard() {
  const randomNumber = Math.floor(Math.random() * 100) + 1;
  console.log(randomNumber);
  let attempt = 0;
  let maxAttempt = 3;
  console.log(`
Great! You have selected the hard difficulty level.
Let's start the game!
    `);
  function askQuestion() {
    rl.question("Enter your guess ", (guess) => {
      guess = parseInt(guess);
      attempt++;
      if (guess > randomNumber) {
        console.log(`Incorrect! the number is less than ${guess} `);
        if (attempt < maxAttempt) {
          askQuestion();
        } else {
          console.log(
            `Sorry you have used all ${maxAttempt} attempts.The correct number was ${randomNumber}`
          );
          rl.close();
        }
      } else if (guess < randomNumber) {
        console.log(`Incorrect! the number is greater than ${guess} `);
        if (attempt < maxAttempt) {
          askQuestion();
        } else {
          console.log(
            `Sorry you have used all ${maxAttempt} attempts.The correct number was ${randomNumber}`
          );
          rl.close();
        }
      } else {
        console.log(
          `Congratulations! You guessed the correct number in ${attempt} attempts.`
        );
        rl.close();
      }
    });
  }
  //

  askQuestion();
}
showMenu();
level();
