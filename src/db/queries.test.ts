import { describe, it, expect, beforeEach, mock, afterEach } from "bun:test";
import { insertTodo, getTodosByUserId, type NewTodo, insertUser } from "./queries";
import { createTestDb, destroyTestDb, type TestDbContext } from "../test/setup-test-db";

let ctx: TestDbContext;

beforeEach(async()=> {
    ctx = await createTestDb()
    await mock.module("../db/db.ts", ()=> ({
        db: ctx.db
    }))
})

afterEach(async()=> {
    await destroyTestDb(ctx)
})

describe("insertTodo", () => {
    it("should insert a todo into the database", async () => {
        const userId = await insertUser('test@test.com', 'password123')
        const newTodo = {
            userId: userId,
            title: "Test Todo",
            description: "Test Description",
            completed: false
        } as NewTodo;
        const todo = await insertTodo(newTodo);
        expect(todo).toBeDefined();
        expect(todo!.id).toBeDefined();
        expect(todo!.userId).toBe(newTodo.userId);
        expect(todo!.title).toBe("Test Todo");
        expect(todo!.description).toBe("Test Description");
        expect(todo!.completed).toBe(false);
    })
})

describe("getUserById", ()=> {
    it('should return todos for a given user id', async ()=> {
        const userId = await insertUser('test@test.com', 'password123')
        const newTodo1 = {
            userId: userId, 
            title: "Test Todo 1",
            description: "Test Description",
            completed: false
        } as NewTodo;
        const newTodo2 = {
            userId: userId,
            title: "Test Todo 2",
            description: "Test Description",
            completed: false
        } as NewTodo;
        await insertTodo(newTodo1)
        await insertTodo(newTodo2)
        const todos = await getTodosByUserId(userId)
        console.log({todos})
        expect(todos.length).toBe(2)
    })
})