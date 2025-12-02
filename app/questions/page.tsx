"use client"

import { LucideArrowRight } from "lucide-react";
import next from "next";
import { useEffect, useState } from "react";

export default function Questions() {

    interface Iquestions {
        type: string;
        difficulty: string;
        category: string;
        question: string;
        correct_answer: string;
        incorrect_answers: string[];
    }

    const [questions, setQuestions] = useState<Iquestions[]>([]);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [Answers, setAwswers] = useState<string[]>([]);
    const [selectedAnswer, setSelectedAnswer] = useState("")
    const [transition, setTransition] = useState(false)

    const handleClick = (answer: string) => {
        console.log(answer)
        setSelectedAnswer(answer)
    }

    const handleNext = () => {
        if (transition) return
        setTransition(true)

        setTimeout(() => {
            setTransition(false)
            if (currentQuestion + 1 >= questions.length) return;

            setCurrentQuestion((ps) => ps + 1)
            setSelectedAnswer("");
        }, 1000)


    }

    useEffect(() => {
        const fetchData = async () => {
            const response = await fetch("https://opentdb.com/api.php?amount=10&difficulty=medium&type=multiple")
            const data: Iquestions[] = (await response.json()).results;

            //pedi ajuda ao chatgpt porque estava sempre a dar erro quando eu fazia const=question [0]
            if (data && data.length > 0) {
                setQuestions(data);
                console.log(data);
            } else {
                console.error("No questions returned from API");
            }
        }


        fetchData()
    }, [])

    useEffect(() => {

        if (!questions[currentQuestion]) return;


        const allAnswers = [questions[currentQuestion].correct_answer].concat(questions[currentQuestion].incorrect_answers);
        const random = allAnswers.sort(() => Math.random() - 0.5);

        setAwswers(random);
    }, [currentQuestion, questions])


    if (!questions[currentQuestion])
        return (
            <div className="flex flex-wrap justify-center items-center place-content-center">
                <h1 className="text-6xl">Loading...</h1>
            </div>);
    return (

        <div className="h-screen flex items-center justify-center bg-linear-to-r from-teal-200 to-teal-50 p-7">

            {questions[currentQuestion] && (
                <div className="flex flex-col justify-center items-center border-2 rounded-3xl p-8 bg-teal-50 shadow-lg max-w-xl w-full">
                    <h1 className="text-3xl text-[#02072A] p-5">{questions[currentQuestion].question}</h1>
                    <div className="flex flex-col gap-6 w-full p-2">
                        {Answers.map((answer, i) => (
                            <button
                                key={i}
                                onClick={() => handleClick(answer)}
                                className={`flex border-2 rounded-xl justify-center p-3 text-[#02072A] shadow-2xl cursor-pointer text-lg 
                                    ${selectedAnswer === answer ? "bg-teal-400" : " bg-teal-100  hover:bg-teal-200"}
                                    ${transition && (answer === questions[currentQuestion].correct_answer ? "!bg-green-400" : selectedAnswer !== questions[currentQuestion].correct_answer && selectedAnswer === answer && "!bg-red-500")}`}>
                                {answer}
                            </button>

                        ))}
                    </div>
                    <div className="flex gap-96 p-6">
                        <div></div>
                        <button className="flex cursor-pointer gap-3 p-3 border w-fit rounded-full text-xl text-[#02072A] shadow-2xl bg-teal-100 hover:bg-teal-200"
                            onClick={handleNext}
                        >
                            Next<LucideArrowRight />
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}
