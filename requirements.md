# Requirements

## Functional Requirements

### Basic Features

#### Game Initialization

- The system shall generate a random lucky number at the start of each game.
- The player shall be able to start a new game at any time.
- The player shall be able to select a difficulty level before the game begins.

#### Player Input

- The player shall be able to enter a numerical guess.
- The system shall validate that the input is a valid number within the selected range.
- Invalid input shall display an error message without counting as an attempt.

#### Guess Evaluation

- The system shall compare the player's guess to the lucky number.
- The system shall provide feedback indicating whether the guess is:
  - Too high
  - Too low
  - Correct

### Enhanced Features

#### Limited Attempts

- Each difficulty level shall provide a limited number of attempts.
- The system shall decrease the remaining attempts after each incorrect guess.
- The game shall end when the player has no remaining attempts.

#### Score Tracking

- The system shall calculate and display the player's score.
- The score shall decrease after incorrect guesses.
- The final score shall be displayed when the game ends.

#### Hint System

- The player shall be able to request a hint during gameplay.
- The system shall provide a clue without revealing the lucky number.
- Using a hint shall reduce the player's score.

#### Guess History

- The system shall display all previous guesses made during the current game.
- Previous guesses shall remain visible until a new game begins.

### Advanced Features

#### Difficulty Levels

- The system shall provide three difficulty levels:
  - **Easy** — Smaller number range with more attempts.
  - **Medium** — Moderate number range with fewer attempts.
  - **Hard** — Larger number range with the fewest attempts.

#### Leaderboard

- The player shall be able to enter a name after completing a game.
- The system shall save player names and scores using the browser's Local Storage.
- The system shall sort the leaderboard by highest score.
- The leaderboard shall persist between browser sessions.

#### Game Completion

- The player shall win by correctly guessing the lucky number.
- The player shall lose when all attempts have been used.
- The system shall display an appropriate win or loss message.
- The player shall be able to start a new game after the game ends.

---

## Non-Functional Requirements

### Performance

- The application shall respond to user input without noticeable delay.

### Usability

- The interface shall be simple and intuitive.
- Feedback messages shall be clear and easy to understand.

### Responsiveness

- The application shall display correctly on desktop, tablet, and mobile devices.

### Compatibility

- The application shall function in modern browsers that support HTML5, CSS3, and JavaScript.

### Maintainability

- The project shall separate HTML, CSS, and JavaScript into individual files.
- The source code shall be organized and consistently formatted.

---

## Technologies

- HTML5
- CSS3
- JavaScript (ES6)
- Browser Local Storage
- Git & GitHub