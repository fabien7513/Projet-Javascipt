
const prompt = require('prompt-sync')()

let choice = ""

console.log("");
console.log("");
console.log("");
console.log("Bienvenue dans l'histoire de la forêt.");
console.log("");
console.log("");
console.log("");



console.log("Tu te réveilles seul dans une forêt sombre sans souvenir de comment tu es arrivé là. Tu entends des bruits étranges, tu vois des lumières au loin, et tu dois choisir:");
choice = prompt(" Que fais tu ? Explorer (1) ou fuir (2) ")
while (choice != 1 && choice != 2) {
    choice = prompt("entrée invalide")
}
if (choice === "1") {
    console.log("Tu chosis d'explorer. Tu avances doucement à travers les arbres jusqu'à apercevoir une vieille cabane abandonnée à ta droite");
    choice = prompt("Entrer dans la cabane (1) ou faire le tour pour regarder par la fenêtre (2) ? ")
    while (choice != 1 && choice != 2) {
        choice = prompt("entrée invalide")
    }
}

if (choice === "1") {
    console.log("Tu pousses lentement la porte... Elle grince. À l’intérieur : des toiles d’araignées, un vieux fusil, et des boîtes de conserve périmées.");
    console.log("Tu trouves une lampe torche posée sur une table. Tu l’allumes, et la lumière révèle une trappe au fond de la pièce");
    choice = prompt("Ouvrir la trappe (1) ou sortir en courant (2) ")
    while (choice != 1 && choice != 2) {
        choice = prompt("entrée invalide")
    }
}
if (choice === "1") {
    console.log(" Tu t’accroupis et ouvres la trappe lentement... Un souffle glacé s’en échappe");
    choice = prompt("Descendre (1) ou refermer la trappe (2) ? ")
    while (choice != 1 && choice != 2) {
        choice = prompt("entrée invalide")
    }

    if (choice === "1") {
        console.log(" Tu descends dans l’obscurité... et la trappe se referme au-dessus de toi. Une voix murmure : 'Bienvenue chez toi.' ");
        console.log("FIN : Tu es prisonnier sous la cabane.");


    } else if (choice === "2") {
        console.log("Tu refermes la trappe, pris d’un mauvais pressentiment, et sors précipitamment. La forêt semble plus silencieuse qu’avant...");
        choice = prompt("Tu t’éloignes, sans te retourner (1) ou te te débrouilles pour rester en vie (2).");
        while (choice != 1 && choice != 2) {
            choice = prompt("entrée invalide")
        }

        if (choice === "1") {
            console.log("Tu cours à perdre haleine, mais l’animal te suit... jusqu’à ce qu’il disparaisse soudainement.");
            console.log("Tu es seul. Trop seul.");
            console.log("PERDU");

        } else if (choice === "2") {
            console.log("Tu marches en suivant ton instinct, et tu t'aperçois que tu te rapproches tout doucement de la lumiere.");
            choice = prompt("Tu fonces (1) ou tu abandonnes (2)");
            while (choice != 1 && choice != 2) {
                choice = prompt("entrée invalide")

                if (choice === "1") {
                    console.log("Bravo tu as gagné, tu es sauvé!");


                } else if (choice === "2") {
                    console.log("Tu as décidé d'abandonné");
                    console.log("PERDU");


                }
            }
        }

    } else if (choice === "2") {
        console.log("Tu continues de fuir, épuisé. Tes jambes tremblent. Finalement, tu t’effondres au pied d’un arbre.");
        console.log("Quand tu te réveilles, la forêt a changé...");
    }

} else if (choice === "2") {
    console.log("Choix invalide. La forêt ne t’aime pas...");
    console.log("Tu disparais entre les arbres.");
}
