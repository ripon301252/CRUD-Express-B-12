const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 3005;


// middleWare
app.use(cors())
app.use(express.json())

// ur0c8m4TW1cgLZcv
// easyDBuser
const uri = "mongodb+srv://easyDBuser:ur0c8m4TW1cgLZcv@cluster0.w0nmtjl.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

app.get('/', (req, res)=>{
    res.send('crud server is running')
})


async function run() {
    try{
        await client.connect();

        const usersDB1 = client.db('usersDB1');
        const usersCollection = usersDB1.collection('users')

        // All Read (ALL DETAILS)
        app.get('/users', async(req, res)=>{
            const cursor = usersCollection.find();
            const result = await cursor.toArray();
            res.send(result)
        })


        // specific Read (one Details)
        app.get('/users/:id', async(req, res)=>{
            const id = req.params.id;
            console.log('need user with id', id)
            const query = { _id: new ObjectId(id) }
            const result = await usersCollection.findOne(query)
            res.send(result)
        })


        // add database related apis here (create)
        app.post('/users', async(req, res)=>{
            console.log('hitting the users post api');
            const newUser = req.body;
            console.log('user info', newUser);
            const result = await usersCollection.insertOne(newUser)
            res.send(result)
        })


        // update user (Edit user)
        app.patch('/users/:id', async(req, res)=>{
            const id = req.params.id;
            const updatedUser = req.body;
            console.log('to update', id, updatedUser)
            const query = { _id: new ObjectId(id) }
            const update = {
                $set: {
                    name: updatedUser.name,
                    email: updatedUser.email,
                }
            }
            const options = {}
            const result = await usersCollection.updateOne(query, update, options);
            res.send(result)
        })


        // delete
        app.delete('/users/:id', async (req, res)=>{
            // console.log(req.params.id)
            // console.log('delete a user from database')
            const id = req.params.id;
            const query = { _id: new ObjectId(id)}
            const result = await usersCollection.deleteOne(query)
            res.send(result)
        })

        await client.db('admin').command({ ping: 1 })
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    }
    finally{

    }
}
run().catch(console.dir);

app.listen(port, ()=>{
    console.log(`Crud server is running on port ${port}` )
})