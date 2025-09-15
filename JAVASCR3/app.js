//  ARRAY
// Q1
//  var array =[]


// Q2
//  var arrayobject= new array();

// Q3
// var array=["github",'frogy',"harry"]


// Q4
// var array=[209888,39999,50000,20000,1000]


// Q5
// var array=[raza,nimran,hamza]






// Q6
// var array=[Car,bike ,helicopter,130,43,'frogy',"harry"]





// Q7
// var array=["<h1>Qualification</h1>","<br>","(1)SSC","<br>","(2)HSC","<br>","(3)BCS","<br>","(4)BS","<br>","(5)BECOM","<br>","(6)MS"]
// document.write(array)





// Q8
// var Studentname=["Jhon","Tony","Michale"]
// var obtained=[230,480,320]
// var persentage=[obtained[0]/500 *100+'%',obtained[1]/500 *100+'%',obtained[2]/500 *100+'%']
// document.write("source of"+" "+Studentname[2]+" "+"is"+" "+obtained[2]+' '+"persentage:"+" "+persentage[2]+'<br>'+
//     "source of"+" "+Studentname[0]+" "+"is"+" "+obtained[0]+' '+"persentage:"+" "+persentage[0]+'<br>'+
//     "source of"+" "+Studentname[1]+" "+"is"+" "+obtained[1]+' '+"persentage:"+" "+persentage[1]+'<br>'
// )


//Q9 
// var colors = ["red", "green", "blue", "yellow", "purple"];


//  a.
// var
//  colorToAddStart = prompt("Enter a color to add to the beginning:");
// colors.unshift(colorToAddStart);
// console.log("Updated array:", colors);

//  b. 
// var
//  colorToAddEnd = prompt("Enter a color to add to the end:");
// colors.push(colorToAddEnd);
// console.log("Updated array:", colors);

// c
// colors.unshift("black", "white");
// console.log("Updated array with two colors at the beginning:", colors);

// d
// colors.shift();
// console.log("Updated array after deleting the first color:", colors);

// e
// colors.pop();
// console.log("Updated array after deleting the last color:", colors);

// 
// var
//  colorToAddIndex = prompt("Enter a color to add:");
// var
//  indexToAdd = parseInt(prompt("Enter the index to add the color at:"));
// colors.splice(indexToAdd, 0, colorToAddIndex);
// console.log("Updated array with color at a specific index:", colors);

// g
// var
//  indexToDelete = parseInt(prompt("Enter the index to start deleting colors from:"));
// var
//  countToDelete = parseInt(prompt("Enter how many colors to delete:"));
// colors.splice(indexToDelete, countToDelete);
// console.log("Updated array after deleting colors:", colors);










// Q10
// let studentScores = [320, 230, 480, 120];
// console.log("Scores of Students:", studentScores.toString());

// studentScores.sort((a, b) => a - b);
// console.log("Ordered Scores of Students:", studentScores.toString());







// 11
// let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
// console.log("Cities list:", cities.toString());


// let selectedCities = cities.slice(2, 4); 

// console.log("Selected cities list:", selectedCities.toString());





// Q12
// let arr = ["This", "is", "my", "cat"];
// let myString = arr.join(" ");
// console.log("Array:", arr.toString());
// console.log("String:", myString);





// Q13
// let myQueue = [];


// myQueue.push("First");
// myQueue.push("Second");
// myQueue.push("Third");


// let firstValue = myQueue.shift();
// let secondValue = myQueue.shift();
// let thirdValue = myQueue.shift();

// console.log("First value retrieved:", firstValue);
// console.log("Second value retrieved:", secondValue);
// console.log("Third value retrieved:", thirdValue);
// console.log("Final array after all values are accessed:", myQueue);