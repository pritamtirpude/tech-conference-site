const BARS = [0, 150, 300, 450, 600];

export default function Loader() {
  return (
    <section
      role="status"
      aria-live="polite"
      className="flex min-h-[50dvh] flex-col items-center justify-center gap-8 py-16"
    >
      {/* Decorative: staggered bars, static for users who prefer reduced motion */}
      <div aria-hidden="true" className="flex h-12 items-end gap-2">
        {BARS.map((delay) => (
          <span
            key={delay}
            className="bg-dev-green-200 h-full w-2 origin-bottom motion-safe:animate-[loader-bar_1s_ease-in-out_infinite]"
            style={{ animationDelay: `${delay}ms` }}
          />
        ))}
      </div>

      <p className="font-jetbrains-mono text-preset-5 text-dev-green-200 uppercase">
        // Loading
        <span
          aria-hidden="true"
          className="ml-1 inline-block motion-safe:animate-pulse"
        >
          _
        </span>
      </p>
      <span className="sr-only">Loading content, please wait.</span>
    </section>
  );
}
