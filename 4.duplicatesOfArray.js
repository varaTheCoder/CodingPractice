//How to find duplicate elements in a given array

const a = [10, 4, 5, 3, 4, 7, 5];

//Using Set and Filter
function findDuplicates(arr) {
    let seen = new Set();

    return arr.filter((item) => {
        if (seen.has(item)) {
            return true;
        } else {
            seen.add(item);
        }
    });
}

let duplicates = findDuplicates(a);

console.log("using Set and Filter    " + duplicates);

//2. Using an Object to Track Frequencies
function findDuplicatesUsingObj(arr) {
    let duplicates = [];
    let ObjCounts = {};

    for (item of arr) {
        if (ObjCounts[item]) {
            ObjCounts[item] == ObjCounts[item]++;
        } else {
            ObjCounts[item] = 1;
        }
    }

    for (let key in ObjCounts) {
        if (ObjCounts[key] == 2) {
            duplicates.push(key);
        }
    }

    return duplicates;
}

let duplicateUsingObj = findDuplicatesUsingObj(a);

console.log("Duplicates Using Obj  " + duplicateUsingObj);

//3. Using a Set for Seen and Duplicates
function findDuplicatesUsingSet(arr) {
    let seen = new Set();
    let duplicates = new Set();
    for (let item of arr) {
        if (seen.has(item)) {
            duplicates.add(item);
        } else {
            seen.add(item);
        }
    }

    return Array.from(duplicates);
}
let duplicatesUsingSets = findDuplicatesUsingSet(a);
console.log("findDuplicatesUsingSet   " + duplicatesUsingSets);
