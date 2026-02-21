import {
  Body,
  Delete,
  Get,
  JsonController,
  NotFoundError,
  Param,
  Patch,
  Post,
} from "routing-controllers";
import { CreateUserDto } from "../dto/CreateUserDto";
import { UpdateUserDto } from "../dto/UpdateUserDto";
import { readUsers, User, writeUsers } from "../users.service";

@JsonController("/users")
export class UserController {
  @Get("/")
  async getAll() {
    return await readUsers();
  }

  @Post("/")
  async create(@Body() body: CreateUserDto) {
    const users = await readUsers();
    const newId = users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1;
    const newUser: User = { id: newId, user: body.user, email: body.email };
    users.push(newUser);
    await writeUsers(users);
    return newUser;
  }

  @Patch("/:id")
  async update(@Param("id") id: number, @Body() body: UpdateUserDto) {
    const userId = Number(id);
    const users: User[] = await readUsers();
    const index = users.findIndex((u) => u.id === userId);

    if (index === -1) throw new NotFoundError("User not found");
    const updatedUser: User = {
      ...users[index]!,
      ...(body.user !== undefined ? { user: body.user } : {}),
    };
    users[index] = updatedUser;

    await writeUsers(users);
    return updatedUser;
  }

  @Delete("/:id")
  async remove(@Param("id") id: number) {
    const users: User[] = await readUsers();
    const result = users.filter((user) => user.id != id);
    await writeUsers(result);
    return { ok: true };
  }
}
