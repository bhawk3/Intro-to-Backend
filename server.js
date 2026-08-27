const express = require("express")
const app = express()
const PORT = 3000

//middleware
app.use(express.json())
app.use(express.static('public'))
app.use(require('cors')())
app.use(mw) // This means all fnx have to use middleware

function mw(req, res, next) {
    console.log("HIT THE MIDDLEWARE")
    const {id} = req.params
    if ( id !== 8 ) {
        return res.sendStatus(403)
    }
    next()
}

//Temp Database
const db = []

//SCHEDULER
function cron(ms, fn) {
    async function cb() {
        clearTimeout(timeout)
        await fn()
        timeout = setTimeout(cb, ms)

    }
        let timeout = setTimeout(cb, ms)
return () => {}


}

function consoleDB() {
    console.log('DB= ', db)
}
//cron(1000, consoleDB)

app.get('/', (req, res) => {
  console.log("You have reached the home route: GET") 
    res.status(200)
})

app.post('/api/info', (req, res) => {
    const { information } = req.body
    console.log("The message was", information )
    db.push(information)
    console.log('DB: ', db)
    res.status(200).json({"yourmessage": information})
})

app.put('/api', (req, res) => {

})


/*Basically saying before you go into the delete route hit the middleware */
app.delete("/delete/:id", mw, (req, res) => {
    const { id } = req.params
    console.log("What do you want to delete?", id)
    res.sendStatus(200)
})

app.listen(PORT, () => console.log(`Server has started on port: ${PORT}`))