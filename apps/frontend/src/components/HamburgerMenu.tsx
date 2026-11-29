import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useRef, useState } from "react";
import MobileDropdown from "./MobileDropdown";

function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };
  return (
    <MotionConfig
      transition={{
        duration: 0.2,
      }}
    >
      <button
        ref={buttonRef}
        onClick={handleToggle}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        className="outline-dev-neutral-100 flex cursor-pointer flex-col items-center justify-center gap-1.5 p-2.5 outline md:hidden"
      >
        <motion.span
          animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
          className="bg-dev-neutral-100 h-0.5 w-8"
        />
        <motion.span
          animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
          className="bg-dev-neutral-100 h-0.5 w-8"
        />
        <motion.span
          animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
          className="bg-dev-neutral-100 h-0.5 w-8"
        />
      </button>
      <AnimatePresence mode="popLayout">
        {isOpen && (
          <MobileDropdown
            onClose={() => setIsOpen(false)}
            toggleRef={buttonRef}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

export default HamburgerMenu;
