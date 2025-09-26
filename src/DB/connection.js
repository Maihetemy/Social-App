import { Sequelize } from "sequelize";

export const sequelize = new Sequelize('sequelize', 'root', 'root', {
    host: "localhost",
    port: 3306,
    dialect: "mysql",

})
export const DBConnection = async () => {

    await sequelize.authenticate().
        then(() => {
            console.log("Database connected");
        })
        .catch((err) => {
            console.log("Error: ", err);
        })

};
export const syncDB = async () => {
    await sequelize.sync({ alter: false, force: false }).then(() => {
        console.log("Database synced");
    }).catch((err) => {
        console.log("Error: ", err);
    })
}