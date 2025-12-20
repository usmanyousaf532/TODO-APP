import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/Button";
import { todos } from "../../constants/todo";
import { Link } from "react-router-dom";

const Home = () => {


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



                    {todos.map((todo) => (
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
