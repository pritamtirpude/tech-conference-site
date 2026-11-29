import { Link } from "@tanstack/react-router";

export default function NotFoundComponent() {
  return (
    <section className="py-16">
      <p className="font-jetbrains-mono text-preset-5 text-dev-green-200 uppercase">
        404
      </p>
      <h1 className="text-dev-green-200 text-chakra-mobile-preset-2 md:text-chakra-tablet-preset-2 lg:text-chakra-preset-2 mt-2 lowercase">
        // Page not found
      </h1>
      <p className="font-jetbrains-mono text-preset-5 text-dev-neutral-100 mt-6 max-w-2xl">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-8 flex items-center gap-2.5">
        <Link
          to="/"
          className="bg-dev-green-200 text-dev-neutral-900 font-jetbrains-mono text-preset-6 focus-visible:outline-dev-green-200 px-4 py-2 font-medium uppercase focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dashed"
        >
          Go home
        </Link>
        <Link
          to="/schedule"
          className="outline-dev-neutral-100 text-dev-neutral-100 hover:text-dev-green-200 hover:outline-dev-green-200 font-jetbrains-mono text-preset-6 px-4 py-2 font-medium uppercase outline transition-colors duration-200"
        >
          View schedule
        </Link>
      </div>
    </section>
  );
}
