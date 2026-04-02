// chapter 21 to 25
//QUESTION NO 1:
document.writeln("<h3>Question 1:</h3>");
var name1 = prompt("Enter your first name");
var name2 = prompt("Enter your last name");
var fullname = alert("Hello: " + name1 + " " + name2).toLocaleLowerCase();

//QUESTION NO 2:
document.writeln("<h3>Question 2:</h3>");
var mobileModel = prompt("Enter your fav mobile phone model");
document.writeln("My favourite phone is: " + mobileModel + "<br>");
document.writeln("Length of string: " + mobileModel.length + "<br><br>");

//QUESTION NO 3:
document.writeln("<h3>Question 3:</h3>");
var word = "Pakistan";
document.writeln("String: " + word + "<br>");
document.writeln("Index of 'n': " + word.indexOf("n") + "<br><br>");

//QUESTION NO 4:


document.writeln("<h3>Question 4:</h3>");

var word1 = "Hello World";
document.writeln("String: " + word1 + "<br>");
document.writeln("Last index of 'l': " + word1.lastIndexOf("l") + "<br><br>");


//QUESTION NO 5:


document.writeln("<h3>Question 5:</h3>");

var word3 = "Pakistan";
document.writeln("String: " + word3 + "<br>");
document.writeln("Character at index 3: " + word3.charAt(3) + "<br><br>");


//QUESTION NO 6:


document.writeln("<h3>Question 6: `again doing question 1 using concat() method:` </h3>");

var name1 = prompt("Enter your first name");
var name2 = prompt("Enter your last name");
var fullname = alert("Hello: " + name1.concat() + " " + name2);


//QUESTION NO 7:
document.writeln("<h3>Question 7:</h3>");
var city = "Hyderabad";
document.writeln("City: " + city + "<br>");
document.writeln("After replacement: " + city.replace("Hyder", "Islam") + "<br><br>");


//QUESTION NO 8:
document.writeln("<h3>Question 8:</h3>");
var message = "Ali and Sami are best friends. They play cricket and football together.";
document.writeln("Message: " + message + "<br>");
document.writeln("After replacement: " + message.replace(/and/g, "&") + "<br><br>");



//QUESTION NO 9:
document.writeln("<h3>Question 9:</h3>");
var value = "472";
document.writeln("Value: " + value + "<br>");
document.writeln("Type: " + typeof (value) + "<br>");
var value1 = Number(value);
document.writeln("Value: " + value1 + "<br>");
document.writeln("Type: " + typeof (value1) + "<br><br>");


//QUESTION NO 10:
document.writeln("<h3>Question 10:</h3>");

var UserInput = prompt("Enter a word to convert it to uppercase");
document.writeln("User Input: " + UserInput + "<br>");
document.writeln("Upper case: " + UserInput.toUpperCase() + "<br><br>");

//QUESTION NO 11:
document.writeln("<h3>Question 11:</h3>");
var UserInput = prompt("Enter a word to convert it to titlecase");
document.writeln("User Input: " + UserInput + "<br>");
var UserInput1 = UserInput.split(" ");
for (var i = 0; i < UserInput1.length; i++) {
  var word = UserInput1[i];
  UserInput1[i] = word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}
var result = UserInput1.join(" ");
document.writeln("Title case: " + result);

//QUESTION NO 12:
document.writeln("<h3>Question 12:</h3>");
var num = 35.48;
var num1 = String(num);
var removeDot = num1.replace(".", "");
document.writeln("Number: " + num + "<br>");
document.writeln("After removing Dot: " + removeDot);


//QUESTION NO 13:
document.writeln("<h3>Question 13:</h3>");
var input = prompt("Enter a usernmane");
if (input.includes("@") ||
  input.includes("#") ||
  input.includes("!") ||
  input.includes("$") ||
  input.includes("&") ||
  input.includes("%")) {
  alert("Error: Special symbols are not allowed!");
} else {
  alert("Valid Input");
}


//QUESTION NO 14:
document.writeln("<h3>Question 14:</h3>");
var A = ["cake", "apple pie", "cookie", "patties", "chips"];
var item = prompt("Enter an item to search");
var found = false;
for (var i = 0; i < A.length; i++) {
  if (A[i].toLocaleLowerCase() === item.toLocaleLowerCase()) {
    alert(A[i] + " is available at index : " + i + " in our bakery");
    found = true;
    break;
  }
}
if (!found) {
  alert("We are sorry. " + item + " is not available in our bakery");
}


//QUESTION NO 15:
document.writeln("<h3>Question 15:</h3>");
var password = prompt("Enter your password:");
if (password.length < 6) {
  alert("Password must be at least 6 characters long\nPlease enter a valid password");
}
else if (!isNaN(password.charAt(0))) {
  alert("Password cannot begin with a number\nPlease enter a valid password.")
}
else if (!(/[a-zA-Z]/.test(password) && /[0-9]/.test(password))) {
  alert("Password must contain both alphabets and numbers\nPlease enter a valid password");
}
else {
  alert("Valid Password: " + password);
}

//QUESTION NO 16:
document.writeln("<h3>Question 16:</h3>");
var university = "University Of karachi";
var arr = university.split("").join("<br>"); 
document.writeln(arr);

//QUESTION NO 17:
document.writeln("<h3>Question 17:</h3>");
var UserInput = "Pakistan";
var lastChar = UserInput[UserInput.length-1];
document.writeln("Last Character = " + lastChar);

//QUESTION NO 18:
document.writeln("<h3>Question 18:</h3>");
var sentence = "The quick fox jump over the lazy dog";
var word = (sentence.toLocaleLowerCase().match(/\bthe\b/g) || []).length;
document.writeln("The occurence of 'the': " + word);













// chapter 26 to 30

// to// Question No 01. 
var positiveNum = parseFloat(prompt("Enter a positive integer:"));
document.write("<h2>1. Positive Integer Operations</h2>");
document.write("Number: " + positiveNum + "<br>");
document.write("Round off: " + Math.round(positiveNum) + "<br>");
document.write("Floor value: " + Math.floor(positiveNum) + "<br>");
document.write("Ceil value: " + Math.ceil(positiveNum) + "<br>");

// Question No 02.
var negativeNum = parseFloat(prompt("Enter a negative floating point number:"));
document.write("<h2>2. Negative Floating Point Operations</h2>");
document.write("Number: " + negativeNum + "<br>");
document.write("Round off: " + Math.round(negativeNum) + "<br>");
document.write("Floor value: " + Math.floor(negativeNum) + "<br>");
document.write("Ceil value: " + Math.ceil(negativeNum) + "<br>");

// Question No 03. 
var userNumber = parseFloat(prompt("Enter any number to find its absolute value:"));
document.write("<h2>3. Absolute Value</h2>");
document.write("Absolute value of " + userNumber + " is: " + Math.abs(userNumber) + "<br>");

// Question No 04. 
document.write("<h2>4. Dice Roll Simulation</h2>");
var diceRoll = Math.floor(Math.random() * 6) + 1;
document.write("You rolled a dice: " + diceRoll + "<br>");

// Question No 05.
document.write("<h2>5. Coin Toss Simulation</h2>");
var coinToss = Math.floor(Math.random() * 2) + 1;
var coinResult = (coinToss === 1) ? "Heads" : "Tails";
document.write("Coin toss result: " + coinResult + "<br>");

// Question No 06. 
document.write("<h2>6. Random Number (1-100)</h2>");
var randomNumber = Math.floor(Math.random() * 100) + 1;
document.write("Random number between 1 and 100: " + randomNumber + "<br>");

// Question No 07. 
var userWeight = prompt("Enter your weight:");
document.write("<h2>7. User Weight</h2>");
var parsedWeight = parseFloat(userWeight);
document.write("Your weight is: " + parsedWeight + " kgs<br>");

// Question No 08. 
document.write("<h2>8. Secret Number Game</h2>");
var secretNumber = Math.floor(Math.random() * 10) + 1;
var userGuess = parseInt(prompt("Guess the secret number (1 to 10):"));
if (userGuess === secretNumber) {
    document.write("Congratulations! You guessed the secret number: " + secretNumber + "<br>");
} else {
    document.write("Sorry, the secret number was: " + secretNumber + ". Better luck next time!<br>");
}
       





// chapter 31 to 41




// Question No 01. 
document.write("<h2>1. Current Date and Time</h2>");
var currentDate = new Date();
document.write("Current Date and Time: " + currentDate + "<br>");

// Question No 02. 
var monthNames = ["January", "February", "March", "April", "May", "June", "July", 
                  "August", "September", "October", "November", "December"];
var currentMonth = monthNames[currentDate.getMonth()];
alert("Current Month: " + currentMonth);

// Question No 03.
var dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
var currentDay = dayNames[currentDate.getDay()];
alert("Today is: " + currentDay);

// Question No 04. 
document.write("<h2>4. Fun Day Check</h2>");
if (currentDay === "Sat" || currentDay === "Sun") {
    document.write("It’s Fun day!<br>");
} else {
    document.write("It’s not a Fun day!<br>");
}

// Question No 05. 
document.write("<h2>5. Days of the Month</h2>");
var currentDateNum = currentDate.getDate();
if (currentDateNum < 16) {
    document.write("First fifteen days of the month<br>");
} else {
    document.write("Last days of the month<br>");
}

// Question No 06. 
document.write("<h2>6. Minutes since Jan. 1, 1970</h2>");
var minutesSince1970 = Math.floor(Date.now() / (1000 * 60));
document.write("Minutes since Jan. 1, 1970: " + minutesSince1970 + "<br>");

// Question No 07. 
document.write("<h2>7. AM or PM Check</h2>");
var hours = currentDate.getHours();
var amOrPm = hours >= 12 ? "PM" : "AM";
alert("It's " + amOrPm);

// Question No 08.
document.write("<h2>8. Last Day of Last Month of 2020</h2>");
var lastDay2020 = new Date(2020, 11, 31);
document.write("Last Day of 2020: " + lastDay2020 + "<br>");

// Question No 09. 
document.write("<h2>9. Days since 1st Ramadan</h2>");
var ramadanDate = new Date(2015, 5, 18);
var diffInTime = currentDate.getTime() - ramadanDate.getTime();
var daysSinceRamadan = Math.floor(diffInTime / (1000 * 60 * 60 * 24));
document.write("Days since 1st Ramadan: " + daysSinceRamadan + " days<br>");

// Question No 10. 
document.write("<h2>10. Seconds since 2015</h2>");
var startOf2015 = new Date(2015, 0, 1);
var secondsSince2015 = Math.floor((currentDate - startOf2015) / 1000);
document.write("Seconds since the beginning of 2015: " + secondsSince2015 + "<br>");

// Question No 11.
document.write("<h2>11. Reset Date an Hour Ahead</h2>");
var newDate = new Date();
newDate.setHours(newDate.getHours() + 1);
document.write("New Date (1 hour ahead): " + newDate + "<br>");

//  Question No 12.
var pastDate = new Date();
pastDate.setFullYear(pastDate.getFullYear() - 100);
alert("Date 100 years back: " + pastDate);

