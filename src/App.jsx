const highlightCards = [
  {
    title: 'Project Leadership',
    text: 'Placeholder for the kinds of initiatives you lead, from kickoff through launch and follow-through.',
  },
  {
    title: 'Team Coordination',
    text: 'Placeholder for how you align designers, engineers, stakeholders, and shifting timelines.',
  },
  {
    title: 'Operational Clarity',
    text: 'Placeholder for the systems, rituals, and documentation habits that keep work moving.',
  },
]

const featuredProjects = [
  {
    name: 'Project Placeholder One',
    type: 'Cross-functional launch',
    summary:
      'Add a short story here about a launch, rollout, or process improvement you helped drive.',
    impact: '[Placeholder metric or outcome]',
  },
  {
    name: 'Project Placeholder Two',
    type: 'Process design',
    summary:
      'Use this space for a project where you improved communication, planning, or delivery.',
    impact: '[Placeholder timeline, savings, or adoption result]',
  },
  {
    name: 'Project Placeholder Three',
    type: 'Team operations',
    summary:
      'Reserve this for a project that shows your judgment, leadership, and ability to bring structure.',
    impact: '[Placeholder impact statement]',
  },
]

const strengths = [
  'Roadmapping and milestone planning',
  'Cross-team communication',
  'Meeting facilitation and follow-through',
  'Risk tracking and dependency management',
  'Documentation and operating rhythm design',
  'Stakeholder updates and expectation setting',
]

const reflectionPrompts = [
  'What kinds of projects do I want to be hired for?',
  'What does my best project management work actually look like in practice?',
  'Which outcomes prove my value beyond simply being organized?',
  'What tools or rituals do I use that make teams feel calmer and clearer?',
  'What stories from school, work, internships, or volunteer projects best show ownership?',
]

function App() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#fbf3e7_0%,#f7ecde_42%,#f2e3d2_100%)] text-stone-800">
      <section className="px-5 pb-16 pt-6 md:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <header className="mb-8 flex flex-col gap-4 rounded-full border border-[#d8c3aa] bg-[#fff9f1]/85 px-5 py-4 shadow-[0_12px_40px_rgba(107,72,49,0.08)] backdrop-blur md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-[#9a6d47]">
                Personal website
              </p>
              <h1 className="mt-1 text-2xl font-semibold text-[#5f4331]">
                Kimeng
              </h1>
            </div>

            <nav className="flex flex-wrap gap-2 text-sm text-[#7d5a43]">
              {['About', 'Projects', 'Approach', 'Timeline', 'Contact'].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="rounded-full border border-[#e6d3bd] px-4 py-2 transition hover:border-[#c98e67] hover:bg-[#fff3e7]"
                  >
                    {item}
                  </a>
                ),
              )}
            </nav>
          </header>

          <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-6 rounded-[2rem] border border-[#dec8b1] bg-[#fffaf3]/90 p-8 shadow-[0_24px_60px_rgba(120,82,54,0.09)] md:p-12">
              <p className="w-fit rounded-full bg-[#f4dfca] px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#8f5f3d]">
                Wholesome portfolio home
              </p>
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.3em] text-[#a3734c]">
                  Project management placeholder site
                </p>
                <h2 className="max-w-3xl text-5xl leading-[1.05] font-semibold tracking-tight text-[#4f3829] md:text-7xl">
                  A warm, grounded space for your work, process, and leadership.
                </h2>
                <p className="max-w-2xl text-lg leading-8 text-[#6f5544]">
                  This homepage is structured to present you as someone who
                  brings calm, clarity, and momentum to collaborative work. Swap
                  the placeholder copy with your own project stories, wins, and
                  working style.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="rounded-full bg-[#b9724f] px-6 py-3 text-sm font-semibold text-[#fff9f5] transition hover:bg-[#a76342]"
                >
                  View projects
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-[#d8b497] bg-[#fff8f2] px-6 py-3 text-sm font-semibold text-[#7a533d] transition hover:bg-[#fff0e3]"
                >
                  Contact placeholder
                </a>
              </div>
            </div>

            <aside className="grid gap-4">
              <div className="rounded-[2rem] border border-[#d8c3aa] bg-[#6e8f72] p-6 text-[#f8f1e6] shadow-[0_20px_45px_rgba(79,106,82,0.18)]">
                <p className="text-xs uppercase tracking-[0.28em] text-[#e7ddc9]">
                  Positioning idea
                </p>
                <p className="mt-4 text-2xl font-semibold leading-snug">
                  “I help teams turn moving pieces into clear plans and finished
                  work.”
                </p>
              </div>

              <div className="rounded-[2rem] border border-[#e3cfba] bg-[#fff6ec] p-6">
                <p className="text-sm font-semibold text-[#7e5a45]">
                  Replace with:
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-[#6e5647]">
                  <li>Your headline</li>
                  <li>Your current role or target role</li>
                  <li>Your strongest projects</li>
                  <li>Your preferred industries or teams</li>
                </ul>
              </div>
            </aside>
          </section>

          <section className="mt-8 grid gap-4 md:grid-cols-3">
            {highlightCards.map((card) => (
              <article
                key={card.title}
                className="rounded-[1.75rem] border border-[#dfc7b0] bg-[#fff8f0] p-6 shadow-[0_12px_30px_rgba(124,85,57,0.06)]"
              >
                <p className="text-sm uppercase tracking-[0.24em] text-[#aa7652]">
                  Core focus
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-[#553c2d]">
                  {card.title}
                </h3>
                <p className="mt-3 leading-7 text-[#725948]">{card.text}</p>
              </article>
            ))}
          </section>

          <section
            id="about"
            className="mt-10 grid gap-6 rounded-[2rem] border border-[#d9c3ae] bg-[#fffaf4]/95 p-8 md:grid-cols-[1.1fr_0.9fr] md:p-10"
          >
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-[#a1704d]">
                About
              </p>
              <h2 className="mt-3 text-4xl font-semibold text-[#50392a]">
                A placeholder intro that sounds thoughtful, calm, and capable.
              </h2>
              <p className="mt-5 max-w-2xl leading-8 text-[#6f5645]">
                Add a short story here about how you think, what kind of teams
                you love supporting, and how you approach work when things feel
                messy or ambiguous. This section should feel human, not overly
                corporate.
              </p>
            </div>

            <div className="rounded-[1.75rem] border border-[#ead7c4] bg-[#f8ecdd] p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#956648]">
                Profile placeholders
              </p>
              <dl className="mt-5 space-y-4 text-sm text-[#6c5547]">
                <div>
                  <dt className="font-semibold text-[#573f30]">Current role</dt>
                  <dd>[Project coordinator / PM student / aspiring PM]</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#573f30]">Based in</dt>
                  <dd>[City, state, or remote]</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#573f30]">Interested in</dt>
                  <dd>[Tech, operations, healthcare, nonprofit, education]</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#573f30]">Known for</dt>
                  <dd>[Calm execution, follow-through, communication, clarity]</dd>
                </div>
              </dl>
            </div>
          </section>

          <section id="projects" className="mt-10">
            <div className="mb-5">
              <p className="text-sm uppercase tracking-[0.28em] text-[#a1704d]">
                Featured projects
              </p>
              <h2 className="mt-3 text-4xl font-semibold text-[#50392a]">
                Use projects to show decision-making, coordination, and outcomes.
              </h2>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <article
                  key={project.name}
                  className="flex h-full flex-col rounded-[1.75rem] border border-[#dcc6b0] bg-[#fff8f0] p-6 shadow-[0_12px_30px_rgba(124,85,57,0.05)]"
                >
                  <p className="text-sm uppercase tracking-[0.24em] text-[#ab7753]">
                    {project.type}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold text-[#553c2d]">
                    {project.name}
                  </h3>
                  <p className="mt-4 flex-1 leading-7 text-[#715949]">
                    {project.summary}
                  </p>
                  <div className="mt-6 rounded-2xl bg-[#f7eadb] px-4 py-3 text-sm text-[#7c5a43]">
                    <span className="font-semibold text-[#5b4030]">Impact:</span>{' '}
                    {project.impact}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section
            id="approach"
            className="mt-10 grid gap-6 rounded-[2rem] border border-[#d8c1aa] bg-[#fff9f2] p-8 md:grid-cols-[0.85fr_1.15fr] md:p-10"
          >
            <div className="rounded-[1.75rem] bg-[#7e9a82] p-6 text-[#f9f3ea]">
              <p className="text-sm uppercase tracking-[0.24em] text-[#e9e0d0]">
                Working style
              </p>
              <h2 className="mt-3 text-3xl font-semibold">
                Show how you make teams feel supported and on track.
              </h2>
              <p className="mt-4 leading-8 text-[#f4eadf]">
                This section is where you describe your management philosophy,
                communication habits, and how you handle ambiguity with care.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {strengths.map((item) => (
                <div
                  key={item}
                  className="rounded-[1.5rem] border border-[#e5d2bf] bg-[#fffdf9] px-5 py-4 text-sm font-medium text-[#644d3e]"
                >
                  {item}
                </div>
              ))}
            </div>
          </section>

          <section id="timeline" className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[2rem] border border-[#dcc5af] bg-[#fff8f0] p-8">
              <p className="text-sm uppercase tracking-[0.28em] text-[#a16f4b]">
                Timeline placeholder
              </p>
              <h2 className="mt-3 text-4xl font-semibold text-[#50392a]">
                Add your path in a way that feels personal, not just resumelike.
              </h2>
              <p className="mt-4 leading-8 text-[#6f5645]">
                You can use this area for school, internships, volunteer work,
                leadership roles, certifications, or a transition story into
                project management.
              </p>
            </div>

            <div className="space-y-4">
              {[
                '[Year range] - Role, company, school, or chapter title',
                '[Year range] - Key learning, promotion, project, or pivot',
                '[Year range] - Another milestone worth highlighting',
              ].map((entry) => (
                <div
                  key={entry}
                  className="rounded-[1.5rem] border border-[#e2ccb7] bg-[#fffaf4] px-5 py-5 text-[#694f40]"
                >
                  {entry}
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
            <div className="rounded-[2rem] border border-[#dbc4ad] bg-[#fff8ef] p-8">
              <p className="text-sm uppercase tracking-[0.28em] text-[#a16f4b]">
                Testimonial placeholders
              </p>
              <blockquote className="mt-4 text-xl leading-9 text-[#5c4333]">
                “Add a short quote here from someone who trusted you to keep a
                project organized, collaborative, and moving.”
              </blockquote>
              <p className="mt-4 text-sm text-[#8b6a54]">
                [Name, title, company]
              </p>
            </div>

            <div className="rounded-[2rem] border border-[#d7c0a8] bg-[#f4e6d7] p-8">
              <p className="text-sm uppercase tracking-[0.28em] text-[#8f6344]">
                Brainstorm prompts
              </p>
              <ul className="mt-5 space-y-3 leading-7 text-[#654c3d]">
                {reflectionPrompts.map((prompt) => (
                  <li key={prompt}>{prompt}</li>
                ))}
              </ul>
            </div>
          </section>

          <section
            id="contact"
            className="mt-10 rounded-[2rem] border border-[#d9c2aa] bg-[#5c785f] p-8 text-[#f8f1e7] shadow-[0_18px_45px_rgba(62,83,63,0.22)] md:p-10"
          >
            <p className="text-sm uppercase tracking-[0.28em] text-[#e8dcc9]">
              Contact
            </p>
            <h2 className="mt-3 max-w-2xl text-4xl font-semibold">
              Leave a gentle, clear next step for people who want to work with
              you.
            </h2>
            <p className="mt-4 max-w-2xl leading-8 text-[#f0e6d9]">
              Replace this with your real invitation, email, LinkedIn, and any
              call to action for recruiters, collaborators, or clients.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="mailto:placeholder@email.com"
                className="rounded-full bg-[#f7efe4] px-6 py-3 text-sm font-semibold text-[#4e3a2d] transition hover:bg-white"
              >
                placeholder@email.com
              </a>
              <a
                href="/"
                className="rounded-full border border-[#cfe0cf] px-6 py-3 text-sm font-semibold text-[#f7efe4] transition hover:bg-white/10"
              >
                LinkedIn placeholder
              </a>
            </div>
          </section>
        </div>
      </section>
    </main>
  )
}

export default App
