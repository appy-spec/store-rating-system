import {
  FaBell,
  FaUserCircle,
  FaBars,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { useAuth } from "../../contexts/AuthContext";

const Navbar = ({ onMenuClick }) => {
  const navigate = useNavigate();

  const { user, logoutUser } = useAuth();

  const handleLogout = async () => {
    try {
      await logoutUser();

      toast.success("Logged out successfully.");

      navigate("/login", {
        replace: true,
      });
    } catch (error) {
      toast.error("Logout failed.");
    }
  };

  return (
    <header
      className="
        bg-white
        shadow-sm
        px-3
        sm:px-5
        md:px-6
        lg:px-8
        py-3
        sm:py-4
        md:py-5
        flex
        items-center
        justify-between
        gap-2
        min-w-0
      "
    >
      <div className="flex items-center gap-3 min-w-0">

        {/* Mobile Sidebar Toggle */}
        <button
          onClick={onMenuClick}
          className="
            min-[1016px]:hidden
            text-gray-600
            hover:text-indigo-600
            text-xl
            shrink-0
          "
          aria-label="Open sidebar"
        >
          <FaBars />
        </button>

        <h1 className="
          text-base
          sm:text-lg
          md:text-xl
          lg:text-2xl
          font-bold
          text-indigo-600
          truncate
        ">
          Store Rating System
        </h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 md:gap-5 lg:gap-6 shrink-0">

        <button
          className="
            text-gray-600
            hover:text-indigo-600
            text-lg
            sm:text-xl
          "
          aria-label="Notifications"
        >
          <FaBell />
        </button>

        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <FaUserCircle className="
            text-2xl
            sm:text-3xl
            md:text-4xl
            text-indigo-600
            shrink-0
          " />

          <div className="hidden sm:block min-w-0">
            <p className="font-semibold text-sm md:text-base truncate max-w-28 md:max-w-40">
              {user?.name}
            </p>

            <p className="text-xs md:text-sm text-gray-500 capitalize">
              {user?.role}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="
            rounded-lg
            bg-red-500
            px-2
            sm:px-3
            md:px-4
            py-2
            text-xs
            sm:text-sm
            md:text-base
            text-white
            hover:bg-red-600
            transition
            whitespace-nowrap
          "
        >
          Logout
        </button>

      </div>
    </header>
  );
};

export default Navbar;
