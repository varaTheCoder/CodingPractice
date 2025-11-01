//20.	Filter the given object based on certain conditions and return the corresponding object?

const people = [
    { id: 1, name: "John", age: 25, city: "New York" },
    { id: 2, name: "Jane", age: 30, city: "Los Angeles" },
    { id: 3, name: "Mike", age: 35, city: "Chicago" },
    { id: 4, name: "Sara", age: 20, city: "Boston" }
  ];


 const filtd = people.filter((person) => person.age > 25)

 console.log(filtd)