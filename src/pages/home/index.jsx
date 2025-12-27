import { Button } from "@/components/ui/Button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import axios from "axios";
import { Loader } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api";
import { endpoint } from "../../utils/endpoint";

const Home = () => {
    const [data, setData] = useState([])
    const [error, setError] = useState(null);
    const [isLoading, setLoading] = useState(true);


    
    const getApi = async () => {
        try {
            const res = await api.get(endpoint.TODOS.GET_ALL_TODOS)
        
            setLoading(false);
            setData(res.data?.data);



        } catch (error) {
            console.log(error);
            setError(error);


        }
    }

    useEffect(() => {
        getApi()
    }, []);
    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-screen ">
                <Loader className="flex items-center justify-center animate-spin w-6 h-6" />
                Loading content...
            </div>
        )
    }


    return (

        <div className="p-6">
            <div className=" flex justify-between" >
                <h2 className="text-xl font-semibold mb-4">Todo List</h2>
                <Link to="/create-todo">
                    <Button>Create Todo</Button>
                </Link>

            </div>




            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Completed</TableHead>
                        <TableHead>Created At</TableHead>
                        <TableHead>Updated At</TableHead>


                    </TableRow>
                </TableHeader>


                <TableBody>



                    {data?.map((todo) => (
                        <TableRow key={todo._id}>
                            <TableCell className="font-medium">
                                {todo.title}
                            </TableCell>

                            <TableCell>
                                {todo.description || "N/A"}
                            </TableCell>

                            <TableCell>
                                <span
                                    className={`px-2 py-1 rounded text-sm font-medium ${todo.isComplete
                                        ? "bg-green-100 text-green-700"
                                        : "bg-red-100 text-red-700"
                                        }`}
                                >
                                    {todo.isComplete ? "Yes" : "No"}
                                </span>
                            </TableCell>

                            <TableCell>
                                {new Date(todo.createdAt).toLocaleDateString()}
                            </TableCell>

                            <TableCell>
                                {new Date(todo.updatedAt).toLocaleDateString()}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
      
    );
};

export default Home;
