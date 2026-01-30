// question 01
// var currentDate = new Date();
// console.log(currentDate);

// question 02
// var array = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
// var currentDate = new Date();
// var currentMonth = currentDate.getMonth();
// alert("Current Month: " + array[currentMonth]);

// question 03
// var array = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
// var today = new Date();
// var currentDay = today.getDay();
// console.log("Today the day is: ", array[currentDay].slice(0,3));


// question 04
// var array = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
// var today = new Date ();
// var day = today.getDay();
// if (day == "Saturday" || day == "Sunday") {
//     console.log("Its fun day: ", array[day]);
// } else {
//     console.log("Its working day: ", array[day]);
// }

// question 05
// var today =  new Date();
// var date = today.getDate();
// if (date <= 15) {
// console.log("First fifteen days of month");
// } else {
//     console.log("Last days of Month");
// }

// question 06
// var today = new Date ();
// var since = today.getTime();
// var result = since / (1000 * 60) 
// console.log("Elapsed milliseconds since January 1, 1970: ",since);
// console.log("Elapsed minutes since January 1, 1970:",Math.floor(result));

// // question 07
// var today = new Date();
// var hours = today.getHours();
// if (hours >= 11) {
//     console.log(hours, "Its PM");
// } else {
//     console.log(hours, "Its AM");
// }

// question 08
// var today = new Date("Dec 31, 2020");
// var laterDate = today;
// console.log(laterDate);

// question 09
// var today = new Date("Feb 18, 2026");
// var ramazan2015 = new Date("June 18, 2015");
// var difference = (today - ramazan2015) / (1000 * 60 * 60 * 24); 
// console.log(difference, "Days have passed since 1st Ramadan, 2015");

// question 10
// var today = new Date("Jan 1, 2015");
// var seconds = today.getTime();
// var result = seconds / 1000
// document.write(result);
 
// question 11
// var today = new Date();
// var todayHours = today.getHours()
// console.log(todayHours);
// today.setHours(today.getHours() + 1)
// console.log(today);

// question 12
// var today = new Date();
// console.log("Today date is: ", today);
// today.setFullYear("1926");
// console.log("100 years back it was, ",today);
 
// question 13
// var askUserAge = parseFloat(prompt("Enter your age, I'll tell your birth year"));
// var today = new Date();
// var age = today.getFullYear() - askUserAge;
// console.log("Your age is: ",askUserAge);
// console.log("your birth year is: ",age);

// question 14
// document.write("KE BILL", "<br>");
// var customerName = prompt("Enter your name");
// document.write("Customer Name: ",customerName, "<br>");
// var currentMonth = new Date();
// currentMonth.getMonth();
// document.write("Current Month: ",currentMonth, "<br>");
// var unitConsumption = parseFloat(prompt("Enter unit consumed by you"));
// document.write("Unit Consumption: ",unitConsumption, "<br>");
// var unitRate = 22.4400;
// document.write("Unit Rate: ",unitRate, "<br>");
// var amountPayableInDueDate = unitConsumption * unitRate;
// document.write("Amount Payable With In Due Date: ", amountPayableInDueDate.toFixed(2), "<br>");
// var latePaymentCharges = 108; 
// document.write("Late payment Charges: ", latePaymentCharges, "<br>")
// var setlatePaymentDate = new Date();
// setlatePaymentDate.getDate("Feb 6, 2026");
// document.write("First Due Date: ",setlatePaymentDate, "<br>")
// var setExtralatePaymentDate = new Date();
// setExtralatePaymentDate.getDate("Feb 9, 2026");
// document.write("Last Due Date: ", setExtralatePaymentDate, "<br>");
// var UserInput = prompt("Enter a date (MM-DD-YYYY):");
// var payingDate = new Date(UserInput);

// if (amountPayableInDueDate <= setlatePaymentDate) {
//     document.write(amountPayableInDueDate, "<br>"); 
// } else if (amountPayableInDueDate > setlatePaymentDate || amountPayableInDueDate <= setExtralatePaymentDate) {
//     document.write(amountPayableInDueDate * latePaymentCharges, "<br>"); 
// } else if (amountPayableInDueDate > setExtralatePaymentDate) {
//     document.write(amountPayableInDueDate * latePaymentCharges + latePaymentCharges, "<br>");
// }

// prompt condition as user give date (when user submit billa amount) in prompt

// if (payingDate <= setlatePaymentDate) {
//     document.write("Amount payable within due date: ",amountPayableInDueDate.toFixed(2), "<br>"); 
// } else if (payingDate > setlatePaymentDate && payingDate <= setExtralatePaymentDate) {
//     document.write("Amount payable from 6th Feb to 9th Feb 2026: ", (amountPayableInDueDate + latePaymentCharges).toFixed(2), "<br>"); 
// } else if (payingDate > setExtralatePaymentDate) {
//     document.write("Amount payable after 9th feb 2026: ", (amountPayableInDueDate + latePaymentCharges + latePaymentCharges).toFixed(2), "<br>");
// }

