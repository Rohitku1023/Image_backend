import express from 'express';
import connectDB from './config/db.js';
import dotenv from 'dotenv';
import multer from 'multer';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import cloudinary from './config/cloudinary.js';
import Post from './models/Post.js';


dotenv.config();

// const storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//         cb(null, 'uploads/')
//     },
//     filename: function (req, file, cb) {
//         cb(null, Date.now() + '-' + file.originalname)
//     }
// });


const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'posts',
        allowed_formats: ['jpg', 'png', 'jpeg']
    }
});

const upload = multer({ storage: storage });

const app=express();

app.use(express.json());
// app.use('/uploads', express.static('uploads'));
// app.use(upload.single('image'));
connectDB()
.then(()=>{
    const PORT=process.env.PORT || 5000;
    app.listen(PORT,()=>{
        console.log(`Server is running on port ${PORT}`);
    })
})
.catch((err)=>{
    console.error("Failed to connect to MongoDB:", err);
    process.exit(1);
});

app.get('/',(req,res)=>{
    res.send("API is running...");
})

app.post('/createPost',upload.single('image'),async (req,res)=>{
    try {

        const content = req.body.content;

        const image = req.file.path;

        const post = await Post.create({
            content,
            image
        });

        res.status(201).json({
            message: "Post created successfully",
            post
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });
    }
})