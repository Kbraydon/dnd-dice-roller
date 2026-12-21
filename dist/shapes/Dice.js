// Dice class - For making dice objects within application
// Braydon K
// 2026
// Dice that holds values of 2, 4, 6, 8, 12, 20, 100
export class Dice {
    constructor(number) {
        this.number = number;
        this.name = "D" + String(number);
        this.id = "num-" + String(number);
        this.path = "./public/icons/dice/" + this.name + "_shape.svg";
    }
    /***
    * Getter method: Dice's path
    * @returns String: dice's path
    */
    getPath() {
        return this.path;
    }
    /***
    * Getter method: Dice's name
    * @returns String: dice number
    */
    getName() {
        return this.name;
    }
    /***
    * Getter method: Dice's number
    * @returns Int: dice number
    */
    getNumber() {
        return this.number;
    }
    /***
    * Dice roll function - randomly generates from 0 => this.number
    * @returns Int: Random number
    */
    roll() {
        // random number generator
        function randomInt(min, max) {
            return Math.floor(Math.random() * (max - min + 1)) + min;
        }
        // generate from 0 to dice number
        return randomInt(1, this.number);
    }
    /**
     * Create Dice HTML element method
     * @returns HTML Div Element of Dice
     */
    createElement() {
        // Wrapper
        const wrapper = document.createElement("div");
        wrapper.className = "diceWrapper";
        // Dice SVG
        const image = document.createElement("img");
        image.src = this.getPath();
        image.className = "dice";
        image.alt = this.name;
        // Number in center
        const number = document.createElement("span");
        number.className = "diceNumber";
        number.id = this.id;
        number.textContent = String(this.number);
        // Add image + number to wrapper
        wrapper.appendChild(image);
        wrapper.appendChild(number);
        return wrapper;
    }
}
//# sourceMappingURL=Dice.js.map