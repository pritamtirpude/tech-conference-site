import { Link } from "@tanstack/react-router";
import HamburgerMenu from "./HamburgerMenu";

export default function Header() {
  return (
    <header className="border-dev-neutral-500 mx-auto w-full max-w-[1676px] border-b">
      <nav className="font-jetbrains-mono flex items-center justify-between py-6">
        <Link to="/">
          <img src="/icons/logo.svg" alt="Tech Conference Logo" />
        </Link>
        <ul className="hidden space-x-6 md:flex">
          <li>
            <Link
              className="hover:outline-dev-neutral-100 text-dev-neutral-100 text-preset-6 focus:outline-dev-green-200 focus:shadow-dev-1 px-6 py-2.5 uppercase outline transition-all duration-100 focus:outline-dashed"
              to="/"
              activeProps={{
                className:
                  "shadow-dev-1 hover:shadow-dev-2 outline-dev-green-200",
              }}
              inactiveProps={{
                className: "hover:shadow-dev-2 outline-dev-neutral-100",
              }}
              activeOptions={{
                exact: true,
              }}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              className="hover:outline-dev-neutral-100 text-dev-neutral-100 text-preset-6 focus:outline-dev-green-200 focus:shadow-dev-1 px-6 py-2.5 uppercase outline transition-all duration-100 focus:outline-dashed"
              to="/schedule"
              activeProps={{
                className:
                  "shadow-dev-1 hover:shadow-dev-2 outline-dev-green-200",
              }}
              inactiveProps={{
                className: "hover:shadow-dev-2 outline-dev-neutral-100",
              }}
              activeOptions={{
                exact: true,
              }}
            >
              Schedule
            </Link>
          </li>
          <li>
            <Link
              className="hover:outline-dev-neutral-100 text-dev-neutral-100 text-preset-6 focus:outline-dev-green-200 focus:shadow-dev-1 px-6 py-2.5 uppercase outline transition-all duration-100 focus:outline-dashed"
              to="/speakers"
              activeProps={{
                className:
                  "shadow-dev-1 hover:shadow-dev-2 outline-dev-green-200",
              }}
              inactiveProps={{
                className: "hover:shadow-dev-2 outline-dev-neutral-100",
              }}
              activeOptions={{
                exact: true,
              }}
            >
              Speakers
            </Link>
          </li>
        </ul>
        <HamburgerMenu />
      </nav>
    </header>
  );
}
