let totalPrice = 100;

let shipingCost;

if (totalPrice < 100){
    shipingCost = "20";
}
if (100 <= totalPrice <= 200){
    shipingCost = "10";
}
if (totalPrice > 200){
    shipingCost = "0";
}

console.log(shipingCost)