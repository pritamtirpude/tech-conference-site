import useClickOutside from "#/hooks/useClickOutside";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import type { RefObject } from "react";

type MobileDropdownProps = {
  onClose: () => void;
  toggleRef: RefObject<HTMLButtonElement | null>;
};

function MobileDropdown({ onClose, toggleRef }: MobileDropdownProps) {
  const dropdownRef = useClickOutside<HTMLUListElement>(onClose, toggleRef);
  return (
    <motion.ul
      initial={{
        opacity: 0,
        scale: 0.85,
      }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ duration: 0.2 }}
      style={{
        willChange: "transform, opacity",
      }}
      ref={dropdownRef}
      className="bg-dev-neutral-800 fixed top-22 left-0 flex w-full flex-col gap-4 px-4 py-6"
    >
      <li>
        <Link
          className="outline-dev-neutral-100 font-jetbrains-mono text-preset-6 text-dev-neutral-100 flex items-center justify-center py-2.5 font-medium uppercase outline"
          to="/"
          onClick={onClose}
        >
          Home
        </Link>
      </li>
      <li>
        <Link
          className="outline-dev-neutral-100 font-jetbrains-mono text-preset-6 text-dev-neutral-100 flex items-center justify-center py-2.5 font-medium uppercase outline"
          to="/schedule"
          onClick={onClose}
        >
          Schedule
        </Link>
      </li>
      <li>
        <Link
          className="outline-dev-neutral-100 font-jetbrains-mono text-preset-6 text-dev-neutral-100 flex items-center justify-center py-2.5 font-medium uppercase outline"
          to="/speakers"
          onClick={onClose}
        >
          Speakers
        </Link>
      </li>
    </motion.ul>
  );
}

export default MobileDropdown;
