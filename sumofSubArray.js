const array = [1,2,3,7,5];

function subArraySum(arr, target) {
    let start = 0;
    let sum = 0;

    for(var end=0; end < arr.length; end++) {
        sum = sum + arr[end];

        while (sum > target && start <= end) {
            sum = sum - arr[start];
            start ++
        }

        if(sum == target)
            return [start + 1, end + 1]
    }

    return [-1]
}


console.log(subArraySum(array, 12))


function hasZeroSumSubarray(arr) {
    const prefixSums = new Set();
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
        

        // Check if prefix sum is 0 or already exists in the set
        if (sum === 0 || prefixSums.has(sum)) {
            return true;
        }

        // Add the current prefix sum to the set
        prefixSums.add(sum);
       
    }

    return false;
}

// Example usage:

// console.log(hasZeroSumSubarray(array)); // Output: true

// const array2 = [1, 2, 3];
// console.log(hasZeroSumSubarray(array2)); // Output: false