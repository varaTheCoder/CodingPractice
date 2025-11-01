
const xyz = [
    {id : 1,
    name : 'abc'},
    {id : 2,
    name : 'abcd'},
    {id : 3,
    name : 'abcde'},
    {id : 1,
    name : 'abc'},
    {id : 2,
    name : 'abcd'},
    {id : 3,
    name : 'abcde'},
    ];
    
    
    const aggregatedMap = xyz.reduce((acc, obj) => {
        if (!acc[obj.id]) {
          acc[obj.id] = { ...obj }; // Initialize with the first occurrence
        } else {
          // Aggregate by concatenating the names
          acc[obj.id].id+= obj.id;
        }
        return acc;
      }, {});
      
    console.log(Object.values(aggregatedMap))

    // Id’s with same values should be added to form a new array
    
    
    
    // const xyz = [ 
    //   {id: 1, name: 'abc'}, 
    //   {id: 2, name: 'abcd'}, 
    //   {id: 3, name: 'abcde'}, 
    //   {id: 1, name: 'abc'}, 
    //   {id: 2, name: 'abcd'}, 
    //   {id: 3, name: 'abcde'}, 
    // ]; 
     
    