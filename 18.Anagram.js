// 18.Given two strings, how can you check if the strings are anagram for each other?

function areAnagrams(str1, str2) {
    const sortedstr = str1.split('').sort().join();
    const sortdstr2 = str2.split('').sort().join();

    if(sortedstr == sortdstr2)
        return true
    else 
    return false
}




console.log(areAnagrams('listen', 'silent')); // Output: true
console.log(areAnagrams('hello', 'world'));   // Output: false