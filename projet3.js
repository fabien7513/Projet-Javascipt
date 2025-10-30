const prompt = require('prompt-sync')()


// ===.  définition des objets ( personnages et attaques) ===
let joueur = {
    nom: "\x1b[36m Guerrier du feu 🔥 \x1b[0m",
    pv: 50,
}
let ordinateur = {
    nom: "\x1b[35m Sombre Lutin 🌪️ \x1b[0m",
    pv: 50
}
let attaque1 = {
    nom: "\x1b[33m Frappe Rapide\x1b[0m",
    puissance: -10,
    precision: 1
}
let attaque2 = {
    nom: "\x1b[33m Soin léger\x1b[0m",
    puissance: 15,
    precision: 2
}
let attaque3 = {
    nom: "\x1b[33m Coup Puissant\x1b[0m",
    puissance: -20,
    precision: 3
}
let attaque4 = {
    nom: "\x1b[33m Frappe Dévastatrice\x1b[0m",
    puissance: -30,
    precision: 4
}

// === tableau des attaques === 

let tabattaques = [attaque1, attaque2, attaque3, attaque4]


function choiceatk() {
    
    console.log("Choisis une attaque : ");

    for (let i = 0; i < tabattaques.length; i++) {
        console.log(i + 1 + ") " + tabattaques[i].nom);
    }
    console.log("-------------------------------------------");
    console.log();
    let choice = prompt("\x1b[44m Entre un numéro d'attaque \x1b[0m ")
    console.log();
    console.log("-------------------------------------------");
    console.log();
    console.log();
    console.log("\x1b[31m TOUR DU JOUEUR \x1b[0m");
    console.log(`Vous avez choisi l'attaque ${tabattaques[choice - 1].nom}`);
    console.log();
    
    
    return tabattaques[choice - 1]
}


// ===. joueur attaque l'ordinateur ====
function attaquejoueur(atk, adversaire, lanceur) {

    console.log(lanceur.nom + " utilise " + atk.nom);
    console.log();
    
    // parseInt(Math.random()*2)
    let succes = parseInt(Math.random() * (atk.precision) + 1)
    if (succes == atk.precision) {

        if (atk.puissance < 0) {
            console.log(adversaire.nom + " a perdu " + atk.puissance);

            adversaire.pv += atk.puissance
        }
        else {
            lanceur.pv += atk.puissance
            console.log(lanceur.nom + " a gagné " + atk.puissance);
        }
    } else {
        console.log("l'attaque a echoué");
    }

}
// ==== ordinateur attaque le joueur ====
function randomAttaque() {
    let rnd = randomize(0, tabattaques.length - 1)
    return tabattaques[rnd]

}
function randomize(min, max) {
    return Math.round(Math.random() * (max - min) + min)
}


// boucle permet de continuer jusqu'à l'épuisement des PV.
while (joueur.pv > 0 && ordinateur.pv > 0) {
    console.log();
    console.log("pv " + joueur.nom + ": " + joueur.pv);
    console.log();
    console.log("pv " + ordinateur.nom + ": " + ordinateur.pv);
    console.log();
    console.log();
    console.log("-------------------------------------------");
    console.log();
    prompt(" appuyer sur \x1b[34m entrer ➡️ ... \x1b[0m")
    console.log();
     console.log("-------------------------------------------");

    let atak = choiceatk()
    attaquejoueur(atak, ordinateur, joueur)
    let cpuatk = randomAttaque()
    console.log();
    console.log();
    console.log("\x1b[31m TOUR DE L'ORDINATEUR \x1b[0m");
    attaquejoueur(cpuatk, joueur, ordinateur)
}


// Permet de dire si tu as gagné ou perdu.

if (joueur.pv >0 ) {
    console.log("\x1b[42mVous avez GAGNE la partie 🔥\x1b[0m");
    
}else{
    console.log("\x1b[41mVous avez PERDU contre le Sombre Lutin 😭 \x1b[0m");
    
}








