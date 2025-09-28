import { NoteCreatingModel } from "@/components/AddNote";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="h-screen w-full flex flex-col gap-5 items-center justify-center">


      <h1 className="font-bold text-5xl">Note taking app</h1>
      <NoteCreatingModel />
      <Link href="/blogs">
        <Button>View All Notes</Button>
      </Link>
    </div>
  );
}
