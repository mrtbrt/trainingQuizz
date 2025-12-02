import Image from "next/image";
import Link from "next/link";


export default function LandPage() {
    return (

        <div className="flex h-screen relative bg-linear-to-r from-teal-200 to-teal-50">

            <div className="flex flex-col w-4xl py-48 px-40">

                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#02072A] text-shadow-md p-2">Ready to challenge  your brain?</h1>
                <p className="text-xl text-[#02072A] p-4">Discover what you know, learn something new, and have fun along the way. Take the quiz and see how you compare!</p>

                <div className="p-6">
                    <Link href={"/questions"}>
                        <button className="bg-[#8de5b0] hover:bg-[#a8ee9c] text-[#02072A] text-2xl border rounded-3xl p-3 px-20 cursor-pointer hover-" >
                            Start Quizz!
                        </button>
                    </Link>
                </div>

            </div>
            <div className="flex top-52 right-40 absolute">
                <Image className="rounded-2xl"
                    src="/download.jpeg"
                    width={700}
                    height={300}
                    alt={"question marks image"}
                ></Image>
            </div>
            <footer className="flex absolute place-self-end left-150 py-6">
                <p className="text-xs text-[#02072A]">Made with 🧠 by Marta, with the precisous help of Daniel, Francisco e Júlio.</p>
            </footer>
        </div>
)
}