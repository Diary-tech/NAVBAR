/*function spinWords(string){
  let phrase = string.split(" ")
  let resultat = []
  for(let i = 0 ; i < phrase.lenght ; i++){
 let mot = phrase[i];
    if (mot.length >= 5 ) {
     
      let motInverse = mot.split("").reverse().join("") ;
      resultat.push(motInverse);
    }
    else {
      resultat.push(mot);
    }
    
  }
  return resultat.join(" ");
}

console.log(spinWords("Je veux baiser Fiderana"));*/
function spinWords(phrase) {
  // On utilise une expression régulière simple /\s+/ pour dire 
  // "coupe au niveau d'un ou plusieurs espaces"
  // .trim() enlève les espaces inutiles au début et à la fin
  let listeMots = phrase.trim().split(/\s+/);
  
  let resultat = [];

  for (let i = 0; i < listeMots.length; i++) {
    let motActuel = listeMots[i];

    if (motActuel.length >= 5) {
      // Inversion du mot
      let motInverse = motActuel.split("").reverse().join("");
      resultat.push(motInverse);
    } else {
      resultat.push(motActuel);
    }
  }

  return resultat.join(" ");
}
console.log(spinWords("Je veux baiser Fiderana"));