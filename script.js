// 1. facciamo un array con con delle email
// // 2. creiamo una variabile con l'email esatta
// 3. usiamo un ciclo per stampare tutte le email
// 4.usiamo if per dire che :
// se l'email corrisponde ad una email nell'array allora stamperemo una scritta che l0email è esatta
// se l'email non corrisponde, stamperemo un messaggio che l'email è sbagliata

// const email =[
//     "simoneverdi@gmail.com",
//     "marcogialli@hotmail.com",
//     "antoniorossi@gmail.com",
//     "lorenzovivenzio@hotmail.com"
// ]
// // console.log(email)


//     let emailUtente = "lorenzovivenzio@hotmail.com";
//     let result;
// for (let i = 0; i < email.length; i++){
//     const generalEmail = email[i]
//     // console.log(generalEmail)
    
//     if (emailUtente === generalEmail){

//         result = "la tua email è esatta";

//     }else{
//         result = "la tua email non è corretta";
//     }
// }
// console.log(result)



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
