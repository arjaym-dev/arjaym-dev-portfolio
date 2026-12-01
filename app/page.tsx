import Image from 'next/image'
import Link from 'next/link'

const stats: { value: string; label: string }[] = [
    { value: '1,388', label: 'commits to the Back Office UI since Nov 2024' },
    { value: '233', label: 'Jira tickets delivered in that UI' },
    { value: '876', label: 'unit test files added or updated' },
    { value: '9', label: 'Claude Code skills and 2 subagents I wrote' },
]

export default function Home() {
    const button =
        'inline-block px-[30] py-[15] outline-0 border-2 border-solid rounded-xl hover:border-custom-fuchsia hover:bg-custom-fuchsia/10 transition-all'

    return (
        <div className="lg:w-4xl lg:mx-auto pt-10 pb-11">
            <div className="lg:flex lg:items-center lg:gap-x-14">
                <div className="shrink-0">
                    <div className="relative w-[220] h-[253] lg:w-[320] lg:h-[368] mx-auto">
                        <Image
                            fill
                            preload
                            loading="eager"
                            alt="Arjay Marquez"
                            src={'/profile.webp'}
                            sizes="(min-width: 1024px) 320px, 220px"
                            className="object-cover"
                        />
                    </div>
                </div>
                <div className="flex-1 max-w-xl mx-auto lg:mx-0 text-center lg:text-left mt-8 lg:mt-0">
                    <p className="text-xs tracking-widest uppercase text-gray-500">
                        Mid Frontend Developer · Calabarzon, Philippines
                    </p>
                    <h1 className="text-[clamp(40px,7vw,64px)] font-bold leading-tight mt-3 mb-6">
                        Idea/s To Reality.
                    </h1>
                    <p className="text-xl font-semibold leading-snug">
                        React developer who builds the <span className="text-custom-fuchsia">AI workflow</span> my team
                        ships with.
                    </p>
                    <p className="text-sm leading-relaxed mt-5">
                        Five years of React, two of them on a production enterprise Back Office platform.
                    </p>
                    <p className="text-sm leading-relaxed mt-3 mb-10">
                        Over the last year I stopped treating AI as autocomplete and started engineering with it: I
                        write the specs it works from, the skills and agents it runs, and the tests and review gates
                        that keep its output honest.
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                        <Link href="/works" className={button}>
                            See my Works!
                        </Link>
                        <Link href="/about" className={button}>
                            How I work
                        </Link>
                    </div>
                </div>
            </div>

            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="group border-2 p-4 rounded hover:border-custom-fuchsia transition-all"
                    >
                        <p className="text-3xl font-bold text-custom-fuchsia">{stat.value}</p>
                        <p className="text-xs mt-2">{stat.label}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}
