// const express = require('express');
// const cors =require('cors');
// const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
// const app = express();
// const port =process.env.PORT || 3000;

// // middlewere
// // LYurYqKtCSU35yVD
// app.use(cors())
// app.use(express.json());


// const uri = "mongodb+srv://smartdbUser:LYurYqKtCSU35yVD@cluster0.tx061fa.mongodb.net/?appName=Cluster0";

// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   }
// });


// async function run() {
//     try {
//         await client.connect();

//         const userDB = client.db('smart_db');
//         const productsCollection = userDB.collection("products");
    
//       app.get('/products', async (req, res) => {
//             const cursor =  productsCollection.find()
//             const result =await cursor.toArray();
//             res.send(result);
//         });
//         app.get('/products/:id',(req,res)=>{
//            const id = req.params.id;
//                const query = { _id: new ObjectId(id) };
//                 const result =  productsCollection.findOne(query);
//                 res.send(result);
//         })

      
//         app.post('/products', async (req, res) => {
//             const newProduct = req.body;
//             const result = await productsCollection.insertOne(newProduct);
//             res.send(result);
//         });

      
//         app.patch('/products/:id', async (req, res) => {
//             const id = req.params.id;
//             const updatedProduct = req.body;
//             const query = { _id: new ObjectId(id) };

//             const update = {
//                 $set: {
//                     name: updatedProduct.name,
//                     price: updatedProduct.price
//                 }
//             };

//             const result = await productsCollection.updateOne(query, update);
//             res.send(result);
//         });

       
//         app.delete('/products/:id', async (req, res) => {
//             const id = req.params.id;
//             const query = { _id: new ObjectId(id) };
//             const result = await productsCollection.deleteOne(query);
//             res.send(result);
//         });

//         await client.db('admin').command({ ping: 1 });
//         console.log("✅ Connected to MongoDB successfully!");
//     } finally {
        
//     }
// }
// run().catch(console.dir);


// app.get('/',(req,res)=>{
//     res.send('smart server is running')
// })

// app.listen(port, () => {
//   console.log(`smart server is running on port ${port}`)
// })


const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB URI
const uri = "mongodb+srv://smartdbUser:LYurYqKtCSU35yVD@cluster0.tx061fa.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

// Main function
async function run() {
  try {
    await client.connect();

    const userDB = client.db('smart_db');
    const productsCollection = userDB.collection("products");

    // Get all products
    app.get('/products', async (req, res) => {
      const cursor = productsCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    });

    //  Get single product
    app.get('/products/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await productsCollection.findOne(query);
      res.send(result);
    });

    //  Add product
    app.post('/products', async (req, res) => {
      const newProduct = req.body;
      const result = await productsCollection.insertOne(newProduct);
      res.send(result);
    });

    //  Update product
    app.patch('/products/:id', async (req, res) => {
      const id = req.params.id;
      const updatedProduct = req.body;
      const query = { _id: new ObjectId(id) };
      const update = {
        $set: {
          name: updatedProduct.name,
          price: updatedProduct.price
        }
      };
      const result = await productsCollection.updateOne(query, update);
      res.send(result);
    });

    // Delete product
    app.delete('/products/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await productsCollection.deleteOne(query);
      res.send(result);
    });

    await client.db('admin').command({ ping: 1 });
    console.log("✅ Connected to MongoDB successfully!");
  } finally {
 
  }
}

run().catch(console.dir);

app.get('/', (req, res) => {
  res.send('Smart server is running 🚀');
});


app.listen(port, () => {
  console.log(`Smart server running on port ${port}`);
});
