import { User } from "./models/User.model.js";
import { Post } from "./models/Post.model.js";
import { Comment } from "./models/Comment.model.js";

// User ↔ Post
User.hasMany(Post, { foreignKey: "userId" });
Post.belongsTo(User, { foreignKey: "userId" });

// Post ↔ Comment
Post.hasMany(Comment, { foreignKey: "postId" });
Comment.belongsTo(Post, { foreignKey: "postId" });

// User ↔ Comment
User.hasMany(Comment, { foreignKey: "userId" });
Comment.belongsTo(User, { foreignKey: "userId" });

export { User, Post, Comment };
