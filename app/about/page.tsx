const highlight = 'font-bold text-custom-fuchsia'
const card = 'border-2 p-4 rounded hover:border-custom-fuchsia transition-all'
const chip = 'p-1 border rounded text-xs'

const pipeline: { step: string; title: string; skill: string; description: string; qa?: boolean }[] = [
    {
        step: '01',
        title: 'Readiness',
        skill: 'qt-opsx-readiness',
        description:
            'Reviews the Jira epic and returns Ready, Groom first or Blocked, with decisions routed to PM, BE, UI or QA.',
    },
    {
        step: '02',
        title: 'Propose',
        skill: 'qt-opsx-propose',
        description:
            'Writes the OpenSpec change, then runs a QA-readiness gate: test-ID contract, automation traceability, spec-to-epic check.',
        qa: true,
    },
    {
        step: '03',
        title: 'Breakdown',
        skill: 'qt-opsx-breakdown · team skill, adapted',
        description:
            "Splits the spec into BE, UI and QA Jira tickets, with story points based on the team's own estimates.",
    },
    {
        step: '04',
        title: 'Build',
        skill: 'qt-ui-change',
        description:
            'Encodes our architecture, Redux rules, i18n, locator naming and MUI upgrade notes, so generated code fits the repo.',
    },
    {
        step: '05',
        title: 'Test',
        skill: 'create-unit-test · data-test-id',
        description:
            'Vitest specs for the change and stable data-testid locators for the Playwright suite. Pre-push gates must pass.',
        qa: true,
    },
    {
        step: '06',
        title: 'Review',
        skill: 'opsx-ui-mr-review',
        description:
            'A subagent audits each MR for locator consistency, spec gaps and anything that will block QA automation.',
        qa: true,
    },
    {
        step: '07',
        title: 'Archive',
        skill: 'qt-opsx-archive · amend · team skills, adapted',
        description: 'Amends specs when review finds a gap, and archives them once the code reaches master.',
    },
]

const quality: { title: string; description: string }[] = [
    {
        title: 'Unit tests with Vitest',
        description:
            "876 test files added or updated since I joined. I built a skill that writes specs in our repo's conventions, and I review every one before it ships.",
    },
    {
        title: 'Locators for QA automation',
        description:
            'Every data-testid follows a rule-based naming contract defined in the spec, so the Playwright suite can find elements without guessing.',
    },
    {
        title: 'QA gate before code exists',
        description:
            'Proposals must pass a QA-readiness check first. Findings that used to come back in QA review now get caught while the spec is written.',
    },
    {
        title: 'Defect triage with evidence',
        description:
            'A triage subagent checks a QA report against the source, the git history and the epic. It decides UI, backend, config or works-as-specified, and backs the call with proof.',
    },
]

const beforeNow: { before: string; now: string }[] = [
    {
        before: 'Read the ticket, start coding, ask questions mid-way',
        now: 'Check epic readiness and settle open decisions before any code',
    },
    {
        before: 'Wrote tests at the end, when there was time',
        now: 'Define test IDs and test cases in the spec, then build to them',
    },
    {
        before: 'Answered every QA question by hand',
        now: 'Agents draft the replies and triage. I review and approve.',
    },
    {
        before: 'Used AI chat for snippets now and then',
        now: 'Write and maintain the skills and agents the team uses',
    },
]

const skills: { group: string; items: string[] }[] = [
    { group: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'MUI', 'Redux', 'Next.js', 'Tailwind', 'i18n'] },
    {
        group: 'AI engineering',
        items: [
            'Claude Code',
            'Skills and subagents',
            'Spec-driven development',
            'MCP connectors',
            'Headless agents',
            'Prompt design',
        ],
    },
    {
        group: 'Testing and delivery',
        items: ['Vitest', 'Playwright locators', 'Defect triage', 'Git', 'Bitbucket / GitLab', 'Node / Express'],
    },
    {
        group: 'DevOps',
        items: [
            'Docker',
            'Docker Compose',
            'Ansible',
            'AWS (ECR, EC2)',
            'Bitbucket Pipelines',
            'CI/CD',
            'NGINX',
            'Vercel',
            'Serverless functions',
        ],
    },
]

const certifications: string[] = [
    'Learning Full-Stack JavaScript Development: MongoDB, Node, and React',
    'MERN Essential Training',
    'Building RESTful APIs with Node.js and Express',
    'Node.js: Securing RESTful APIs',
]

const Section = ({ title, intro, children }: { title: string; intro?: string; children: React.ReactNode }) => (
    <section className="mt-14">
        <h2 className="text-md font-bold">{title}</h2>
        {intro && <p className="text-xs text-gray-500 mt-2">{intro}</p>}
        <div className="mt-5">{children}</div>
    </section>
)

export default function Page() {
    return (
        <div className="lg:w-4xl lg:mx-auto pt-10 mb-10 text-sm">
            <div className="flex flex-col gap-y-4">
                <p>
                    Hi, I&apos;m <span className={highlight}>Arjay Marquez</span>, a{' '}
                    <span className={highlight}>Mid Frontend Developer</span> with five years of{' '}
                    <span className={highlight}>React</span>, from freelance MERN work to a production enterprise Back
                    Office platform.
                </p>
                <p>
                    Over the last year I stopped treating <span className={highlight}>AI</span> as autocomplete and
                    started engineering with it. I write the <span className={highlight}>specs</span> it works from, the{' '}
                    <span className={highlight}>Claude Code skills and agents</span> it runs, and the{' '}
                    <span className={highlight}>tests and review gates</span> that keep its output honest. I also ship
                    my own front-end releases with <span className={highlight}>Docker</span>,{' '}
                    <span className={highlight}>Ansible</span> and <span className={highlight}>AWS</span>.
                </p>
                <p>
                    On a personal note, I&apos;m an IT graduate who loves <span className={highlight}>gaming</span>,{' '}
                    <span className={highlight}>airsoft</span>, and taking long <span className={highlight}>walks</span>{' '}
                    to unwind.
                </p>
                <p>
                    Reach me at{' '}
                    <a href="mailto:marquezarjay0323@gmail.com" className={`${highlight} hover:underline`}>
                        marquezarjay0323@gmail.com
                    </a>{' '}
                    or on{' '}
                    <a
                        href="https://www.linkedin.com/in/arjay-marquez-52a23b1ab"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${highlight} hover:underline`}
                    >
                        LinkedIn
                    </a>
                    .
                </p>
            </div>

            <Section
                title="How a feature moves through my AI pipeline"
                intro="Every Back Office epic I pick up goes through the same spec-driven flow. Each step runs a Claude Code skill. I wrote most of them, adapted the team's shared skills for the rest, and built the QA steps into the flow from the start."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {pipeline.map((item) => (
                        <div key={item.step} className={`group ${card} ${item.qa ? 'border-custom-fuchsia/60' : ''}`}>
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-gray-500">{item.step}</span>
                                {item.qa && (
                                    <span className="text-[10px] uppercase tracking-wider text-custom-fuchsia">
                                        QA gate
                                    </span>
                                )}
                            </div>
                            <h3 className="font-semibold mt-1 group-hover:text-custom-fuchsia transition-all">
                                {item.title}
                            </h3>
                            <p className="font-mono text-[11px] text-gray-500 mt-1">{item.skill}</p>
                            <p className="text-xs mt-2.5">{item.description}</p>
                        </div>
                    ))}
                </div>
            </Section>

            <Section
                title="Test cases and quality"
                intro="AI makes it cheap to write code, so I put the effort into proving it works. I treat tests and locators as part of the feature, not an afterthought."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {quality.map((item) => (
                        <div key={item.title} className={`group ${card}`}>
                            <h3 className="font-semibold group-hover:text-custom-fuchsia transition-all">
                                {item.title}
                            </h3>
                            <p className="text-xs mt-2.5">{item.description}</p>
                        </div>
                    ))}
                </div>
                <pre className="mt-4 p-4 border-2 rounded text-[11px] leading-6 overflow-x-auto">
                    <span className="text-gray-500">$ git push # pre-push gates</span>
                    {'\n'}
                    <span className="text-custom-fuchsia">✓</span> counterpart tests present for changed modules
                    {'\n'}
                    <span className="text-custom-fuchsia">✓</span> vitest related specs passed
                    {'\n'}
                    <span className="text-custom-fuchsia">✓</span> lint + types
                    {'\n'}
                    <span className="text-custom-fuchsia">!</span> translation key shared by 3 screens →
                    qt-translation-key-check flags it before copy changes leak
                </pre>
            </Section>

            <Section
                title="What changed in how I work"
                intro="I didn't stay on the sidelines. Here is the difference between how I worked before and how I work now."
            >
                <div className="grid grid-cols-2 gap-4 text-xs">
                    <p className="font-bold uppercase tracking-wider text-gray-500">Before</p>
                    <p className="font-bold uppercase tracking-wider text-custom-fuchsia">Now</p>
                    {beforeNow.map((row) => (
                        <div key={row.before} className="contents">
                            <p className="border-l-2 pl-3">{row.before}</p>
                            <p className="border-l-2 border-custom-fuchsia pl-3">{row.now}</p>
                        </div>
                    ))}
                </div>
            </Section>

            <Section title="Skills" intro="Grouped by what I use them for.">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {skills.map((group) => (
                        <div key={group.group}>
                            <p className={highlight}>{group.group}</p>
                            <div className="flex flex-wrap gap-2 mt-2.5">
                                {group.items.map((item) => (
                                    <span key={item} className={chip}>
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </Section>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <h2 className="text-md font-bold">Certifications</h2>
                    <ul className="mt-3 pl-5">
                        {certifications.map((cert) => (
                            <li key={cert} className="text-xs list-disc mb-1">
                                {cert}
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h2 className="text-md font-bold">Education</h2>
                    <p className="text-xs mt-3">
                        <span className={highlight}>Asian Institute of Technology and Education</span>
                        <br />
                        IT, Computer Programming (2018 – 2020)
                    </p>
                </div>
            </div>
        </div>
    )
}
