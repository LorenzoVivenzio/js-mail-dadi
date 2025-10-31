// 1. facciamo un array con con delle email
// // 2. creiamo una variabile con l'email esatta
// 3. usiamo un ciclo per stampare tutte le email
// 4.usiamo if per dire che :
// se l'emailUtente corrisponde ad una email nell'array allora stamperemo una scritta che l0email è esatta
// se l'emailUtente non corrisponde, stamperemo un messaggio che l'email è sbagliata

// let email =[
//     "simoneverdi@gmail.com",
//     "marcogialli@hotmail.com",
//     "lorenzovivenzio@hotmail.com",
//     "antoniorossi@gmail.com",
//     "andreagrigi@gmail.it",
//     "fabiosazio@libero.com"
// ]
// let emailUtente = prompt("inserisci email");
// let result = false ;

// for (let i = 0; i < email.length; i++){

//     if(email[i] === emailUtente){
//         result = true;
//     }
// }
// if (result){
//     console.log("email corretta")
// }else{
//     console.log("email errata")
// }




// GIOCO DEI DADI


const numPc = Math.floor(Math.random() * 6) + 1;
console.log(numPc);
const numUtente = Math.floor(Math.random() * 6) + 1;
console.log(numUtente);

let result;
if (numPc > numUtente){
    result = "vince il pc"
}else if(numPc < numUtente){
    result = "vince Utente"
}else{
    result = "Avete pareggiato";
}
console.log(result);
