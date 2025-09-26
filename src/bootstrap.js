import userRouter from './modules/userModule/user-controller.js';
import postRouter from './modules/postModule/post-controller.js';
import commentRouter from './modules/commentModule/comment-controller.js';
import { DBConnection, syncDB } from './DB/connection.js';
import './DB/associations.js'; 

const bootstrap = (app, express) => {
    console.log("Application bootstrapped!");

    // Add any other initialization logic here
    const port = 3000;
    DBConnection();
    syncDB();
    app.use(express.json());



    app.use('/users', userRouter);
    app.use('/posts', postRouter);
    app.use('/comments', commentRouter);



    app.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`);
    });

};

// module.exports = bootstrap;
export default bootstrap;