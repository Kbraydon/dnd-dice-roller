// index.ts/js
// Main script for dice roller application
// Braydon K - 2026

import { Dice } from "./shapes/Dice.js";


// Initialize list of dice: D2, 4, 6, 8, 10, 12, 20, 100 
const dice: Dice[] = [
    new Dice(2),
    new Dice(4),
    new Dice(6),
    new Dice(8),
    new Dice(10),
    new Dice(12),
    new Dice(20),
    new Dice(100)
];


//------------------------------------//
//-------- Action Container ----------//
//-----------------------------------//

// initialize HTML list item
const actionContainer = document.querySelector(".actionContainer");
const actionList = document.querySelector(".actionList");


//------------------------------------//
//------- Interface Container --------//
//-----------------------------------//

const leftbtn = document.getElementById("leftbtn");
const rightbtn = document.getElementById("rightbtn");

leftbtn?.addEventListener("click", () => {
    if(currentRoll > 0) {
        currentRoll -= 1;
    }
    updateCurrentRoll();
});

rightbtn?.addEventListener("click", () => {
    currentRoll += 1;
    updateCurrentRoll();
});



//--------------------------------//
//-------- Rolls Container -------//
//--------------------------------//

// Initialize dice rolls made
var diceRolled: number[] = [];

var currentRoll: number = 0;
var currentDice: Dice | null = null;

// HTML element initialization
const rollContainer = document.querySelector(".rollContainer");
const rollElement = document.createElement("h1");
rollElement.className = "dice-result";
updateCurrentRoll();
rollContainer?.appendChild(rollElement);



//--------------------------------//
//--------- Reset Button ---------//
//--------------------------------//
const resetBtn = document.getElementById("resetBtn");

resetBtn?.addEventListener("click", () => {
    // reset only when no dice have been rolled
    if(diceRolled.length > 0) {
        currentRoll = 0;
        updateCurrentRoll();
        actionList?.replaceChildren();
    }
});



//--------------------------------//
//--------- Dice Container -------//
//--------------------------------//

// Initialize reference to diceContainer from HTML
const diceContainer = document.querySelector(".diceContainer");
// Create all dice for diceContainer & dice input listener
dice.forEach((die: Dice) => {
    // creates dice within html
    const dieElement = die.createElement();

    // Dice input listener
    dieElement.addEventListener("click", () => {

        // Reset previous dice rolls & actions
        if(currentDice != die) {
            diceRolled = [];
            currentRoll = 0;
            currentDice = die;

            // removes all actionItems
            actionList?.replaceChildren();
        }


        var roll = die.roll();
        var prevRoll = roll;

        // Add to diceRolled list
        diceRolled.push(roll);

        // Update current roll to new roll value
        currentRoll += roll;
        updateActionLog(roll)
        updateCurrentRoll();

        // TESTING
        console.log(roll);
        console.log(diceRolled);
        console.log(currentDice.name);
    });

    // add all dice to diceContainer
    diceContainer?.appendChild(dieElement);
});


/***
 * Updates action log HTML after each roll
 * @param roll: Current dice roll being added
 */
function updateActionLog(roll:number) {
    var listItem = document.createElement("li");
    listItem.className = "actionItem";
    listItem.innerText = `${roll}`;

    actionList?.appendChild(listItem)

    // Scroll to bottom of list
    if (actionList) {
        actionContainer.scrollTop = actionContainer.scrollHeight;
    }

}


/***
 * Updates HTML text to current roll
 */
function updateCurrentRoll() {
    rollElement.innerText = `${currentRoll}`;
}