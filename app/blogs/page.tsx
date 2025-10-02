import connectDB from "@/lib/connectDb"
import NoteModel from "@/models/noteModel";

interface Note {
    title: string,
    content: string,
    _id: string,
    createdAt: string,
}

export default async function () {
    await connectDB();
    const blogs = await NoteModel.find({});
    return (
        <div>
            <h1 className="w-full text-center my-5 mx-auto text-3xl ">All the blogs</h1>
            {
                blogs.map((blog) => (
                    <BlogCard key={blog._id} blog={blog} />
                ))
            }
        </div>
    )
}

function BlogCard({ blog }: { blog: Note }) {
    return (
        <div className="border rounded-md p-4 m-4 hover:scale-105 transition-all duration-300">
            {
                blog._id
            }
            <h1 className="text-xl font-semibold">{blog.title}</h1>
            <p>{
                blog.content
            }</p>
        </div>
    )
}