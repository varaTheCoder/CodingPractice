//multiply(2)(3)(4)

// if number of arguments fix
function multiply(a) {
    return function (b){
        return function(c)
        {
            return a * b * c;
        }
        
    }
} 

// if multiple number of arguments

function multiplyfunc(a){
    return function(b) {
        if(b != undefined) {
            return multiplyfunc(a*b)
        }
        return a;
    }
   
}

console.log(multiply(2)(3)(4))
console.log(multiplyfunc(2)(3)(4)())