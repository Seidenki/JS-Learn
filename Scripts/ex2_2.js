for(let number=1;number<=100;number++){
    switch(true){
        case number%3===0 && number%5===0:
            console.log("fizz buzz");
            break;
        case number%3===0:
            console.log("fizz");
            break;
        case number%5===0:
            console.log("buzz");
            break;

        default:
            console.log(number);
            break;
    }
}

console.log("Segundo modo")
let num2=1;
while (num2<=100){
    if (num2%5 === 0 && num2%3===0){console.log("fizz buzz")}
    else if (num2%3 === 0){console.log("fizz")}
    else if (num2%5 === 0){console.log("buzz")}
    else{console.log(num2)}
    num2++;
}


// Solucion del libro usando falsy:

for (let n = 1; n <= 100; n++) {
  let output = "";
  if (n % 3 == 0) output += "Fizz";
  if (n % 5 == 0) output += "Buzz";
  console.log(output || n);
}