const employees = [
    { id: 1, name: "Alice", managerId: null },
    { id: 2, name: "Bob", managerId: 1 },
    { id: 3, name: "Charlie", managerId: 2 },
    { id: 4, name: "David", managerId: 3 },
    { id: 5, name: "Eve", managerId: 4 },
    { id: 6, name: "Frank", managerId: 5 },
  ];
  

  function getManagers(employees, empID, managers) {

    let managerIDS = managers;
    const employee = employees.find(emp => emp.id == empID);
 
    const managerId = employee != undefined ? employee.managerId : null;

    if(managerId != null) {
        getManagers(employees, managerId, managerIDS)
        managerIDS.push(managerId)
    }
   
        return managers;
    
   
  }
  

  console.log(getManagers(employees, 5, []))