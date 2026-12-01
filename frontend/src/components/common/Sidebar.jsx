import { NavLink } from "react-router-dom";
import { FaTimes } from "react-icons/fa";

const Sidebar = ({ links, mobileOpen, onClose }) => {
  return (
    <>
      {mobileOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40 z-40 min-[1016px]:hidden"
        />
      )}

      <aside
        className={`
          fixed min-[1016px]:sticky
          top-0
          left-0
          z-50
          w-64 sm:w-72
          shrink-0
          bg-white
          border-r
          border-gray-200
          min-h-screen
          p-4 sm:p-6
          transition-transform
          duration-300
          ease-in-out
          min-[1016px]:translate-x-0
          min-[1016px]:h-screen
          min-[1016px]:overflow-y-auto
          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full min-[1016px]:translate-x-0"
          }
        `}
      >
        <div className="flex items-center justify-between mb-7 sm:mb-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-indigo-600">
            Store Rating
          </h1>

          <button
            onClick={onClose}
            className="min-[1016px]:hidden text-gray-600 hover:text-indigo-600 text-lg sm:text-xl"
            aria-label="Close sidebar"
          >
            <FaTimes />
          </button>
        </div>

        <nav className="flex flex-col gap-1.5 sm:gap-2">
          {links.map((link) => (
            <NavLink
              end
              key={link.path}
              to={link.path}
              onClick={onClose}
              className={({ isActive }) =>
                `
                  px-4 sm:px-5
                  py-2.5 sm:py-3
                  text-sm sm:text-base
                  rounded-xl
                  transition-all
                  font-medium
                  ${
                    isActive
                      ? "bg-indigo-600 text-white"
                      : "text-gray-700 hover:bg-indigo-50"
                  }
                `
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
