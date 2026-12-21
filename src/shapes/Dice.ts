// Dice class - For making dice objects within application
// Braydon K
// 2026

// Dice that holds values of 2, 4, 6, 8, 12, 20, 100
export class Dice {

    id: string
    name: string;
    number: number;
    path: string;

    constructor(number: number) {
        this.number = number;
        this.name = "D" + String(number);
        this.id = "num-" + String(number);
        this.path = "./public/icons/dice/" + this.name + "_shape.svg";
    }

    /***
    * Getter method: Dice's path
    * @returns String: dice's path 
    */
    public getPath() { 
        return this.path;
    }

    /***
    * Getter method: Dice's name
    * @returns String: dice number
    */
    public getName() { 
        return this.name;
    }

    /***
    * Getter method: Dice's number
    * @returns Int: dice number
    */
    public getNumber() { 
        return this.number;
    }

    /***
    * Dice roll function - randomly generates from 0 => this.number
    * @returns Int: Random number
    */
    public roll() {

        // random number generator
        function randomInt(min: number, max: number): number {
            return Math.floor(Math.random() * (max - min + 1)) + min;
        }

        // generate from 0 to dice number
        return randomInt(1, this.number);
    }


    /**
     * Create Dice HTML element method
     * @returns HTML Div Element of Dice
     */
    createElement(): HTMLDivElement {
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


    //  example use:
    //      const d20 = new Dice(20)
    //  - creates new d20 dice with correct id, number, name, path  


}