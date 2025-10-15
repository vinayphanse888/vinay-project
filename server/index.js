const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./Routes/auth");
const noteRoutes = require("./Routes/notes");

const app = express();

// middleware
app.use(cors());
app.use(express.json()); // <--- parse JSON body

// mongo connection - update connection string as needed
mongoose
    .connect("mongodb://127.0.0.1:27017/notesApp", {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => console.log("✅ MongoDB connected"))
    .catch((err) => console.error("❌ MongoDB connection error:", err));

// mount routes
app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

const PORT = process.env.PORT || 5179;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

