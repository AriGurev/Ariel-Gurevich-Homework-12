const out = document.getElementById("output");

function log(text) {
    out.textContent += text + "\n";
}

//task 1 (map)
log("TASK 1:");

let numbers = [3, 10, 6, 14, 9, 21, 5, 33];

numbers.map((num, index) => {
    if (num % 3 === 0) {
        log("Number divisible by 3: " + num + " | position: " + index);
    }
});


//task 2 (map)
log("\nTASK 2:");

let letters = ["A", "B", "c", "d", "E"];
let resultLetters = letters.map(letter => {
    if (letter === letter.toUpperCase()) {
        return "U"; 
    } else {
        return "L"; 
    }
});

log("Original: " + letters.join(" "));
log("Result:   " + resultLetters.join(" "));


//task 3 (map)
log("\nTASK 3:");

let arr3 = ["a", "b", "c", "d", "e", "f"];
let newArr3 = arr3.map((value, index) => {
    if (index % 2 === 0) {
        return index;    
    }
    return value;       
});

log("Original: " + arr3.join(" "));
log("Result:   " + newArr3.join(" "));


//task 4 (filter)
log("\nTASK 4:");

function over18(ages) {
    return ages.filter(age => age > 18);
}

let ages = [12, 25, 17, 30, 19];
log("Result (over 18): " + over18(ages).join(", "));


//task 5 (filter)
log("\nTASK 5:");

function removeIndex3(arr) {
    return arr.filter((value, index) => index !== 3);
}

let arr5 = [2, 4, 1, 2, 7, 2, 8];
log("Original: " + arr5.join(", "));
log("Result:   " + removeIndex3(arr5).join(", "));


//task 6 (spread)
log("\nTASK 6:");

let names = ["Ariel", "Dana"];

function addName(newName) {
    names = [...names, newName];  
}

addName("Maya");

log("Names after adding: " + names.join(", "));


//task 7 (spread)
log("\nTASK 7:");

let arrA = ["Tom", "Avi"];
let arrB = ["Rina", "Sara"];

let combined = [...arrA, ...arrB];

log("Combined array: " + combined.join(", "));
