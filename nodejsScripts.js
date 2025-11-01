const express = require('express')
const cors = require('cors')
const { sourceMapsEnabled } = require('process')
const app = express()
app.use(express.json())
app.use(cors())

app.use('/api' , authroute )
app.use('/product' , productRoute )


app.get('/produtslist', validatetoken, (req,res) => {


    //from FE send local stored token along with authorization header
})

Router.get('/login', (req, res) => {

    //insert data into DB
    // Then generate JWT token with
    jwt.sign()


    //the send JWT token back
    
    //At FE leevel store token in localstorage

})


const validatetoke = (req, res, next) => {
    jwt.verify ()
   // req.userid and jwt verified id  same then call the 
    next()

}


app.get('/admin', checkrole('admin'), (req,res) => {

})


const checkrole = (requiredrole) => {
    return (req,res,next) => {
            // find the userrole 
    }
}