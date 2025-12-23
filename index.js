/*
console.log("Namaste");

setTimeout(function() {
console.log("JavaScript");


},5000);

//Suppose we had to exexute above statemtn after 5 seconds
//we will wrap in call back and pass in SetTimeout

console.log("Season 2");

*/

/*
const cart = ["shoes", "pant", "kurta"];
//creates an order
//proceed to payment
//It is the responsibility of create order API 
//to create an order and call this function back 

api.createOrder(cart, function () {
  api.proceedToPayment();
});

*/

//Now lets make it more complicated
//After we call the createOrder API now
//we need to show the order summary page

/*
const cart = ["shoes", "pant", "kurta"];

api.createOrder(cart, function () {
  api.proceedToPayment();
});

api.showOrderSummary();

*/

//Now lets  showOrderSummary() we have to call another
//call back function and this time it will be called
//after proceedToPayment

/*
const cart = ["shoes", "pant", "kurta"];
api.createOrder(cart, function () {
  api.proceedToPayment( function () {
    api.showOrderSummary();
  });
});
*/

//But there is a problem here
//Created Order
//Payment done
//summary

//now we have to update wallet

// api.updateWallet();

//now we have to again pass it

const cart = ["shoes", "pant", "kurta"];
api.createOrder(cart, function () {
  api.proceedToPayment(function () {
    api.showOrderSummary(function () {
      api.updateWallet();
    });
  });
});
//Now this is call back hell
//when we have large codebase and we have so many api
//one call back inside another call back then our code
//becomes hard to maintain
//This structure is known as pyramid of doom

//Thats why we need to Inversion Of Control
//You loose control of your code

//We gave the control to create order API  there could be lot of bugs in create Order API
//Proceed to Paymnet happens twice

//Importance of Callback
//Async operations

//Issues with Calbacks
//@Callback hell
//@Inversion of Control
