function reverse(str) {
    return str.split("").reverse().join("");
}
console.log(reverse("Hello, World!")); // Output: !dlroW ,olleH

function count(cheikh){
return cheikh.length;
}
console.log(count("cheikh")); // Output: 6

function maj (s){
    return s.split(" ").map(word => word.charAt(0).toUpperCase()+word.slice(1)).join(" ");
}

console.log(maj("cheikh laye")); // Output: Cheikh Laye


/*---------------------------------------*/

function trouverMinimum(tableau) {
    let min = tableau[0];
    for (let i = 1; i < tableau.length; i++) {
        if (tableau[i] < min) {
            min = tableau[i];
        }
    }
    return min;
}


/*---------------------------------------*/



function trouverMaximum(tableau) {
    let max = tableau[0];
    for (let i = 1; i < tableau.length; i++) {
        if (tableau[i] > max) {
            max = tableau[i];
        }
    }
    return max;
}


/*---------------------------------------*/


function sommeTableau(tableau) {
    let somme = 0;
    for (let i = 0; i < tableau.length; i++) {
        somme += tableau[i];
    }
    return somme;
}


/*---------------------------------------*/


    function filtrerSuperieurA(tableau, seuil) {
    let resultat = [];

    for (let i = 0; i < tableau.length; i++) {
        if (tableau[i] > seuil) {
            resultat.push(tableau[i]);
        }
    }

    return resultat;
}



/*---------------------------------------*/


    function factorielle(n) {
    let resultat = 1;
    for (let i = 1; i <= n; i++) {
        resultat *= i;
    }
    return resultat;
}


/*---------------------------------------*/


    function estPremier(n) {
    if (n < 2) return false;

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}


/*---------------------------------------*/


function fibonacci(n) {
    let suite = [];

    if (n >= 1) suite.push(0);
    if (n >= 2) suite.push(1);

    for (let i = 2; i < n; i++) {
        suite.push(suite[i - 1] + suite[i - 2]);
    }

    return suite;
}