// 22.	How to check if an object is present in an Array or not?

const array = [
    { id: 1, name: "John" },
    { id: 2, name: "Jane" },
    { id: 3, name: "Mike" }
  ];
  
  const objToFind = { id: 2, name: "Jane" };

  const isContain = array.some((obj) => (objToFind.id == obj.id && objToFind.name == obj.name)  )

  console.log(isContain);

  //-------------------------------------

  const isincludes =  array.some((obj) => JSON.stringify(obj) == JSON.stringify(objToFind))

  console.log(isincludes);

