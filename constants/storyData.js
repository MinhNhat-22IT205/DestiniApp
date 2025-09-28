// app/storyData.js
export const story = {
  start: {
    text: "You are standing in front of a mysterious spaceship. What do you do?",
    choices: [
      { text: "Enter the spaceship", next: "inside" },
      { text: "Walk away", next: "away" }
    ]
  },
  inside: {
    text: "Inside the spaceship, you see an alien staring at you. What do you say?",
    choices: [
      { text: "Greet the alien", next: "greet" },
      { text: "Run away", next: "run" }
    ]
  },
  away: {
    text: "You walk away and fall into a trap. The adventure ends here.",
    choices: []
  },
  greet: {
    text: "The alien smiles and offers you a seat. Adventure continues!",
    choices: []
  },
  run: {
    text: "You trip and the alien laughs. Adventure ends.",
    choices: []
  }
};

