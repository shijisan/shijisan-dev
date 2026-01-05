"use client"

import { ExternalLink, Eye, Link, Play } from "lucide-react";

interface exp {
    date1: string;
    date2?: string;
    title: string;
    company: string;
}

export default function AltPage() {

    const exp: exp[] = [
        {date1: "Current", title: "Software Engineer", company: "Hipe Japan / Datt"},
        {date1: "12/12/12", date2: "11/11/11", title: "Front-End Developer", company: "HVAC Supplies"},
        {date1: "12/12/12", date2: "11/11/11", title: "Web Developer", company: "Matcha Fuel"},
        {date1: "12/12/12", date2: "11/11/11", title: "Front-End Developer", company: "Free Soul"},
        {date1: "12/12/12", date2: "11/11/11", title: "Front-End Developer", company: "Hambi Media"},
    ]

    return (
        <>
            <main className="flex flex-col items-center justify-center min-h-screen md:py-0 py-8 md:px-0 px-6">
                <section className="flex md:flex-row flex-col max-w-7xl w-full justify-center md:gap-0 gap-12">
                    <div className="flex flex-col md:w-1/2 w-full md:gap-0 gap-12">
                        <div className="md:h-full h-32 w-full rounded-l-sm md:rounded-r-none rounded-r bg-stone-800 relative overflow-y-hidden flex justify-center border border-stone-200/50 md:border-r-0 drop-shadow-rose-200/10 drop-shadow-xl">
                            <div className="md:w-4/6 w-5/6 flex-col md:pt-8 pt-6 flex items-center">
                                <div className="w-full justify-between flex">
                                    <h1 className="font-poppins font-bold tracking-widest md:text-3xl text-2xl">shijisan</h1>
                                    <div>
                                        <p className="text-end md:text-sm text-xs text-foreground/80">Software<br/>Engr.</p>
                                    </div>
                                </div>
                                <div className="rounded-full aspect-square w-3/5 h-auto bg-rose-300 absolute top-1/2"> </div>
                            </div>
                        </div>
                        <div className="size-full flex flex-col gap-8 items-center px-12 justify-center text-foreground/80">
                            <p><span className="text-foreground font-semibold tracking-wide">(Christian James Santos)</span> Software engineer from the Philippines specializing in Web Technologies and is a passionate developer learning other various stacks and solving niche yet sophisticated problems.</p>
                            <p>Is a supporter of FOSS, enjoys client side development and reverse engineering on personal projects.</p>
                        </div>
                    </div>
                    <div className="flex flex-col border border-stone-200/50 bg-stone-900 md:w-fit w-full rounded-r-sm md:rounded-tl-none rounded-tl-/
                     rounded-tl-sm md:rounded-br-none rounded-br-sm md:rounded-bl-sm">
                        <div className="py-4 border-b border-stone-200/50">
                            <h2 className="text-lg font-bold w-full text-center font-poppins tracking-wide">Experience</h2>
                        </div>
                        <ul className="flex flex-col gap-2 w-full">
                            {
                                exp.map((item, idx) => (
                                    <li className="flex flex-row p-4 md:gap-12 gap-8 odd:bg-stone-800 h-fit group" key={idx}>
                                        <div className="flex flex-col justify-center">
                                            <p className={`text-sm font-semibold ${item.date1 === "Current" && "text-rose-300"}`}>{item.date1}</p>   
                                            {item.date2 && (<p className="text-xs text-foreground/80">{item.date2}</p>)}   
                                        </div>
                                        <div className="flex flex-col min-w-0 flex-1">
                                            <p className="font-semibold w-full whitespace-nowrap">{item.title}</p>
                                            <p className="text-sm text-foreground/80">{item.company}</p>
                                        </div>
                                        <div className="ml-auto flex items-center justify-center aspect-square">
                                            <a className="group-hover:opacity-100 block md:opacity-0" href="#"><ExternalLink /></a>
                                        </div>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                </section>
            </main>
        </>
    )
}