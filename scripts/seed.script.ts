import * as schema from "../src/db/schema";
import { reset, seed } from "drizzle-seed";
import { db, pool } from "../src/db/db";

export const seedDb = async () => {
    await reset(db, schema);
    await seed(db, schema).refine((funcs)=> ({
        usersTable: {
            columns: {
                age: funcs.int({minValue: 18, maxValue: 120})
            },
            count: 10,
            with: {
                todosTable: 10
            }
        },
        todosTable: {
            columns: {
                title: funcs.valuesFromArray({values: ["Buy groceries", "Finish project", "Call mom", "Go to the gym", "Read a book", "Walk the dog", "Wash the car", "Clean the house", "Do the laundry", "Fix the computer"]}),
                description: funcs.valuesFromArray({values: ["Very carefully", "Very focused", "Talk a lot", "Very quiet", "Very loud", "Very slow", "Very fast", "Very strong", "Very weak", "Very smart", "Keep things clean", "Keep things tidy", "Keep things organized", "Keep things in order", "Keep things in place", "Keep things in place", "Keep things in place"]})
            }
        }
  }));
};

seedDb().then(() => {
  console.log("Database Seed Successfully");
  return pool.end()
}).catch((error) => {
  console.error("Database Seed Failed", error);
  return pool.end();
});