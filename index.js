const express =require("express")
const cors =require("cors")
const { MongoClient, ServerApiVersion , ObjectId} = require("mongodb");
const app =express()
const port = process.env.PORT||5000 

app.use(cors())
app.use(express.json())
const uri = `mongodb+srv://simpleCurudUser:XWSekijYMh1yjK2W@arman0.tkibadz.mongodb.net/?appName=Arman0`;

//mongodb+srv://simpleCurudUser:XWSekijYMh1yjK2W@arman0.tkibadz.mongodb.net/?appName=Arman0

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

const run =async ()=>{
      try {

          // Connect the client to the server	
          await client.connect();


          const db = client.db("simple-curud");
          const user = db.collection("user");
          app.get("/user",async(req,res)=>{
            const cursor = user.find()
            const result = await cursor.toArray()
            res.send(result)
          })
        //   ata holo userDetisl deka
          app.get("/user/:id",async(req ,res)=>{
            const id =req.params.id
            const query = {
                _id : new ObjectId(id)
             }
             const result = await user.findOne(query);
            console.log(id)
            res.send(result)
          }) 

       




        //   ata holo delete kora 
          app.delete("/user/:id",async (req ,res)=>{
             const id = req.params.id;
             const query ={
                _id :new ObjectId(id)
             }
             const result = await user.deleteOne(query);
             res.send(result)
          } )

          //Edit kora 
             app.patch("/user/:id", async(req, res) => {
              const id =req.params.id;
              const filter ={
                _id  :new ObjectId(id)
              }
              const modiify =req.body

              const updateDoc = {
                $set: {
                  name: modiify.name,
                  email: modiify.email,
                  role: modiify.role,
                },
              };
            const result =await user.updateOne(filter,updateDoc)
            res.send(result)

             });
        //   ata holo post kora || cerate kora 
          app.post("/user",async (req ,res)=>{
            const newUser =req.body
            const result = await user.insertOne(newUser)
            res.send(result)

          })


        // Send a ping to confirm a successful connection
        await client.db("admin").command({ ping: 1 });
        console.log(
          "Pinged your deployment. You successfully connected to MongoDB!",
        );
      } finally {
        // Ensures that the client will close when you finish/error
        // await client.close();
      }

}

run().catch(console.dir);


app.get("/",(req,res)=>{
    res.send("Simpole culed")
})

app.listen(port,()=>{
    console.log(`simpal coled server runing ${port}`)
})

