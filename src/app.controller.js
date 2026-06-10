import connection from "./connection/connect.js";
import { userRouter } from "./modules/users/user.controller.js";

const bootstrap = async (app, express) => {

    app.use(express.json());
    app.use("/pics", express.static("src/pics"));
    await connection();
    app.use(userRouter);

    app.use("/", (req, res) => {
        res.status(404).json({ message: 'this default path' })
    });


}

export default bootstrap;