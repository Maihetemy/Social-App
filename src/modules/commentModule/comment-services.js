import { Op } from "sequelize";
import { Comment } from "../../DB/associations.js";
import { User } from "./../../DB/models/User.model.js";
import { Post } from "./../../DB/models/Post.model.js";


export const bulkCreateComments = async (req, res) => {
    try {

        const commentsData = req.body;

        if (!Array.isArray(commentsData) || commentsData.length === 0) {
            return res.status(400).json({ message: "Request body must be a non-empty array" });
        }

        const comments = await Comment.bulkCreate(commentsData);

        res.status(201).json({
            message: "Comments created successfully",
            comments
        });
    } catch (error) {
        res.status(500).json({
            message: "Error creating comments",
            error: error.message
        });
    }
};

// Update the content of a specific comment by its ID. (Ensure that only the owner of the comment can perform this
// action) (The user id that wants to perform this action will be given in the body).
export const updateCommentById = async (req, res) => {
    const { id } = req.params;
    const { content, userId } = req.body;

    try {

        const comment = await Comment.findByPk(id);

        if (!comment) {
            return res.status(404).json({ message: "Comment not found" });
        }

        if (comment.userId !== userId) {
            return res.status(403).json({ message: "You are not authorized to update this comment" });
        }

        comment.content = content;
        await comment.save();

        res.status(200).json({ message: "Comment updated successfully", comment });
    } catch (error) {
        res.status(500).json({ message: "Error updating comment", error: error.message });
    }
};

// find a comment for a specific post, user, and content. If the comment exists, return it, otherwise, create a new
// comment with the given details.
export const findOrCreateComment = async (req, res) => {
    const { postId, userId, content } = req.body;

    try {
        const comment = await Comment.findOne({
            where: { postId, userId, content }
        });

        if (comment) {
            return res.status(200).json({
                message: "Comment already exists",
                comment
            });
        }

        const newComment = await Comment.create({ postId, userId, content });

        res.status(201).json({
            message: "Comment created successfully",
            comment: newComment
        });

    } catch (error) {
        res.status(500).json({
            message: "Error finding or creating comment",
            error: error.message
        });
    }
};

// Retrieve all comments that contain a specific word in their content and return the number of comments matched
// (use find and count)
export const findCommentsByWord = async (req, res) => {
    const { word } = req.query;

    try {
        if (!word) {
            return res.status(400).json({ message: "Please provide a word to search for" });
        }

        const result = await Comment.findAndCountAll({
            where: {
                content: {
                    [Op.like]: `%${word}%`
                }
            },
            attributes: ["id", "content", "userId", "postId"]
        });

        res.status(200).json({
            message: `Found ${result.count} comments containing "${word}"`,
            count: result.count,
            comments: result.rows
        });
    } catch (error) {
        res.status(500).json({
            message: "Error retrieving comments",
            error: error.message
        });
    }
};


export const getRecentCommentsForPost = async (req, res) => {
    const { postId } = req.params;

    try {
        const comments = await Comment.findAll({
            where: { postId },
            order: [["createdAt", "DESC"]],
            limit: 3
        });

        if (comments.length === 0) {
            return res.status(404).json({ message: "No comments found for this post" });
        }

        res.status(200).json({
            message: `3 most recent comments for post ${postId}`,
            comments
        });
    } catch (error) {
        res.status(500).json({
            message: "Error retrieving comments",
            error: error.message
        });
    }
};

//Get Specific Comment By PK with User and Post Information.
export const getCommentWithDetails = async (req, res) => {
    const { id } = req.params; // comment id

    try {
        const comment = await Comment.findByPk(id, {
            attributes: ["id", "content", "createdAt"], 
            include: [
                {
                    model: User,
                    attributes: ["id", "name", "email"] 
                },
                {
                    model: Post,
                    attributes: ["id", "title", "content"] 
                }
            ]
        });

        if (!comment) {
            return res.status(404).json({ message: "Comment not found" });
        }

        res.status(200).json({ comment });
    } catch (error) {
        res.status(500).json({
            message: "Error retrieving comment",
            error: error.message
        });
    }
};