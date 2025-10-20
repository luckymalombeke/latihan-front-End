let people = ["Greg", "Mary", "Devon", "James"];

// 1. Using a for-loop, iterate through this array and console.log all of the people.
for (let i = 0; i < people.length; i++) {
  console.log(people[i]);
}

// 2. Using a forEach(), iterate through this array and console.log all of the people.
people.forEach(function(person) {
  console.log(person);
});

// 3. Write the command to remove "Greg" from the array.
people.shift();   // ["Mary", "Devon", "James"]

// 4. Write the command to remove "James" from the array.
people.pop();     // ["Mary", "Devon"]

// 5. Write the command to add "Matt" to the front of the array.
people.unshift("Matt");   // ["Matt", "Mary", "Devon"]

// 6. Write the command to add your name to the end of the array.
people.push("Lucky");   // ["Matt", "Mary", "Devon", "Lucky"]

// 7. Using a for-loop, iterate through this array and after console.log-ing "Mary", exit from the loop.
for (let i = 0; i < people.length; i++) {
  console.log(people[i]);
  if (people[i] === "Mary") {
    break;
  }
}

// 8. Write the command to make a copy of the array using slice. 
// The copy should NOT include "Mary" or "Matt".
let newPeople = people.slice(2);  // ["Devon", "Lucky"]

// 9. Redefine the people variable with the original value
people = ["Greg", "Mary", "Devon", "James"];

// Remove "Devon" and add "Elizabeth" and "Artie"
people.splice(2, 1, "Elizabeth", "Artie");
// ["Greg", "Mary", "Elizabeth", "Artie", "James"]

// Remove "Greg", Add "Matt" at front, replace "James" with "Lucky"
people.shift(); // remove "Greg"
people.unshift("Matt"); // add "Matt" at front
people.pop(); // remove "James"
people.push("Lucky"); // add your name

// Final array after step 9
// ["Matt", "Mary", "Elizabeth", "Artie", "Lucky"]

// 10. Create a new variable withBob and set it equal to the people array concatenated with "Bob".
let withBob = people.concat("Bob");
// ["Matt", "Mary", "Elizabeth", "Artie", "Lucky", "Bob"]

console.log(withBob);
///object excercise
let programming ={
    languages: ["JavaScript", "Python", "Ruby"],
isChallenging: true,
isRewarding: true,
difficulty: 8,
jokes: "http://stackoverflow.com/questions/234075/what-is-your-best-programmer-joke"
}
// 1. Add "Go" to the end
programming.languages.push("Go");

// 2. Change difficulty to 7
programming["difficulty"] = 7;

// 3. Remove jokes
delete programming.jokes;

// 4. Add isFun = true
programming.isFun = true;

// 5. Map languages with index
let updatedLanguages = programming.languages.map((lang, index) => {
  return index + " - " + lang;
});

console.log(programming);
console.log(updatedLanguages);


