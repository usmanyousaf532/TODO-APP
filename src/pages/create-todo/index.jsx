

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";
import api from "../../api";
import { endpoint } from "../../utils/endpoint";
import { useNavigate } from "react-router-dom";

const CreateTodo = () => {

    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        title: "",
        description: "",
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });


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

        // return true if no errors
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async(e) => {
        e.preventDefault();

        if (!validate()) return;

        console.log("Form Data:", formData);

        try {
            const res = await api.post(endpoint.TODOS.CREATE_TODO,{
                description:formData.description,
                title:formData.title

            }
        )
        toast.success("TODO IS CREATED");

        navigate("/")
        } catch (error) {
            console.log(error)
            toast.error(error.response.data.errors[0].title)

        }

        // ✅ Reset form after success
        setFormData({
            title: "",
            description: "",
        });
    };

    return (
        <div className="h-screen flex flex-col justify-center items-center   p-6 space-y-4">
            <h2 className="text-xl font-semibold">Create Todo</h2>

            <form onSubmit={handleSubmit} className="space-y-4 w-96">
                {/* Title */}
                <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                        id="title"
                        name="title"
                        placeholder="Enter title"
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
                        placeholder="Enter description"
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
                    Submit
                </Button>
            </form>
        </div>
    );
};

export default CreateTodo;
