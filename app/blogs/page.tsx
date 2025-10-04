import { BlogCard } from "@/components/BlogCard";
import connectDB from "@/lib/connectDb"
import NoteModel from "@/models/noteModel";

export interface Note {
    title: string,
    content: string,
    _id: string,
    createdAt: string,
}

export default async function () {
    await connectDB();
    const blogs = await NoteModel.find({});
    const blogsData: Note[] = JSON.parse(JSON.stringify(blogs));
    return (
        <div>
            <h1 className="w-full text-center my-5 mx-auto text-3xl ">All the blogs</h1>
            {
                blogsData.map((blog) => (
                    <BlogCard key={blog._id} blog={blog} />
                ))
            }
        </div>
    )
}

