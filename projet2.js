const prompt = require('prompt-sync')()

let score = 0
let question = {
    sentence: "quelle est la couleur de la mer ?",
    responses: [" A) bleu", " B) vert", " C) jaune", " D) noir"],
    goodAnswer: "A"
}

let questionTwo = {
    sentence: "Quelle est la capitale de la France ?",
    responses: [" A) Marseille", " B) Lyon", " C) Paris", " D) Bordeaux"],
    goodAnswer: "C"
}

let questionThree = {
    sentence: "Quel est le sport le plus pratiqué au monde ?",
    responses: [" A) tennis", " B) Padel", " C) Football", " D) Basket"],
    goodAnswer: "C"
}

let questionFour = {
    sentence: "Quelle est le nom du continent où se trouve la Nouvelle Caledonie ?",
    responses: [" A) Europe", " B) Asie", " C) Océanie", " D) Afrique"],
    goodAnswer: "C"
}

let questionFive = {
    sentence: "Dans quel pays se trouve le Machu Picchu ?",
    responses: [" A) Mexique", " B) Argentine", " C) Guatemala", " D) Perou"],
    goodAnswer: "D"
}


let tabQuestion = [question, questionTwo, questionThree, questionFour, questionFive]

for (let index = 0; index < tabQuestion.length; index++) {
    console.log(tabQuestion[index].sentence);
    for (let i = 0; i < tabQuestion[index].responses.length; i++) {
        console.log(tabQuestion[index].responses[i]);
    }

    let rep = prompt("Veuillez choisir entre A, B, C ou D :");
    console.log();
    console.log();
    
    if (rep === tabQuestion[index].goodAnswer) {
        console.log("Bonne réponse");
        console.log();
        console.log();
        score++
        
    } else {
        console.log("Erreur");
        console.log();
        console.log();
        
    }
}
console.log("  |-------------------------------------------|");
console.log("  |                                           |");
console.log("  |               Quiz Terminé                |");
console.log("  | Vous avez un score de " + score + " sur 5             |");
console.log("  |                                           |");
console.log("  |                                           |");
console.log("  |-------------------------------------------|");




































