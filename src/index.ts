import express, { NextFunction, type Request, type Response } from "express";
import { readUsers, writeUsers, type User } from "./users.service";

//I modified the tsconfig.json slightly to make the imports more familiar to me.
//And i`m using express.json() instead of body parser, because i`ve seen that express have integrated body parser since 4.16 version

const app = express();
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.json({ author: "Oleksandr Murin" });
});

app.get("/users", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await readUsers();
    res.status(200).json(users);
  } catch (e) {
    next(e);
  }
});

app.patch(
  "/users/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = Number(req.params.id);
      const users: User[] = await readUsers();
      const index = users.findIndex((u) => u.id === id);

      if (index === -1)
        return res.status(404).json({ message: "User not found" });

      const updatedUser: User = { ...users[index]!, user: req.body.user };
      users[index] = updatedUser;

      await writeUsers(users);
      res.json(updatedUser);
    } catch (e) {
      next(e);
    }
  },
);

app.post("/users", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { user, email } = req.body;
    const users: User[] = await readUsers();
    const newId = users.length
      ? Math.max(...users.map((user) => user.id)) + 1
      : 1;
    const newUser = { id: newId, user, email };
    users.push(newUser);
    await writeUsers(users);
    res.status(201).json(newUser);
  } catch (e) {
    next(e);
  }
});

app.delete(
  "/users/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = Number(req.params.id);
      const users: User[] = await readUsers();
      const result = users.filter((user) => user.id != id);
      await writeUsers(result);
      res.status(204).end();
    } catch (e) {
      next(e);
    }
  },
);

app.use((error: unknown, req: Request, res: Response, next: NextFunction) => {
  console.error(error);
  res.status(500).json({ message: "Server error" });
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
