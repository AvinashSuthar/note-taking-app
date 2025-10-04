"use client"

import { Note } from "@/app/blogs/page"
import axios from "axios"
import { DeleteIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { NoteCreatingModel } from "./AddNote"

export function BlogCard({ blog }: { blog: Note }) {
    const router = useRouter();
    const handleDelete = async (id: string) => {
        try {
            const res = await axios.delete(`/api/notes/${id}`);
            if (res.status === 200) {
                toast.success(res.data.message);
                router.refresh();
            }
        } catch (error) {
            console.log(error)
            toast.error("Something went wrong");
        }
    }
    return (
        <div className="border flex justify-between px-12 rounded-md p-4 m-4 transition-all duration-300">

            <div>
                <h1 className="text-xl font-semibold">{blog.title}</h1>
                <p>{
                    blog.content
                }</p>
           </div>
            <div className="flex flex-col gap-5">
                <NoteCreatingModel  id={blog._id} />
                <button onClick={() => handleDelete(blog._id)} className="text-red-600"><DeleteIcon /></button>
            </div>
        </div>
    )
}