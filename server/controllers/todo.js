import { Todo } from "../models/todo.js";
export const createTodo = async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!description || !title) {
      return res.status(403).json({
        success: false,
        message: "All fields are required",
      });
    }

    const todo = new Todo({ title, description, userId: req.id });
    await todo.save();

    return res.status(200).json({
      success: true,
      message: `todo created successfully`,
      todo,
    });
  } catch (error) {
    console.log(error);
  }
};

export const getAllTodos = async (req, res) => {
  try {
    const todo = await Todo.find({ userId: req.id });

    if (!todo) {
      return res.status(403).json({
        success: false,
        message: "todo not found !",
      });
    }
    return res.status(200).json({
      success: true,
      todo,
    });
  } catch (error) {
    console.log(error);
  }
};

export const updateTodo = async (req, res) => {
  try {
    const todoId = req.params.todoId;
    const { title ,description} = req.body;
    const todo = await Todo.findOneAndUpdate(
      { _id: todoId, userId: req.id },
      { title, description },
      { new: true },
    );

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    return res.status(200).json({
      success: true,
      todo,
      message: "todo updated successfully",
    });
  } catch (error) {
    console.log(error);
  }
};



export const deleteTodo= async(req,res)=>{
  try {
    const todoId=req.params.todoId;
    const todo = await Todo.findOneAndDelete({
      _id: todoId,
      userId: req.id,
    });

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }
    return res.status(200).json({
      success:true,
      message:"Todo deleted successfully"
    })
  } catch (error) {
    console.log(error);
  }
}
