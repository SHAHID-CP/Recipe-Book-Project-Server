const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app= express();
const port= process.env.PORT || 3000;


app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.bzpevoa.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;
const client = new MongoClient(uri, {
    serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
    }
});


async function run() {
    try {
    
        await client.connect();


        const database=client.db('recipeDb');
        const recipeCollection= database.collection('recipe');
        

        app.get('/recipe', async(req,res)=>{
            const cursor =recipeCollection.find();
            const dbresult= await cursor.toArray();
            res.send(dbresult);
        })

        app.get('/recipe/sort', async(req,res)=>{
            const cursor =recipeCollection.find().sort({likecount:-1});
            const dbresult= await cursor.toArray();
            res.send(dbresult);
        })

        app.get('/recipe/:id', async(req,res)=>{
            const id = req.params.id;
            const query = {_id: new ObjectId(id)};
            
            const dbresult= await recipeCollection.findOne(query);
            res.send(dbresult);
        })

        app.get('/user', async(req,res)=>{
            const email =req.query.email;
            if (!email) {
                return res.status(400).json({ error: "Email is required" });
            }

            const cursor= recipeCollection.find({ ownerEmail: email });
            const dbresult= await cursor.toArray();
            res.send(dbresult);
        })

        app.post('/recipe', async(req,res)=>{
            const newRecipe = req.body;
            const dbresult= await recipeCollection.insertOne(newRecipe);
            res.send(dbresult);
        })

        

        app.put('/recipe/:id', async (req,res) => {
            const id = req.params.id;
            const filter = {_id: new ObjectId(id)};
            const recipe= req.body;

            const option={ upsert: true}
            const updatedoc={
                $set : recipe
            }
            
            
            const dbresult= await recipeCollection.updateOne(filter,updatedoc,option);
            res.send(dbresult);
        })

        app.delete('/recipe/:id', async (req,res) => {
            const id = req.params.id;
            const query = {_id: new ObjectId(id)};

            const dbresult= await recipeCollection.deleteOne(query);
            res.send(dbresult);
        })













    
        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");

    } finally {
    
    }
}
run().catch(console.dir);









app.get('/', (req,res)=>{
    res.send(" server theke ui te data jasse")
})

app.listen(port, ()=>{
    console.log(`server is run kore ${port}`);
})






