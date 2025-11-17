import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <>
    <main className="flex min-h-screen gap-5 items-center justify-center">
      <h1> HEllo WOrld ! </h1>
      <Button >  <Link href='/login'> Login here </Link> </Button>
    
    </main>
     
      
    </>
  );
}
