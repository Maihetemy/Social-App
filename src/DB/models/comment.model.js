import { DataTypes } from "sequelize";
import { sequelize } from "../connection.js";

export const Comment = sequelize.define('Comment', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false,   
    },
    postId: {
        type: DataTypes.INTEGER,    
        allowNull: false,
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    }
}, {
    tableName: 'comments',
    timestamps: true,
});