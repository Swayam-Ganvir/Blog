import express from "express";
import { addBlog , allBlogs, getBlogById, categories, getBlogsByCategory, adminLogin, deleteBlog, editBlog, view, comment, admin, trendingBlogs, userregister, userlogin, getUserBlogs, allUsers, deleteUser, countBlogsByUser,getUsernameById} from "../controller/AuthController.js";
import { verifyToken, verifyUser } from "../middleware/AuthMiddleware.js";
import { upload } from "../middleware/multer.js";

const router = express.Router();

router.post("/addBlog", verifyToken, upload.single("image") ,addBlog)

router.get("/allBlogs" ,allBlogs)

router.get("/blog/:id", getBlogById)

router.get('/categories', categories)

router.get("/blogs/category/:category", getBlogsByCategory);

router.post("/adminLogin", adminLogin)

router.get("/admin",admin, verifyToken, (req, res) => {
    res.json({message: "Welcome user"})
} )

router.post("/deleteBlog", deleteBlog)

router.post("/editBlog", editBlog)

router.put('/blog/:id/view', view)

router.post('/blog/:id/comment', comment)

router.get('/trending', trendingBlogs)

router.post('/userRegister', userregister)

router.post('/userLogin', userlogin)

// router.get('/allUsers', allusers)

router.get("/myBlogs",verifyToken, getUserBlogs)

router.get('/allUsers', allUsers)

router.post('/deleteUser', deleteUser)

router.get('/user-blog-count/:userId', countBlogsByUser)

router.get('/getUserName/:id', getUsernameById);

export default router;
