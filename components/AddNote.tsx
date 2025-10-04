'use client'
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import axios from "axios"
import { CrossIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

export function NoteCreatingModel({ id }: { id: string }) {
    const router = useRouter();
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {

        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const title = formData.get("title") as string
        const content = formData.get("content") as string
        try {
            const res = await axios.post("/api/notes", { title, content });
            toast.success("Note created successfully");
            console.log(res);
        } catch (error) {
            toast.error("something went wrong");
            console.log(error)
        }


    }
    const handleEdit = async (e: React.FormEvent<HTMLFormElement>) => {

        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const title = formData.get("title") as string
        const content = formData.get("content") as string
        try {
            const res = await axios.put(`/api/notes/${id}`, { title, content });
            toast.success("Note updated successfully");
            router.refresh();

            console.log(res);
        } catch (error) {
            toast.error("something went wrong");
            console.log(error)
        }


    }

    return (
        <Dialog>

            <DialogTrigger asChild>
                <Button variant="outline">{id ? <CrossIcon className="rotate-45" /> : "Create Note"}</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{id ? "Edit Note" : "Create Note"}</DialogTitle>
                    <DialogDescription>
                        {id ? "update Note" : "Create Note"}
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={id ? handleEdit : handleSubmit}>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label htmlFor="title">Title</Label>
                            <Input id="title" name="title" placeholder="Enter title" />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="content">Content</Label>
                            <Input id="content" name="content" placeholder="Enter Content" />
                        </div>
                    </div>
                    <DialogFooter className="mt-4">
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>

                        <Button type="submit" >{id ? "Edit Note" : "Create Note"}</Button>
                    </DialogFooter>
                </form>
            </DialogContent>

        </Dialog>
    )
}
