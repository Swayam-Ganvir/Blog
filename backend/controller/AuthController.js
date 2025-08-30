import { blogs } from "../models/BlogModel.js";
import { userRegister } from "../models/UserRegister.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

export const addBlog = async (req, res) => {
    try {
        const { title, description, category } = req.body;
        const userId = req.user.id;

        if (!title || !description || !category) {
            return res.status(400).json({ error: "All fields are required" });
        }

        const imagePath = req.file ? `/uploads/${req.file.filename}` : "";

        const blogData = await blogs.create({
            title,
            description,
            category,
            userId,
            image: imagePath,
        });

        res.status(201).json({
            blogData,
            msg: "Blog added Successfully..."
        });

    } catch (err) {
        console.error("Error in addBlog:", err);
        res.status(500).json({ error: err.message });
    }
};


export const userregister = async (req, res) => {
    const { username, email, password } = req.body;

    // Validate fields
    if (!username || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        // Check if user already exists
        const existingUser = await userRegister.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        await userRegister.create({ username, email, password: hashedPassword });

        return res.status(201).json({ message: "User added successfully" });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({ message: "Username or email already exists" });
        }
        return res.status(500).json({ message: "Unable to add user" });
    }
}

export const userlogin = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }


    try {
        // Check if user exists
        const user = await userRegister.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Compare passwords
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign({id : user._id}, "12345", {expiresIn : "24h"})

        // If matched, login successful
        return res.status(200).json({
            token,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
            },
        });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const allBlogs = async (req, res) => {

    try {
        const allBlog = await blogs.find({})
        res.status(200).json(allBlog)
    } catch (error) {
        console.error('Error fetching Products:', error.message);
        res.status(500).json({ error: 'Failed to fetch Products' });
    }

}

// export const allusers = async (req, res) => {

//     try {
//         const alluser = await userRegister.find({})
//         res.status(200).json(alluser)
//     } catch (err) {
//         console.log("Error fetching users : ".error.message)
//         res.status(500).json({ error: "Failed to fetch Users" })
//     }

// }

export const getBlogById = async (req, res) => {
    const { id } = req.params

    try {
        const blog = await blogs.findById(id);

        if (!blog) {
            return res.status(404).json({ message: "Blog not found" });
        }

        res.status(200).json(blog);

    } catch (error) {
        console.error("Error fetching blog by ID : ", error.message)
        res.status(500).json({ message: "Failed to fetch blog" })
    }

}

export const categories = async (req, res) => {

    try {
        const uniqueCategories = await blogs.distinct("category")
        res.status(200).json(uniqueCategories);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch categories" })

    }

}

export const getBlogsByCategory = async (req, res) => {
    const { category } = req.params;

    try {
        const blogsInCategory = await blogs.find({ category });
        res.status(200).json(blogsInCategory);
    } catch (err) {
        console.error("Error fetching blogs by category:", err);
        res.status(500).json({ error: "Failed to fetch blogs by category" });
    }
};


const SECRET_KEY = "12345";
export const adminLogin = (req, res) => {
    const { username, password } = req.body

    const hardcodedAdmin = {
        username: "admin",
        password: "admin123"
    };

    if (username === hardcodedAdmin.username && password === hardcodedAdmin.password) {

        const token = jwt.sign(
            { username, role: "admin" },
            SECRET_KEY,
            { expiresIn: "24h" }
        )

        return res.status(200).json({ msg: "Login successful", isAdmin: true, token })
    } else {
        return res.status(400).json({ message: "Invalid username or password" })
    }

}

export const deleteBlog = async (req, res) => {

    const { _id } = req.body

    try {
        const blogToDelete = await blogs.findOne({ _id })

        if (!blogToDelete) {
            return res.status(404).json({ message: "Blog not found" })
        }

        await blogToDelete.deleteOne({ _id })

        return res.status(200).json({ message: "Blog deleted successfully" })

    } catch (err) {
        console.log("Error while deleting the blog")
        return res.status(500).json({ message: "Internal server error" })
    }

}

export const deleteUser = async (req, res) => {

    const {_id} = req.body

    try{

        const userToDelete = await userRegister.findOne({ _id })

        if(!userToDelete){
            return res.status(404).json({message: "User not found"})
        }

        await userToDelete.deleteOne({_id})

        return res.status(200).json({message : "User deleted Successfully"})

    }catch(err){
        console.log("Error while deleting the User")
        return res.status(500).json({message: "Internet server error"})
    }

}

export const editBlog = async (req, res) => {
    const { _id, title, description, category } = req.body

    try {

        const editblog = await blogs.findOne({ _id })

        if (!editblog) {
            return res.status(404).json({ message: "Blog not found" })
        }

        if (title) editblog.title = title
        if (description) editblog.description = description
        if (category) editBlog.category = category

        await editblog.save()

        return res.status(200).json({
            message: "Blog edited successfully"
        })


    } catch (err) {
        console.log("Error editing blog : ", err)
        return res.status(500).json({ message: "Internal server error " })
    }

}

export const view = async (req, res) => {

    try {
        const blog = await blogs.findByIdAndUpdate(
            req.params.id,
            { $inc: { views: 1 } },
            { new: true }
        );

        if (!blog) return res.status(404).json({ message: "Blog not found" })
        res.json(blog)

    } catch (err) {
        res.status(500).json({ message: "Failed to update views" })
    }

}

export const comment = async (req, res) => {

    const { id } = req.params
    const { username, text } = req.body

    try {

        const blog = await blogs.findById(id)
        const commentCount = await blogs.findByIdAndUpdate(
            req.params.id,
            {}
        )

        if (!blog) {
            return res.status(404).json({ message: "Blog not found" })
        }

        const newComment = { username, text }

        blog.comment.push(newComment)
        await blog.save()

        return res.status(200).json({ message: "Comment added successfully", blog });

    } catch (err) {
        console.error("Error adding comment:", err);
        return res.status(500).json({ message: "Internal server error" });
    }

}


export const admin = async (req, res) => {

    try {
        const countblogs = await blogs.countDocuments();
        const countusers = await userRegister.countDocuments();
        res.json({ countblogs, countusers})

    } catch (err) {
        res.status(500).json({ message: "Failed to count blogs" })
    }

}


export const trendingBlogs = async (req, res) => {

    try {
        const blogsData = await blogs.find().sort({ views: -1 })
        res.status(200).json(blogsData)
    } catch (err) {
        console.error("Error fetching trending blogs: ", err);
        res.status(500).json({ error: "Failed to fetch trending blogs" })
    }

}

export const getUserBlogs = async (req, res) => {
    try{
        const userId = req.user.id;
        const userBlogs = await blogs.find({ userId }); 
        res.status(200).json(userBlogs)
    }catch(err){
        res.status(500).json({error : err.message})
    }
}



export const allUsers = async (req, res) => {
  try {
    const users = await userRegister.find({});

    // Get blog counts for all users in parallel
    const usersWithBlogCounts = await Promise.all(
      users.map(async (user) => {
        const count = await blogs.countDocuments({ userId: user._id });
        return {
          ...user._doc,
          blogsCount: count,
        };
      })
    );

    res.status(200).json(usersWithBlogCounts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



export const countBlogsByUser = async (req, res) => {

    try{
        const userId = req.params.userId;

        const count = await blogs.countDocuments({userId})

        return res.status(200).json({userId, totalBlogs : count})
 
    }catch(error){
        return res.status(500).json({message : "Error counting blogs", error})
    }

}



export const getUsernameById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await userRegister.findById(id).select("username");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      username: user.username,
      updatedAt: user.updatedAt
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

