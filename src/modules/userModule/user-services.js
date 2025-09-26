import { where } from "sequelize";
import { User } from "../../DB/models/User.model.js";

// Create a new user (using build and save) (make sure that the email does not exist before) (Don’t forget to Handle
// validation errors)
export const signupUser = async (req, res) => {
    const { name, email, password } = req.body;
    const user =
        { name, email, password };
    try {
        // const newUser = await User.create({ name, email, password });
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: 'Email already exists' });
        }
        const newUser = User.build(user);
        await newUser.save();
        res.status(201).json({ message: 'User registered successfully', user: newUser });
    } catch (error) {
        res.status(400).json({ message: 'Error registering user', error: error.message });
    }
};
// Retrieve all users with the role 'user'
export const getUsers = async (req, res) => {
    try {
        const users = await User.findAll(
            // where({ role: 'user' })
        );
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching users', error: error.message });
    }

};

// Retrieve a user by their PK, excluding the “role” field from the response
export const getUserById = async (req, res) => {
    const { id } = req.params;
    try {
        const user = await User.findByPk(id, {
            attributes: { exclude: ['role'] }
        });
        if (user) {
            res.status(200).json(user);
        }
        else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error fetching user', error: error.message });
    }
};

// update based on PK and use skip validation option.
export const updateUserById = async (req, res) => {
    const { id } = req.params;
    const { name, email, password } = req.body;
    try {
        const user = await User.findByPk(id);
        if (user) {
            user.name = name || user.name;
            user.email = email || user.email;
            user.password = password || user.password;
            await user.save({ validate: false });
            res.status(200).json({ message: 'User updated successfully', user });
        }
        else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error updating user', error: error.message });
    }
};

// soft delete user by id
export const deleteUserById = async (req, res) => {
    const { id } = req.params;
    try {
        const user = await User.findByPk(id);
        if (user) {
            await user.destroy();
            res.status(200).json({ message: 'User deleted successfully' });
        }
        else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error deleting user', error: error.message });
    }
};
