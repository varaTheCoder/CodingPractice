	//23.How to empty an array?

    const arr1 = [24,23,46];


    const arr2 = [24,23,46];
    const arr3 = [24,23,46];
    const arr4 = [24,23,46];

    arr1 = [];

    arr2.length = 0;

    arr3.splice(0, arr3.length) //splice modifies with original array

    while (arr4.length) {
        arr4.pop();
      }

    console.log(arr1);
    console.log(arr2);
    console.log(arr3);
    console.log(arr4);
    

