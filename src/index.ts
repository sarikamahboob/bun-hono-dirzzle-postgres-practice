import { Hono } from "hono"
import { getAllTodos, getTodosByUserId } from "./db/queries"
import type { UUID } from "crypto"

const app = new Hono()

app.get("/todos", async (c) => {
    try{
        const todos = await getAllTodos()
        return c.json(todos, 200)
    } catch (error) {
        console.error('Error fetching all todos:', error)
        return c.json({ error: "Failed to fetch all todos" }, 500)
    }
})

app.get("/todos", async (c) => {
    const userId = await c.req.query("userId")
    if(!userId) {
        return c.json({ error: "User ID is required" }, 400)
    }
    try{
        const todos = await getTodosByUserId(userId as UUID)
        return c.json(todos, 200)
    } catch (error) {
        console.error('Error fetching todos:', error)
        return c.json({ error: "Failed to fetch todos" }, 500)
    }
})

export default app