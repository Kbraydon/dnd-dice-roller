# D&D Dice Roller

A simple responsive D&D dice roller web app built with HTML, CSS, and TypeScript.

## Features

- Supports multiple dice types:
  - D2
  - D4
  - D6
  - D8
  - D10
  - D12
  - D20
  - D100
- Click a die to generate a random roll
- Responsive dice layout
- Custom SVG dice icons
- Dice elements generated dynamically with TypeScript
- Object-oriented `Dice` class for dice behaviour and properties
- Mobile-friendly layout (*intended for Mobile)

## Technologies

- HTML5
- CSS3
- TypeScript
- JavaScript
- SVG

## Project Structure

```text
project/
├── public/
│   ├── icons/
│   │   └── dice/
│   └── styles.css
│
├── src/
│   ├── index.ts
│   └── shapes/
│       └── Dice.ts
│
├── dist/
│   ├── index.js
│   └── shapes/
│       └── Dice.js
│
├── index.html
├── tsconfig.json
└── README.md
```

## Dice Class

Each die is represented by a `Dice` object.

The class stores information such as:

- Dice name
- Number of sides
- SVG icon path
- Dice identifier

It also handles generating a random roll and creating the HTML element used to display the die.

Example:

```ts
const d20 = new Dice(20);

console.log(d20.roll());
```

## Future Improvements

Possible future additions include:
- Roll history
- Rolling multiple dice at once
- Roll animations
- Sound effects
- Modifiers

## Author

Braydon K.

2026
