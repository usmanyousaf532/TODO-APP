import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useLocation, useNavigate } from "react-router-dom";
import { endpoint } from "../../utils/endpoint";
import api from "../../api";

const EditTodo = () => {


const navigate=useNavigate();
  const location = useLocation()
  const todo = location.state.todo;
  console.log("🚀 ~ EditTodo ~ location:", todo)
  
  // ✅ Pretend this data came from API
  const existingTodo = {
    title: todo.title,
    description: todo.description,
  };

  const [formData, setFormData] = useState(existingTodo);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    // remove error on typing
    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    console.log("Updated Todo:", formData);

    // API call would go here

    try {
      const endpoint_url = `${endpoint.TODOS.UPDATE_TODO}/${todo._id}`
            const res = await api
            .patch(endpoint_url,{
                description:formData.description,
                title:formData.title

            }
        )
        navigate('/')

        toast.success("TODO IS UPDATED");

        navigate("/")
        } catch (error) {
            console.log(error)
            toast.error(error.response.data.errors[0].title)

        }
  };

  return (
    <div className="h-screen flex flex-col justify-center items-center  p-6 space-y-4">
      <h2 className="text-xl font-semibold">Edit Todo</h2>

      <form onSubmit={handleSubmit} className="space-y-4 w-96">
        {/* Title */}
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={errors.title ? "border-red-500" : ""}
          />
          {errors.title && (
            <p className="text-sm text-red-500">{errors.title}</p>
          )}
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            name="description"
            rows={4}
            value={formData.description}
            onChange={handleChange}
            className={errors.description ? "border-red-500" : ""}
          />
          {errors.description && (
            <p className="text-sm text-red-500">{errors.description}</p>
          )}
        </div>

        <Button type="submit" className="w-full">
          Update Todo
        </Button>
      </form>
    </div>
  );
};

export default EditTodo;
