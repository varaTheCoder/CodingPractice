//19.	How can you extract a few fields from the given JSON object and form a new array?

const jsonArray = [
    { id: 1, name: "John", age: 25, city: "New York" },
    { id: 2, name: "Jane", age: 30, city: "Los Angeles" },
    { id: 3, name: "Mike", age: 35, city: "Chicago" }
  ];

  const newObj = [];


  jsonArray.map((item) => {
    let newItem = {"id": item.id, "name": item.name}
     newObj.push(newItem)
  })

  console.log(newObj)



  //------------Simple logic------------------

  const simplArrry = jsonArray.map(({id, name}) => ({id, name}))
  console.log(simplArrry)