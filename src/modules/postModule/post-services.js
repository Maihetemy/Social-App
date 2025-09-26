import { Post } from './../../DB/models/Post.model.js';
import { User } from "../../DB/models/User.model.js";
import { Comment } from "../../DB/models/Comment.model.js";
import { Sequelize } from 'sequelize';

// 1. Create new Post (using new instance and save) (Get the post data from the body)
export const createPost = async (req, res) => {
    const { title, content, userId } = req.body;
    try {
        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found. Cannot create post." });
        }
        // Assuming Post is imported from your models
        const post = new Post({ title, content, userId });
        const newPost = await post.save();
        res.status(201).json({ message: 'Post created successfully', post: newPost });
    }
    catch (error) {
        res.status(400).json({ message: 'Error creating post', error: error.message });
    }
};

// 2. Delete a post by its id (Ensure that only the owner of the post can perform this action)
export const deletePostById = async (req, res) => {
    const { id } = req.params;
    const { userId } = req.body;
    try {
        const post = await Post.findByPk(id);
        console.log('===============>', userId);
        console.log('===============>', id);
        console.log('===============>', post);

        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }
        if (post.userId !== userId) {
            return res.status(403).json({ message: 'You are not authorized to delete this post' });
        }
        await post.destroy();
        res.status(200).json({ message: 'Post deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting post', error: error.message });
    }
};

// 3.Retrieve all posts, including the details of the user who created each post and the associated comments. (Show
// only for the post the “id, title”, and for user “id, name”, and for the comments “id, content”)

export const getPostsDetails = async (req, res) => {
    try {
        const posts = await Post.findAll({
            attributes: ["id", "title"],
            include: [
                {
                    model: User,
                    attributes: ["id", "name"]
                },
                {
                    model: Comment,
                    attributes: ["id", "content"]
                }
            ]
        });

        res.status(200).json({ posts });
    } catch (error) {
        res.status(500).json({ message: "Error retrieving posts", error: error.message });
    }
};

// 4.Retrieve all posts and count the number of comments associated with each post. 
export const getPostsCommentCount = async (req, res) => {
    try {
        const posts = await Post.findAll({
            attributes: [
                "id",
                "title",
                [Sequelize.fn("COUNT", Sequelize.col("Comments.id")), "commentCount"]
            ],
            include: [
                {
                    model: Comment,
                    attributes: []
                }
            ],
            group: ["Post.id"]
        });

        res.status(200).json({ posts });
    } catch (error) {
        res.status(500).json({ message: "Error retrieving posts comment count", error: error.message });
    }
};