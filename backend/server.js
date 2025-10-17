/*const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json())

mongoose.connect("mongodb://localhost:27017/test_es", {
    useNewUrlParser: true,
    useUnifiedTopology:true
});

const db = mongoose.connection;
db.on("error", console.error.bind(console, "Error in connection"));
db.once("open", () => console.log("Mongo db connected successfully..."));


//schema

const formSchema = new mongoose.Schema({
    name: String,
    author: String,
    genre: String,
    year: Number
});

const book = mongoose.model("book", formSchema);

//Routes
app.post("/books", async (req, res) => {
    try {
        const { name, author, genre, year } = req.body;
        const newBook = new book({ name, author, genre, year });
        await newBook.save();

        res.json({ success: true, msg: "book saved" });

    } catch (error) {
        res.json({ success: false, msg: "error saving book..." });
    }
});

//reaad all / search

app.get("/books", async (req, res) => {
    const search = req.query.q;
    let filter = {};
    if (search) {
        filter = { name: { $regex: search, $options: "i" } };
    }
    const books = await book.find(filter);
    res.json(books)
})

//update

app.put("/books/:id", async (req, res) => {
    try {
        await book.findByIdAndUpdate(req.params.id, req.body);
        res.json({ success: true, msg: "Update successful...!!!" });

    } catch (error)
    {
        res.status(500).json(
            { success: false, msg: "update failed" }
        );
    }
})


app.delete("/books/:id",async (req, res) => {
    try {
        await book.findByIdAndDelete(req.param.id, req.body);
        res.json({ success: true, msg: "Delete successful...!!" });
    } catch (error)
    {
        res.status(500).json({ success: false, msg: "delete failed..!" });
    }
})

app.listen(PORT, () => console.log(`Connected to port ${PORT}`)); 
*/

/*
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
PORT = 5000;

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://localhost:27017/test_es", {
    useNewUrlParser: true
});


const db = mongoose.connection;
db.on("error", console.error.bind(console, "Couldn't Connect....!!"));
db.once("open", () => console.log("Mongodb Connectedd successfully...!!!"));


const formSchema = new mongoose.Schema({
    name: String,
    author: String,
    genre: String,
    year: Number
});


const book = mongoose.model("lib", formSchema)

//routes
//create
app.post("/books", async (req, res) => {
    try {
        const { name, author, genre, year } = req.body;
        const newForm = new book({ name, author, genre, year });
        await newForm.save();

        res.json({ success: true, msg: "Book saved..!" });

    } catch (error) {
        res.status(500).json({ success: false, msg: error.message })
    }
});


app.get("/books", async (req, res) => {
    const search = req.query.q;
    let filter = {};
    if (search) {
        filter = { name: { $regex: search, $options: "i" } }
    }
    const books = await book.find(filter);
    res.json(books)
});


app.put("/books/:id", async (req, res) => {
    try {
        await book.findByIdAndUpdate(req.params.id, req.body);
        res.json({ success: true, msg: "Update successful...!!!" })
    } catch (err) {
        res.status(500).json({ success: false, msg: err.message })

    }
});

app.delete("/books/:id", async (req, res) => {
  try {
    await book.findByIdAndDelete(req.params.id);
    res.json({ success: true, msg: "Update successful...!!!" });
  } catch (err) {
    res.status(500).json({ success: false, msg: err.message });
  }
});






app.listen(PORT, () => console.log(`Connected to port ${PORT}`))*/



const express = require("express");
const mongoose = require("mongoose")
const cors = require("cors");

const app = express();
PORT = 5000;

app.use(express.json())
app.use(cors());

app.connect("mongodb://localhost:27017/test_es", {
  useNewUrlParser: true,
});

const db = new mongoose.connection;
db.on("erroe", console.error.bind(console, "Couldn't connect"));
db.once("open", console.log("Connected to MongoDB"));

const newForm = mongoose.Schema({
    title: String,
    author: String
})

const book = mongoose.model("lib_tesgt", newForm);

app.post("/books", async (req, res) => {
    try {
        const { title, author } = req.body;
        const newBook = { title, author };
        await newBook.save();
        res.json({ success: true, msg: "Success..!" })
        
    } catch (e) {
        res.status(500).json({ success: false, msg: "failed..!" });
    }
})

app.get("/books", async (req, res) => {
    try {
        const search = req.query.q;
        const filter = {}
        if (search) {
            filter = { title: { $regex: search, $options: "i" } };
        }
        const form = book.find(filter)
        form.json()
        res.json({ success: true, msg: "ok found..!" });
    } catch (e) {
        res.status(500).json({ success: false, msg: "not found..!" });
    }
})

app.put("/books/:id", async (req, res) => {
    try {
        await book.findByIdAndUpdate(req.params.id, req.body);
    res.json({ success: true, msg: "success..!" });
    } catch (e)
    {
        res.status(500).json({ success: false, msg: "failed..!" });
    }
})

app.delete("/books/:id", async (req, res) => {
  try {
    await book.findByIdAndDelete(req.params.id);
    res.json({ success: true, msg: "okk..!" });
  } catch (e) {
    res.status(500).json({ success: false, msg: "not ok..!" });
  }
});

app.listen(PORT, `Listening on port : ${PORT}`);