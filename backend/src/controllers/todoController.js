import { Todo } from "../models/Todo.js";

export const getTodos = async (req, res) => {
  const search = (req.query.search || "").trim();
  const filter = search
    ? {
        title: {
          $regex: search,
          $options: "i"
        }
      }
    : {};

  const todos = await Todo.find(filter).sort({ createdAt: -1 });
  res.json(todos);
};

export const createTodo = async (req, res) => {
  const { title } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ message: "Title is required." });
  }

  const todo = await Todo.create({ title: title.trim() });
  res.status(201).json(todo);
};

export const updateTodo = async (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;

  const updates = {};
  if (typeof title === "string") updates.title = title.trim();
  if (typeof completed === "boolean") updates.completed = completed;

  const todo = await Todo.findByIdAndUpdate(id, updates, { new: true });
  if (!todo) {
    return res.status(404).json({ message: "Todo not found." });
  }

  res.json(todo);
};

export const deleteTodo = async (req, res) => {
  const { id } = req.params;
  const todo = await Todo.findByIdAndDelete(id);

  if (!todo) {
    return res.status(404).json({ message: "Todo not found." });
  }

  res.status(204).send();
};
