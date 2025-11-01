const arr= [5,6,8,8,2,5];


let max =  arr[0];
let uniqueArray = []
function maxAndUniqueArray () {
    for(var i=0; i<arr.length;i++){
        if(! uniqueArray.includes(arr[i])) {
            uniqueArray.push(arr[i])

            if(max < arr[i] ) {
                max = arr[i]
            }
        }
           
    }
}


maxAndUniqueArray();

console.log(max)
console.log(uniqueArray)