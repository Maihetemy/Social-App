
import { sequelize } from '../../DB/connection.js';
import { DataTypes } from 'sequelize';

export const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING(300),
        allowNull: false,
        unique: true,
        validate: {
            isEmail: {
                msg: "Must be a valid email address"
            }
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            checkPassword(value) {
                if (value.length < 6) {
                    throw new Error("Password must be at least 6 characters long");
                }
            }
        },
        role: {
            type: DataTypes.ENUM('admin', 'user'),
            defaultValue: 'user',
            allowNull: false,
        }
    }
}, {
    tableName: 'users',
    timestamps: true,
    paranoid: true,
    hooks: {
        beforeCreate: (user) => {
            if (user.name.length < 3) {
                throw new Error("Name must be at least 3 characters long");
            }
        },
    }
});