function makebiryani(oli, rice, water, biryanimasla
) {
    var cooking = 1 + oli
        + 4 + rice + 4 + water + 1 + biryanimasla
    return cooking;

}
// makebiryani(4 ,8,6,3)
var ready = makebiryani 
( 4 ,8 ,3 ,5)

console.log("enjoy biryani" , ready);


// question one 1

function showdDatetime(){
    var now = new Date();
    console.log(now)
}
showdDatetime();


// q 2
function greetUser(firstname , lastname){
    console.log(" heelo " + firstname + " " + lastname)
}
greetUser("moattar","gull");

// q 3

function addnumbar (num1,num2){
    return num1+num2;
}
console.log(addnumbar(7,9));

// q4 
function calculation (num1,num2,operator){
 if (operator === "+" ){
        return num1+num2;
    }
   
    else if (operator === "-" ){
        return num1-num2;
    }

    else if (operator === "*"){
    return num1*num2;}

    else if (operator === "/"){
    return num1/num2;
}
   else{return "lnvalid opertor";}


}

console.log(calculation(10,2 ,"+"))
console.log(calculation(10,2 ,"*"))


