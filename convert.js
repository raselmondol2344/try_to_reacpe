// inch to feet // 

function inchTofeet (inch) {
    const feet = inch *  0.0833333;
    return feet ;
}

const raselHeight = inchTofeet(75);
 console.log(raselHeight);


const purno_sonkha = parseInt(raselHeight);
console.log(purno_sonkha);



// mail to kilo meater // 

function mailKilomeater  (mail)
{
    const kilo = mail * 1.60934;
    return kilo ; 
}

const bazarTohome = mailKilomeater(5);
const result = parseInt(bazarTohome)
console.log(result);


