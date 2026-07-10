import { Request, Response } from "express";
import { getAllUser, handleCreateUser, handleDeleteUser } from "../services/user.service";

const getHomePage = async (req: Request, res: Response) => {
    // get users
    const users = await getAllUser();

    // x <- y
    res.render("home.ejs", {
        users: users
    });
}

const getCreateUserPage = (req: Request, res: Response) => {
    return res.render("create-user.ejs");
}

const postCreateUser = async (req: Request, res: Response) => {

    const { fullName, email, address } = req.body;
    
    // handle create user
    await handleCreateUser(fullName, email, address);

    return res.redirect("/");
}

const postDeleteUser = async (req: Request, res: Response) => {
    const {id} = req.params;
    await handleDeleteUser(String(id));

    return res.redirect("/");
}

export { getHomePage, getCreateUserPage, postCreateUser, postDeleteUser }; 