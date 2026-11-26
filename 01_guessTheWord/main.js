// SETTING GAME NAME

let gameName = 'Guess The Word';
let footer = document.querySelector(`footer`)
document.title = gameName;
document.querySelector(`h1`).innerHTML = gameName
document.querySelector(`footer`).innerHTML = `${gameName} created by Youssef Mostafa`

// setting game options

let numberOffTries = 6;
let numberOffLetters = 6;
let currentTry = 1;

function generateInput() {
    const inputsContainer = document.querySelector(`.inputs`)
    // Create Main Try div
    for (let i = 1; i <= numberOffTries; i++) {
        const tryDiv = document.createElement(`div`);
        tryDiv.classList.add(`try-${i}`);
        tryDiv.innerHTML = `<span>${i}</span>`;

        if (i !== currentTry) tryDiv.classList.add(`disabled-inputs`);
        // Create Inputs
        for (let j = 1; j <= numberOffLetters; j++) {
            const input = document.createElement(`input`);
            input.type = `text`;
            input.id = `guess-${i}-letter-${j}`;
            input.setAttribute(`maxlength`, `1`);
            tryDiv.appendChild(input);
        }        

        inputsContainer.appendChild(tryDiv)
    }
    inputsContainer.children[0].children[1].focus();
}

window.onload = function() {
    generateInput()
}