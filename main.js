// // // // // // // // /*
// // // // // // // //   Loop
// // // // // // // //   - For
// // // // // // // //   for ([1] [2] [3]) {
// // // // // // // //     // Block Of Code
// // // // // // // //   }
// // // // // // // // */

// const { use } = require("react");

// // // // // // // // for (let i = 0; i < 10; i++) {
// // // // // // // //   console.log(i);
// // // // // // // // }


// // // // // // // // /*
// // // // // // // //   Loop
// // // // // // // //   - Loop On Sequences
// // // // // // // // */

// // // // // // // // let myFriends = [1, 2, "Osama", "Ahmed", 3, 4, "Sayed", 6, "Ali"];

// // // // // // // // let onlyNames = [];

// // // // // // // // for (let i = 0; i < myFriends.length; i++) {
// // // // // // // //   if (typeof myFriends[i] === "string") {
// // // // // // // //     onlyNames.push(myFriends[i]);
// // // // // // // //   }
// // // // // // // // }

// // // // // // // // console.log(onlyNames);

// // // // // // // // // console.log(myFriends[0]);
// // // // // // // // // console.log(myFriends[1]);
// // // // // // // // // console.log(myFriends[2]);
// // // // // // // // // console.log(myFriends[3]);
// // // // // // // // // console.log(myFriends[4]);

// // // // // // // // // for (let i = 0; i < myFriends.length; i++) {
// // // // // // // // //   console.log(myFriends[i]);
// // // // // // // // // }/*
// // // // // // // //   Loop
// // // // // // // //   - Loop On Sequences
// // // // // // // // */

// // // // // // // // let myFriends = [1, 2, "Osama", "Ahmed", 3, 4, "Sayed", 6, "Ali"];

// // // // // // // // let onlyNames = [];

// // // // // // // // for (let i = 0; i < myFriends.length; i++) {
// // // // // // // //   if (typeof myFriends[i] === "string") {
// // // // // // // //     onlyNames.push(myFriends[i]);
// // // // // // // //   }
// // // // // // // // }

// // // // // // // // console.log(onlyNames);

// // // // // // // // // console.log(myFriends[0]);
// // // // // // // // // console.log(myFriends[1]);
// // // // // // // // // console.log(myFriends[2]);
// // // // // // // // // console.log(myFriends[3]);
// // // // // // // // // console.log(myFriends[4]);

// // // // // // // // // for (let i = 0; i < myFriends.length; i++) {
// // // // // // // // //   console.log(myFriends[i]);
// // // // // // // // // }

// // // // // // // /*
// // // // // // //   Loop
// // // // // // //   - Nested Loops
// // // // // // // */

// // // // // // // let products = ["Keyboard", "Mouse", "Pen", "Pad", "Monitor"];

// // // // // // // let colors = ["Red", "Green", "Black"];

// // // // // // // let models = [2020, 2021];

// // // // // // // for (let i = 0; i < products.length; i++) {
// // // // // // //   console.log("#".repeat(15));
// // // // // // //   console.log(`# ${products[i]}`);
// // // // // // //   console.log("#".repeat(15));
// // // // // // //   console.log("Colors: ");
// // // // // // //   for (let j = 0; j < colors.length; j++) {
// // // // // // //     console.log(`- ${colors[j]}`);
// // // // // // //   }
// // // // // // //   console.log("Models: ");
// // // // // // //   for (let k = 0; k < models.length; k++) {
// // // // // // //     console.log(`- ${models[k]}`);
// // // // // // //   }
// // // // // // // }



// // // // // // /*
// // // // // //   Loop Control
// // // // // //   - Break
// // // // // //   - Continue
// // // // // //   - Label
// // // // // // */

// // // // // // // let products = ["Keyboard", "Mouse", "Pen", "Pad", "Monitor"];

// // // // // // // let colors = ["Red", "Green", "Black"];

// // // // // // // mainLoop: for (let i = 0; i < products.length; i++) {
// // // // // // //   console.log(products[i]);
// // // // // // //   nestedLoop: for (let j = 0; j < colors.length; j++) {
// // // // // // //     console.log(`- ${colors[j]}`);
// // // // // // //     if (colors[j] === "Green") {
// // // // // // //       break mainLoop;
// // // // // // //     }
// // // // // // //   }
// // // // // // // }

// // // // // // /*
// // // // // //   Loop For Advanced Example
// // // // // // */

// // // // // // // let products = ["Keyboard", "Mouse", "Pen", "Pad", "Monitor", "iPhone"];
// // // // // // // let i = 0;

// // // // // // // for (;;) {
// // // // // // //   console.log(products[i]);
// // // // // // //   i++;
// // // // // // //   if (i === products.length) break;
// // // // // // // }

// // // // // // /*
// // // // // //   Products Practice
// // // // // // */

// // // // // // let products = ["Keyboard", "Mouse", "Pen", "Pad", "Monitor", "iPhone"];
// // // // // // let colors = ["Red", "Green", "Blue"];
// // // // // // let showCount = 3;

// // // // // // document.write(`<h1>Show ${showCount} Products</h1>`);

// // // // // // for (let i = 0; i < showCount; i++) {
// // // // // //   document.write(`<div>`);
// // // // // //   document.write(`<h3>[${i + 1}] ${products[i]}</h3>`);
// // // // // //   for (let j = 0; j < colors.length; j++) {
// // // // // //     document.write(`<p>${colors[j]}</p>`);
// // // // // //   }
// // // // // //   document.write(`<p>${colors.join(" | ")}</p>`);
// // // // // //   document.write(`</div>`);
// // // // // // }


// // // // // /*
// // // // //   Products Practice
// // // // // */

// // // // // // let products = ["Keyboard", "Mouse", "Pen", "Pad", "Monitor", "iPhone"];
// // // // // // let colors = ["Red", "Green", "Blue"];
// // // // // // let showCount = 3;

// // // // // // document.write(`<h1>Show ${showCount} Products</h1>`);

// // // // // // for (let i = 0; i < showCount; i++) {
// // // // // //   document.write(`<div>`);
// // // // // //   document.write(`<h3>[${i + 1}] ${products[i]}</h3>`);
// // // // // //   for (let j = 0; j < colors.length; j++) {
// // // // // //     document.write(`<p>${colors[j]}</p>`);
// // // // // //   }
// // // // // //   document.write(`<p>${colors.join(" | ")}</p>`);
// // // // // //   document.write(`</div>`);
// // // // // // }

// // // // // /*
// // // // //   Loop
// // // // //   - While
// // // // // */

// // // // // let products = ["Keyboard", "Mouse", "Pen", "Pad", "Monitor", "iPhone"];

// // // // // let index = 0;

// // // // // while (index < products.length) {
// // // // //   console.log(products[index]);
// // // // //   index += 1;
// // // // // }



// // // // // /*
// // // // //   Loop
// // // // //   - Do / While
// // // // // */

// // // // // let products = ["Keyboard", "Mouse", "Pen", "Pad", "Monitor", "iPhone"];

// // // // // let i = 0;

// // // // // do {
// // // // //   console.log(i);
// // // // //   i++;
// // // // // } while (false);

// // // // // console.log(i);

// // // // /*
// // // //   Function
// // // //   - What Is Function ?
// // // //   - User-Defined vs Built In
// // // //   - Syntax + Basic Usage
// // // //   - Example From Real Life
// // // //   - Parameter + Argument
// // // //   - Practical Example
// // // // */

// // // // function sayHello(userName) {
// // // //   console.log(`Hi ${userName}`);
// // // // }

// // // // sayHello("Osama");
// // // // sayHello("Sayed");
// // // // sayHello("Ali");




// // // // /*
// // // //   Function Advanced Examples
// // // // */

// // // // function sayHello(userName, age) {
// // // //   if (age < 20) {
// // // //     console.log(`App is Not Suitable For You`);
// // // //   } else {
// // // //     console.log(`Hello ${userName} Your Age is ${age}`);
// // // //   }
// // // // }

// // // // sayHello("Osama", 38);
// // // // sayHello("Sayed", 40);
// // // // sayHello("Ali", 18);

// // // // function generateYears(start, end, exclude) {
// // // //   for (let i = start; i <= end; i++) {
// // // //     if (i === exclude) {
// // // //       continue;
// // // //     }
// // // //     console.log(i);
// // // //   }
// // // // }

// // // // generateYears(1982, 2021, 2020);





// // // // /*
// // // //   Function
// // // //   - Return
// // // //   - Automatic Semicolon Insertion [No Line Terminator Allowed]
// // // //   - Interrupting
// // // // */

// // // // function generate(start, end) {
// // // //   for (let i = start; i <= end; i++) {
// // // //     if (i === 15) {
// // // //       return `Interrupting`;
// // // //     }
// // // //     console.log(i);
// // // //   }
// // // // }

// // // // generate(10, 20);

// // // // /*
// // // //   Function
// // // //   - Default Function Parameters
// // // //   - Function Parameters Default [Undefined]
// // // //   - Old Strategies [Condition + Logical Or]
// // // //   - ES6 Method
// // // // */

// // // // function sayHello(username = "Unknown", age = "Unknown") {
// // // //   // if (age === undefined) {
// // // //   //   age = "Unknown";
// // // //   // }
// // // //   // age = age || "Unknown";
// // // //   return `Hello ${username} Your Age Is ${age}`;
// // // // }

// // // // console.log(sayHello());








// // // // /*
// // // //   Function
// // // //   - Rest Parameters
// // // //   - Only One Allowed
// // // //   - Must Be Last Element
// // // // */

// // // // function calc(...numbers) {
// // // //   // console.log(Array.isArray(numbers));
// // // //   let result = 0;
// // // //   for (let i = 0; i < numbers.length; i++) {
// // // //     result += numbers[i]; // result = result + numbers[i]
// // // //   }
// // // //   return `Final Result Is ${result}`;
// // // // }

// // // // console.log(calc(10, 20, 10, 30, 50, 30));



// // // // /*
// // // //   Function Advanced Practice
// // // //   - Parameters
// // // //   - Default
// // // //   - Rest
// // // //   - Loop
// // // //   - Condition
// // // // */

// // // function showInfo(us = "Un", ag = "Un", rt = 0, show = "Yes", ...sk) {
// // //   document.write(`<div>`);
// // //   document.write(`<h2>Welcome, ${us}</h2>`);
// // //   document.write(`<p>Age: ${ag}</p>`);
// // //   document.write(`<p>Hour Rate: $${rt}</p>`);
// // //   if (show === "Yes") {
// // //     if (sk.length > 0) {
// // //       document.write(`<p>Skills: ${sk.join(" | ")}</p>`);
// // //     } else {
// // //       document.write(`<p>Skills: No Skills</p>`);
// // //     }
// // //   } else {
// // //     document.write(`<p>Skills Is Hidden</p>`);
// // //   }
// // //   document.write(`</div>`);
// // // }

// // // showInfo("Osama", 38, 20, "yes", "Html", "CSS");



// // /*
// //   Function
// //   - Anonymous Function
// //   - Calling Named Function vs Anonymous Function
// //   - Argument To Other Function
// //   - Task Without Name
// //   - SetTimeout
// // */

// // let calculator = function (num1, num2) {
// //   return num1 + num2;
// // };

// // console.log(calculator(10, 20));

// // function sayHello() {
// //   console.log("Hello Osama");
// // }

// // document.getElementById("show").onclick = sayHello;

// // setTimeout(function elzero() {
// //   console.log("Good");
// // }, 2000);


// /*
//   Function
//   - Function Inside Function
//   - Return Function
// */

// // Example 1

// // function sayMessage(fName, lName) {
// //   let message = `Hello`;
// //   // Nested Function
// //   function concatMsg() {
// //     message = `${message} ${fName} ${lName}`;
// //   }
// //   concatMsg();
// //   return message;
// // }

// // console.log(sayMessage("Osama", "Mohamed"));

// // // Example 2

// // function sayMessage(fName, lName) {
// //   let message = `Hello`;
// //   // Nested Function
// //   function concatMsg() {
// //     return `${message} ${fName} ${lName}`;
// //   }
// //   return concatMsg();
// // }

// // console.log(sayMessage("Osama", "Mohamed"));

// // // Example 3

// // function sayMessage(fName, lName) {
// //   let message = `Hello`;
// //   // Nested Function
// //   function concatMsg() {
// //     function getFullName() {
// //       return `${fName} ${lName}`;
// //     }
// //     return `${message} ${getFullName()}`;
// //   }
// //   return concatMsg();
// // }

// // console.log(sayMessage("Osama", "Mohamed"));








// // /*
// //   Function
// //   - Arrow Function
// //   -- Regular vs Arrow [Param + No Param]
// //   -- Multiple Lines
// // */

// // let print = function () {
// //   return 10;
// // };

// // let print = () => 10;

// // let print = function (num) {
// //   return num;
// // };

// // let print = num => num;

// // let print = function (num1, num2) {
// //   return num1 + num2;
// // };

// // let print = (num1, num2) => num1 + num2;

// // console.log(print(100, 50));




// /*
//   Scope
//   - Global And Local Scope
// */

// // var a = 1;
// // let b = 2;

// // function showText() {
// //   var a = 10;
// //   let b = 20;
// //   console.log(`Function - From Local ${a}`);
// //   console.log(`Function - From Local ${b}`);
// // }

// // console.log(`From Global ${a}`);
// // console.log(`From Global ${b}`);

// // showText();

// /*
//   Scope
//   - Block Scope [If, Switch, For]
// */
// // var x = 10;

// // if (10 === 10) {
// //   let x = 50;
// //   console.log(`From If Block ${x}`);
// // }

// // console.log(`From Global ${x}`);

// /*
//   Scope
//   - Lexical Scope

//   Search
//   - Execution Context
//   - Lexical Environment
// */

// // function parent() {
// //   let a = 10;

// //   function child() {
// //     console.log(a);
// //     console.log(`From Child ${b}`);

// //     function grand() {
// //       let b = 100;
// //       console.log(`From Grand ${a}`);
// //       console.log(`From Grand ${b}`);
// //     }
// //     grand();
// //   }
// //   child();
// // }
// // parent();


// /*
//   Higher Order Functions
//   ---> is a function that accepts functions as parameters and/or returns a function.

//   - Map
//   --- method creates a new array
//   --- populated with the results of calling a provided function on every element
//   --- in the calling array.

//   Syntax map(callBackFunction(Element, Index, Array) { }, thisArg)
//   - Element => The current element being processed in the array.
//   - Index => The index of the current element being processed in the array.
//   - Array => The Current Array

//   Notes
//   - Map Return A New Array

//   Examples
//   - Anonymous Function
//   - Named Function

// */

// // let myNums = [1, 2, 3, 4, 5, 6];

// // let newArray = [];

// // for (let i = 0; i < myNums.length; i++) {
// //   newArray.push(myNums[i] + myNums[i]);
// // }

// // console.log(newArray);

// // Same Idea With Map

// // let addSelf = myNums.map(function (element, index, arr) {
// //   // console.log(`Current Element => ${element}`);
// //   // console.log(`Current Index => ${index}`);
// //   // console.log(`Array => ${arr}`);
// //   // console.log(`This => ${this}`);
// //   return element + element;
// // }, 10);

// // let addSelf = myNums.map((a) => a + a);

// // // console.log(addSelf);

// // function addition(ele) {
// //   return ele + ele;
// // }

// // let add = myNums.map(addition);

// // console.log(add);


// /*
//   Map
//   - Swap Cases
//   - Inverted Numbers
//   - Ignore Boolean Value
// */

// // let swappingCases = "elZERo";
// // let invertedNumbers = [1, -10, -20, 15, 100, -30];
// // let ignoreNumbers = "Elz123er4o";

// // let sw = swappingCases
// //   .split("")
// //   .map(function (ele) {
// //     // Condition ? True : False
// //     return ele === ele.toUpperCase() ? ele.toLowerCase() : ele.toUpperCase();
// //   })
// //   .join("");

// // Arrow Function Version

// // let sw = swappingCases
// //   .split("")
// //   .map((a) => (a === a.toUpperCase() ? a.toLowerCase() : a.toUpperCase()))
// //   .join("");

// // console.log(sw);

// // let inv = invertedNumbers.map(function (ele) {
// //   return -ele;
// // });

// // console.log(inv);

// // let ign = ignoreNumbers
// //   .split("")
// //   .map(function (ele) {
// //     return isNaN(parseInt(ele)) ? ele : "";
// //   })
// //   .join("");

// // console.log(ign);


// // let user = {
// //   //properties
// //   theName: "Omar",
// //   theAge: 15,
// //   //Methods
// //   sayHello: function() {
// //     console.log(`Hello`);
// //   },
// // };

// // console.log(user.theName);
// // console.log(user.theAge);
// // console.log(user.sayHello())




// // let myVar = "country"

// //  let user = {
// //    //properties
// //    theName: "Omar",
// //    country: 'KSA',
// // };

// // console.log(user.theName);


// // console.log(user.myVar);


// // console.log(user[myVar]);


// /*
//   Object
//   - Nested Object And Trainings
// */

// // let available = true;

// // let user = {
// //   name: "Osama",
// //   age: 38,
// //   skills: ["HTML", "CSS", "JS"],
// //   available: false,
// //   addresses: {
// //     ksa: "Riyadh",
// //     egypt: {
// //       one: "Cairo",
// //       two: "Giza",
// //     },
// //   },
// //   checkAv: function () {
// //     if (user.available === true) {
// //       return `Free For Work`;
// //     } else {
// //       return `Not Free`;
// //     }
// //   },
// // };

// // console.log(user.name);
// // console.log(user.age);
// // console.log(user.skills);
// // console.log(user.skills.join(" | "));
// // console.log(user.skills[2]); // Access With Index
// // console.log(user.addresses.ksa);
// // console.log(user.addresses.egypt.one);
// // console.log(user["addresses"].egypt.one);
// // console.log(user["addresses"]["egypt"]);
// // console.log(user["addresses"]["egypt"]["one"]);

// // console.log(user.checkAv());


/*
  Object
  - Create With New Keyword new Object();
*/

// let user = new Object({
//   age: 20,
// });

// console.log(user);

// user.age = 38;
// user["country"] = "Egypt";

// user.sayHello = function () {
//   return `Hello`;
// };

// console.log(user);
// console.log(user.age);
// console.log(user.country);
// console.log(user.sayHello());

/*
  Function this Keyword
  - this Introduction
  - this Inside Object Method
  --- When a function is called as a method of an object,
  --- its this is set to the object the method is called on.
  - Global Object
  - Test Variables With Window And This
  - Global Context
  - Function Context

  Search
  - Strict Mode
*/

// console.log(this);
// console.log(this === window);

// myVar = 100;

// console.log(window.myVar);
// console.log(this.myVar);

// function sayHello() {
//   console.log(this);
//   return this;
// }
// sayHello();

// console.log(sayHello() === window);

// document.getElementById("cl").onclick = function () {
//   console.log(this);
// };

// let user = {
//   age: 38,
//   ageInDays: function () {
//     console.log(this);
//     return this.age * 365;
//   },
// };

// console.log(user.age);
// console.log(user.ageInDays());



// /*
//   Object
//   - Create Object With Create Method
// */

// let user = {
//   age: 20,
//   doubleAge: function () {
//     return this.age * 2;
//   },
// };

// console.log(user);
// console.log(user.age);
// console.log(user.doubleAge());

// let obj = Object.create({});

// obj.a = 100;

// console.log(obj);

// let copyObj = Object.create(user);

// copyObj.age = 50;

// console.log(copyObj);
// console.log(copyObj.age);
// console.log(copyObj.doubleAge());








// /*
//   Object
//   - Create Object With Assign Method
// */

// let obj1 = {
//   prop1: 1,
//   meth1: function () {
//     return this.prop1;
//   },
// };

// let obj2 = {
//   prop2: 2,
//   meth2: function () {
//     return this.prop2;
//   },
// };

// let targetObject = {
//   prop1: 100,
//   prop3: 3,
// };

// let finalObject = Object.assign(targetObject, obj1, obj2);

// finalObject.prop1 = 200;
// finalObject.prop4 = 4;

// console.log(finalObject);

// let newObject = Object.assign({}, obj1, { prop5: 5, prop6: 6 });

// console.log(newObject);






// /*
//   DOM
//   - What Is DOM
//   - DOM Selectors
//   --- Find Element By ID
//   --- Find Element By Tag Name
//   --- Find Element By Class Name
//   --- Find Element By CSS Selectors
//   --- Find Element By Collection
//   ------ title
//   ------ body
//   ------ images
//   ------ forms
//   ------ links
// */

// let myIdElement = document.getElementById("my-div");
// let myTagElements = document.getElementsByTagName("p");
// let myClassElement = document.getElementsByClassName("my-span");
// let myQueryElement = document.querySelector(".my-span");
// let myQueryAllElement = document.querySelectorAll(".my-span");

// console.log(myIdElement);
// console.log(myTagElements[1]);
// console.log(myClassElement[1]);
// console.log(myQueryElement);
// console.log(myQueryAllElement[1]);

// console.log(document.title);
// console.log(document.body);
// console.log(document.forms[0].one.value);
// console.log(document.links[1].href);






// /*
//   DOM [Get / Set Elements Content And Attributes]
//   - innerHTML
//   - textContent
//   - Change Attributes Directly
//   - Change Attributes With Methods
//   --- getAttribute
//   --- setAttribute

//   Search
//   - innerText
// */

// let myElement = document.querySelector(".js");

// console.log(myElement.innerHTML);
// console.log(myElement.textContent);

// myElement.innerHTML = "Text From <span>Main.js</span> File";
// myElement.textContent = "Text From <span>Main.js</span> File";

// document.images[0].src = "https://google.com";
// document.images[0].alt = "Alternate";
// document.images[0].title = "Picture";
// document.images[0].id = "pic";
// document.images[0].className = "img";

// let myLink = document.querySelector(".link");

// console.log(myLink.getAttribute("class"));
// console.log(myLink.getAttribute("href"));

// myLink.setAttribute("href", "https://twitter.com");
// myLink.setAttribute("title", "Twitter");



// /*
//   DOM [Check Attributes]
//   - Element.attributes
//   - Element.hasAttribute
//   - Element.hasAttributes
//   - Element.removeAttribute
// */

// console.log(document.getElementsByTagName("p")[0].attributes);

// let myP = document.getElementsByTagName("p")[0];

// if (myP.hasAttribute("data-src")) {
//   if (myP.getAttribute("data-src") === "") {
//     myP.removeAttribute("data-src");
//   } else {
//     myP.setAttribute("data-src", "New Value");
//   }
// } else {
//   console.log(`Not Found`);
// }

// if (myP.hasAttributes()) {
//   console.log(`Has Attributes`);
// }

// if (document.getElementsByTagName("div")[0].hasAttributes()) {
//   console.log(`Has Attributes`);
// } else {
//   console.log(`Div Has No Attributes`);
// }






// /*
//   DOM [Create Elements]
//   - createElement
//   - createComment
//   - createTextNode
//   - createAttribute
//   - appendChild
// */

// let myElement = document.createElement("div");
// let myAttr = document.createAttribute("data-custom");
// let myText = document.createTextNode("Product One");
// let myComment = document.createComment("This Is Div");

// myElement.className = "product";
// myElement.setAttributeNode(myAttr);
// myElement.setAttribute("data-test", "Testing");

// // Append Comment To Element
// myElement.appendChild(myComment);

// // Append Text To Element
// myElement.appendChild(myText);

// // Append Element To Body
// document.body.appendChild(myElement);



/*
  DOM [Create Elements]
  - Practice Product With Heading And Paragraph
*/



// let myMainElement = document.createElement("div");
// let myHeading = document.createElement("h2");
// let myParagraph = document.createElement("p");

// let myHeadingText = document.createTextNode("Product Title");
// let myParagraphText = document.createTextNode("Product Description");

// // Add Heading Text
// myHeading.appendChild(myHeadingText);

// // Add Heading To Main Element
// myMainElement.appendChild(myHeading);

// // Add Paragraph Text
// myParagraph.appendChild(myParagraphText);

// // Add Paragraph To Main Element
// myMainElement.appendChild(myParagraph);

// myMainElement.className = "product";

// document.body.appendChild(myMainElement);


/*
  DOM [Deal With Childrens]
  - children
  - childNodes
  - firstChild
  - lastChild
  - firstElementChild
  - lastElementChild
*/

// let myElement = document.querySelector("div");

// console.log(myElement);
// console.log(myElement.children);
// console.log(myElement.children[0]);


// console.log(myElement.childNodes);
// console.log(myElement.childNodes[0]);

// console.log(myElement.firstChild);
// console.log(myElement.lastChild);

// console.log(myElement.firstElementChild);
// console.log(myElement.lastElementChild);



/*
  DOM [Events]
  - Use Events On HTML
  - Use Events On JS
  --- onclick
  --- oncontextmenu
  --- onmouseenter
  --- onmouseleave

  --- onload
  --- onscroll
  --- onresize

  --- onfocus
  --- onblur
  --- onsubmit
*/

// let myBtn = document.getElementById("btn");

// myBtn.onmouseleave = function () {
//   console.log("Clicked");
// };

// window.onresize = function () {
//   console.log("Scroll");
// };


/*
  DOM [Events]
  - Validate Form Practice
  - Prevent Default
*/

// let userInput = document.querySelector("[name='username']");
// let ageInput = document.querySelector("[name='age']");

// document.forms[0].onsubmit = function (e) {
//   let userValid = false;
//   let ageValid = false;

//   if (userInput.value !== "" && userInput.value.length <= 10) {
//     userValid = true;
//   }

//   if (ageInput.value !== "") {
//     ageValid = true;
//   }

//   if (userValid === false || ageValid === false) {
//     e.preventDefault();
//   }
// };

// document.links[0].onclick = function (event) {
//   console.log(event);
//   event.preventDefault();
// };



/*
  DOM [Class List]
  - classList
  --- length
  --- contains
  --- item(index)
  --- add
  --- remove
  --- toggle
*/

// let element = document.getElementById("my-div");

// console.log(element.classList);
// console.log(typeof element.classList);
// console.log(element.classList.contains("osama"));
// console.log(element.classList.contains("show"));
// console.log(element.classList.item("3"));

// element.onclick = function () {
//   element.classList.toggle("show");
// };



/*
  DOM [CSS]
  - style
  - cssText
  - removeProperty(propertyName) [Inline, Stylesheet]
  - setProperty(propertyName, value, priority)
*/

// let element = document.getElementById("my-div");

// element.style.color = "red";
// element.style.fontWeight = "bold";

// element.style.cssText = "font-weight: bold; color: green; opacity: 0.9";

// element.style.removeProperty("color");
// element.style.setProperty("font-size", "40px", "important");

// document.styleSheets[0].rules[0].style.removeProperty("line-height");
// document.styleSheets[0].rules[0].style.setProperty("background-color", "red", "important");







/*
  DOM [Deal With Elements]
  - before [Element || String]
  - after [Element || String]
  - append [Element || String]
  - prepend [Element || String]
  - remove
*/

// let element = document.getElementById("my-div");
// let createdP = document.createElement("p");

// element.remove();



/*
  DOM [Traversing]
  - nextSibling
  - previousSibling
  - nextElementSibling
  - previousElementSibling
  - parentElement
*/

// let span = document.querySelector(".two");

// console.log(span.parentElement);

// span.onclick = function () {
//   span.parentElement.remove();
// }


/*
  DOM [Cloning]
  - cloneNode(Deep)
*/

// let myP = document.querySelector("p").cloneNode(true);
// let myDiv = document.querySelector("div");

// myP.id = `${myP.id}-clone`;

// myDiv.appendChild(myP);



/*
  DOM [Add Event Listener]
  - addEventListener
  - Use Without On
  - Attach Multiple Events
  - Error Test

  Search
  - Capture & Bubbling JavaScript
  - removeEventListener
*/

let myP = document.querySelector("p");

// myP.onclick = one;
// myP.onclick = two;

// function one() {
//   console.log("Message From OnClick 1");
// }
// function two() {
//   console.log("Message From OnClick 2");
// }

// window.onload = "Osama";

// myP.addEventListener("click", function () {
//   console.log("Message From OnClick 1 Event");
// });

// myP.addEventListener("click", one);
// myP.addEventListener("click", two);

// myP.addEventListener("click", "String"); // Error

// myP.onclick = function () {
//   let newP = myP.cloneNode(true);
//   newP.className = "clone";
//   document.body.appendChild(newP);
// };

// // let cloned = document.querySelector(".clone"); // Error

// // cloned.onclick = function () {
// //   console.log("Iam Cloned");
// // };

// document.addEventListener("click", function (e) {
//   if (e.target.className === "clone") {
//     console.log("Iam Cloned");
//   }
// });

// ---------- body ----------
document.body.style.margin = "0";
document.body.style.fontFamily = "Arial, Helvetica, sans-serif";
document.body.style.backgroundColor = "#f5f5f5";

// ---------- Header ----------
let header = document.createElement("header");
header.style.backgroundColor = "white";
header.style.padding = "10px 20px";
header.style.borderBottom = "1px solid #ddd";

let container = document.createElement("div");
container.style.display = "flex";
container.style.justifyContent = "space-between";
container.style.alignItems = "center";
container.style.maxWidth = "1000px";
container.style.margin = "auto";

let logo = document.createElement("h2");
logo.textContent = "Elzero";
logo.style.color = "#009688";
logo.style.margin = "0";

let nav = document.createElement("nav");
["Home", "About", "Service", "Contact"].forEach((text) => {
  let link = document.createElement("a");
  link.textContent = text;
  link.href = "#";
  link.style.textDecoration = "none";
  link.style.color = "#333";
  link.style.marginLeft = "15px";
  link.style.fontSize = "14px";
  nav.appendChild(link);
});

container.appendChild(logo);
container.appendChild(nav);
header.appendChild(container);
document.body.appendChild(header);

// ---------- Products ----------
let products = document.createElement("div");
products.style.display = "grid";
products.style.gridTemplateColumns = "repeat(3, 1fr)";
products.style.gap = "15px";
products.style.maxWidth = "1000px";
products.style.margin = "20px auto";

for (let i = 1; i <= 15; i++) {
  let product = document.createElement("div");
  product.textContent = i;
  product.style.backgroundColor = "white";
  product.style.textAlign = "center";
  product.style.padding = "30px 0";
  product.style.border = "2px solid #eee";
  product.style.borderRadius = "6px";
  product.style.fontWeight = "bold";
  product.style.fontSize = "20px";

  let span = document.createElement("span");
  span.textContent = "Product";
  span.style.display = "block";
  span.style.marginTop = "5px";
  span.style.color = "#888";
  span.style.fontSize = "12px";

  product.appendChild(span);
  products.appendChild(product);
}

document.body.appendChild(products);

// ---------- Footer ----------
let footer = document.createElement("footer");
footer.textContent = "Copyright 2021";
footer.style.backgroundColor = "#009688";
footer.style.color = "white";
footer.style.textAlign = "center";
footer.style.padding = "10px 0";
footer.style.fontSize = "14px";

document.body.appendChild(footer);
