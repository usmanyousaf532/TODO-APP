import { Button } from "@/components/ui/Button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Edit, Loader, Trash } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api";
import { endpoint } from "../../utils/endpoint";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog"
import { toast } from "sonner";

const Home = () => {
    const [data, setData] = useState([])
    const [error, setError] = useState(null);
    const [isLoading, setLoading] = useState(true);
    const [open, setOpen] = useState(false);
    const [id, setId] = useState("")
    const [isDeleting,setDeleting] = useState(false);

    const handleOpen = (id) => {
        setOpen(true);
        setId(id);
    }

    const handleDelete = async () => {
        try {
            setDeleting(true);
            const res = await api.delete(`${endpoint.TODOS.DELETE_TODO}/${id}`)
            setDeleting(false)
            setOpen(false)
            getApi()

            toast.success("successful")

            
        } catch (error) {
            toast.error("failed")
            
        }

    }



    const getApi = async () => {
        try {
            const res = await api.get(endpoint.TODOS.GET_ALL_TODOS)

            setLoading(false);
            console.log(res.data);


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
                        <TableHead>Actions</TableHead>
                        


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
                            <TableCell>
                                <Trash className="text-red-700" onClick={() => handleOpen(todo._id)} />
                            </TableCell>
                            <TableCell>
                               <Link to={'/edit-todo'} state={{ todo}} ><Edit /></Link> 
                            </TableCell>


                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="max-w-md">
                    <DialogHeader>
                        <DialogTitle>Delete Confirmation</DialogTitle>
                        <DialogDescription>
                            Are you sure you want to delete this item?
                            This action cannot be undone.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="flex justify-end gap-3 mt-4">
                        <Button  variant="outline" onClick={() => setOpen(false)}>
                            Cancel
                        </Button>

                        <Button disabled ={isDeleting} variant="destructive" onClick={handleDelete} >
                            
                             {
                                isDeleting?"Deleting " : "Yes,Delete"
                            }
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>

    );
};

export default Home;
