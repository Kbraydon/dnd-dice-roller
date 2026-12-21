// index.ts/js
// Main script for dice roller application
// Braydon K - 2026
import { Dice } from "./shapes/Dice.js";
// list of dice (D2-D100)
const dice = [
    new Dice(2),
    new Dice(4),
    new Dice(6),
    new Dice(8),
    new Dice(10),
    new Dice(12),
    new Dice(20),
    new Dice(100)
];
// Initialize reference to diceContainer from HTML
const diceContainer = document.querySelector(".diceContainer");
// Create all dice for diceContainer & dice input listener
dice.forEach((die) => {
    // creates dice within html
    const dieElement = die.createElement();
    // Dice input listener
    dieElement.addEventListener("click", () => {
        console.log(die.roll());
    });
    // add all dice to diceContainer
    diceContainer?.appendChild(dieElement);
});
//# sourceMappingURL=index.js.map