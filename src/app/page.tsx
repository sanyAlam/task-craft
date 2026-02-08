export default function Home() {
  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <div className="mx-auto max-w-6xl px-8 py-10">
        {/* Top bar */}
        <header className="flex items-center justify-between">
          <div className="text-2xl font-semibold tracking-tight">
            Task<span className="text-neutral-700">Craft</span>
            <span className="ml-1 inline-block h-2 w-2 rounded-full bg-teal-400 align-middle" />
          </div>
          <div className="text-sm text-neutral-500">TaskCraft</div>
        </header>

        {/* Main grid */}
        <section className="mt-14 grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-start">
          {/* Left */}
          <div>
            <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight">
              Not every task should
              <br />
              be automated
            </h1>

            <p className="mt-10 max-w-md text-lg text-neutral-700">
              {/* Placeholder for your “rotating statements” later */}
              A calm, practical way to see where AI actually fits into your work — and where it
              doesn’t.
            </p>
          </div>

          {/* Right */}
          <div>
            <p className="mb-10 max-w-md text-lg text-neutral-700">
              Get a practical snapshot of where AI
              <br />
              actually fits into your work.
            </p>

            <div className="rounded-3xl border-2 border-neutral-900/90 p-10">
              <h2 className="text-xl font-semibold">Which best describes you today?</h2>

              <div className="mt-8 grid grid-cols-3 gap-5">
                <Pill active={false}>option 1</Pill>
                <Pill active>option 2</Pill>
                <Pill active={false}>option 3</Pill>

                <Pill active={false} className="col-span-1">
                  option 4
                </Pill>
                <Pill active={false} className="col-span-1">
                  option 5
                </Pill>
                <div className="col-span-1" />
              </div>
            </div>

            {/* Navigation */}
            <div className="mt-12 flex items-center justify-between">
              <button
                aria-label="Back"
                className="grid h-16 w-16 place-items-center rounded-full bg-neutral-400 text-white transition hover:bg-neutral-500"
              >
                <ArrowLeft />
              </button>

              <div className="text-lg text-neutral-700">Question 1/11</div>

              <button
                aria-label="Next"
                className="grid h-16 w-16 place-items-center rounded-full bg-teal-400 text-white transition hover:bg-teal-500"
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function Pill({
  children,
  active = false,
  className = "",
}: {
  children: React.ReactNode;
  active?: boolean;
  className?: string;
}) {
  return (
    <button
      className={[
        "h-14 w-full rounded-full px-6 text-sm font-medium",
        active ? "bg-teal-300 text-neutral-900" : "bg-neutral-300 text-neutral-700",
        "transition hover:opacity-90",
        className,
      ].join(" ")}
    >
      {children}
    </button>
  );
}

function ArrowLeft() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14.5 5L7.5 12L14.5 19"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9.5 5L16.5 12L9.5 19"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
