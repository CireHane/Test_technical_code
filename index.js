import express from 'express'
import cors from 'cors'

const app = express()
const port = 3000

app.use(express.json())
app.use(cors())

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.post('/ganjil', (req, res) => {
  const {num} = req.body
//   console.log(num)
  var out = ""
  for (let i = 0; i <= num; i+=2) {
      out += ` ${i}`
  }
//   console.log(out)
  res.send({output: out})

})

app.post('/prime', (req, res) => {
  const {num} = req.body
  var out = ""
  if(num<2){
    res.send({output:""})
    return
  }

  for (let i = 2; i <= num; i++) {
    var p = true
    if((i%2==0 && i!=2) || (i%3==0 && i!=3)){
        continue
    }
    for (let j = 2; j < i; j++) {
        if(i%j==0){
            p=false
            break
        }
    }
    if(p){
        out += ` ${i}`
    }
  }
  console.log(out)
  res.send({output: out})

})

app.post('/tri', (req, res) => {
  var {num} = req.body
  num = num.toString()
  var out = ""
  
  if(num.length <= 0){
    res.send({output: ""})
    return
  }

  for (let i = 0; i < num.length; i++) {
    var z = ""
    for(let j = 0; j <= i; j++){
        z+="0"
    }
    out += `${num[i]}${z}<br>`
  }
  console.log(out)
  res.send({output: out})

})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})