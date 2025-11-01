const obj = {
    name: "test",
    address: {
        personal: "abc",
        office: {
            building: 'random',
            street: 'some street'
        }
    }
}



function flattenObj (objt, parent, res = {}) {
  
    for(var key in objt) {
        let propName = parent ? parent + '_' + key : key;

        if(typeof objt[key] == 'object') {
            flattenObj( objt[key], propName, res);
        }else{
            res[propName] = objt[key]
        }
       
    }

    return res;

}


console.log(flattenObj(obj,"",{}))



// Expected output:

// {
//     "user.key_value_map.CreatedDate": "123424",
//     "user.key_value_map.Department.Name": "XYZ"
// } 