export default function ReportLoading() {
  return (
    <main className="relative min-h-screen bg-transparent text-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(900px 500px at 12% -6%, rgba(232,181,111,0.07), transparent 62%), radial-gradient(800px 500px at 92% 4%, rgba(217,141,106,0.05), transparent 60%)",
        }}
      />
      <div className="film-grain pointer-events-none fixed inset-0 z-0 opacity-50" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 py-6 sm:px-8 sm:py-8">
        {/* Masthead */}
        <div className="mb-12 flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface-base/70 px-4 py-3.5 backdrop-blur-xl sm:mb-16">
          <div className="h-5 w-28 animate-pulse rounded-full bg-surface-subtle" />
          <div className="hidden h-3 w-36 animate-pulse rounded-full bg-surface-subtle sm:block" />
          <div className="h-6 w-28 animate-pulse rounded-full bg-surface-subtle" />
        </div>

        <div className="space-y-20 pb-24 sm:space-y-28 sm:pb-32">
          {/* Hero */}
          <section className="animate-pulse">
            <div className="flex items-center justify-between border-b border-line pb-5">
              <div className="h-3 w-56 rounded-full bg-surface-subtle" />
              <div className="h-3 w-32 rounded-full bg-surface-subtle" />
            </div>

            <div className="mt-14 space-y-5">
              <div className="h-3 w-44 rounded-full bg-surface-subtle" />
              <div className="h-20 w-2/3 max-w-xl rounded-2xl bg-surface-subtle sm:h-28" />
            </div>

            <div className="mt-10 flex items-center gap-4 border-b border-line pb-8">
              <div className="h-16 w-16 rounded-full bg-surface-subtle" />
              <div className="space-y-2.5">
                <div className="h-3.5 w-32 rounded-full bg-surface-subtle" />
                <div className="h-2.5 w-48 rounded-full bg-surface-subtle" />
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-28 rounded-2xl border border-line bg-surface-subtle"
                />
              ))}
            </div>

            <div className="mt-8 h-28 rounded-2xl border border-line bg-surface-subtle" />
          </section>

          {/* Histogram */}
          <section className="surface-card rounded-[1.75rem] p-5 sm:p-8 lg:p-10">
            <div className="mb-8 flex items-center justify-between border-b border-line pb-4">
              <div className="h-3 w-56 animate-pulse rounded-full bg-surface-subtle" />
              <div className="h-3 w-28 animate-pulse rounded-full bg-surface-subtle" />
            </div>

            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="animate-pulse space-y-5 lg:col-span-5">
                <div className="h-12 w-3/4 rounded-xl bg-surface-subtle" />
                <div className="h-3 w-full rounded-full bg-surface-subtle" />
                <div className="h-3 w-5/6 rounded-full bg-surface-subtle" />
                <div className="h-24 rounded-2xl border border-line bg-surface-subtle" />
                <div className="grid grid-cols-2 gap-3">
                  <div className="h-20 rounded-xl border border-line bg-surface-subtle" />
                  <div className="h-20 rounded-xl border border-line bg-surface-subtle" />
                </div>
              </div>

              <div className="animate-pulse lg:col-span-7">
                <div className="mb-5 flex justify-between border-b border-line pb-3">
                  <div className="h-3 w-36 rounded-full bg-surface-subtle" />
                  <div className="h-3 w-28 rounded-full bg-surface-subtle" />
                </div>
                <div className="flex h-64 items-end gap-2 sm:h-72 sm:gap-3">
                  {[18, 26, 38, 56, 72, 88, 100, 64, 42, 24].map((height, index) => (
                    <div key={index} className="flex h-full flex-1 items-end">
                      <div
                        className="w-full rounded-t-md bg-surface-subtle"
                        style={{ height: `${height}%` }}
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex justify-between border-t border-line pt-4">
                  <div className="h-3 w-24 rounded-full bg-surface-subtle" />
                  <div className="h-3 w-24 rounded-full bg-surface-subtle" />
                </div>
              </div>
            </div>
          </section>

          {/* Stat panels */}
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="surface-card animate-pulse rounded-[1.75rem] p-5 sm:p-8 lg:p-10"
            >
              <div className="mb-8 flex items-center justify-between border-b border-line pb-4">
                <div className="h-3 w-52 rounded-full bg-surface-subtle" />
                <div className="h-3 w-32 rounded-full bg-surface-subtle" />
              </div>
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-5">
                  <div className="h-10 w-3/4 rounded-xl bg-surface-subtle" />
                  <div className="h-3 w-full rounded-full bg-surface-subtle" />
                  <div className="h-3 w-4/5 rounded-full bg-surface-subtle" />
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                  <div className="h-36 rounded-2xl border border-line bg-surface-subtle" />
                  <div className="h-36 rounded-2xl border border-line bg-surface-subtle" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
