import type { ErrorComponentProps } from "@tanstack/react-router";
import { Link, useRouter } from "@tanstack/react-router";

export default function ErrorComponent({ error }: ErrorComponentProps) {
  const router = useRouter();

  const handleRetry = () => {
    void router.invalidate();
  };

  return (
    <section role="alert" className="py-16">
      <h1 className="text-dev-red-300 text-chakra-mobile-preset-2 md:text-chakra-tablet-preset-2 lg:text-chakra-preset-2 lowercase">
        // Something went wrong
      </h1>
      <p className="font-jetbrains-mono text-preset-5 text-dev-neutral-100 mt-6 max-w-2xl">
        We couldn&apos;t load this page. Please try again, or head back home.
      </p>
      {import.meta.env.DEV && (
        <pre className="font-jetbrains-mono text-preset-7 text-dev-neutral-200 outline-dev-neutral-600 mt-6 max-w-2xl overflow-x-auto p-4 outline">
          {error instanceof Error ? error.message : String(error)}
        </pre>
      )}
      <div className="mt-8 flex items-center gap-2.5">
        <button
          type="button"
          onClick={handleRetry}
          className="bg-dev-green-200 text-dev-neutral-900 font-jetbrains-mono text-preset-6 focus-visible:outline-dev-green-200 cursor-pointer px-4 py-2 font-medium uppercase focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dashed"
        >
          Try again
        </button>
        <Link
          to="/"
          className="outline-dev-neutral-100 text-dev-neutral-100 hover:text-dev-green-200 hover:outline-dev-green-200 font-jetbrains-mono text-preset-6 px-4 py-2 font-medium uppercase outline transition-colors duration-200"
        >
          Go home
        </Link>
      </div>
    </section>
  );
}
