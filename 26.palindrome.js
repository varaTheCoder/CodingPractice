//26.	Write a function to check if a given string is Palindrome or not?



function isPalindrom (str) {
    const reverstr = str.split().reverse()
    console.log(reverstr)

if(str == reverstr)
    console.log('Palindrome')
else
console.log('Not Palindrome')
}

//isPalindrom('liril')

isPalindrom('abc')

