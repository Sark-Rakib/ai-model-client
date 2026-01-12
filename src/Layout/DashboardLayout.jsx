import React, { useContext } from "react";
import { FaHome } from "react-icons/fa";
import { Link, Outlet, useNavigate } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import { CiLogout } from "react-icons/ci";
import { MdOutlineModelTraining } from "react-icons/md";
import { FaShoppingCart } from "react-icons/fa";

const DashboardLayout = () => {
  const { user, handleLogOut } = useContext(AuthContext);
  const navigate = useNavigate();

  const logOutHandler = () => {
    handleLogOut()
      .then(() => {
        navigate("/");
      })
      .catch((err) => {
        console.error(err);
      });
  };
  return (
    <div>
      <title>AI Model | Dashboard</title>
      <div className="drawer lg:drawer-open">
        <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content">
          {/* Navbar */}
          <nav className="navbar text-white sticky top-0 z-10 w-full bg-purple-700">
            <label
              htmlFor="my-drawer-4"
              aria-label="open sidebar"
              className="btn btn-square btn-ghost"
            >
              {/* Sidebar toggle icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2"
                fill="none"
                stroke="currentColor"
                className="my-1.5 inline-block size-4"
              >
                <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"></path>
                <path d="M9 4v16"></path>
                <path d="M14 10l2 2l-2 2"></path>
              </svg>
            </label>
            <div className="px-4">AI Model Dashboard</div>
          </nav>
          {/* Page content here */}
          <Outlet></Outlet>
        </div>
        <div className="drawer-side is-drawer-close:overflow-visible">
          <label
            htmlFor="my-drawer-4"
            aria-label="close sidebar"
            className="drawer-overlay"
          ></label>
          <div className="flex min-h-full flex-col items-start bg-purple-700 is-drawer-close:w-20 is-drawer-open:w-64">
            {/* Sidebar content here */}
            <ul className="menu w-full grow">
              {/* List item */}
              <li>
                <Link
                  to="/"
                  className="btn btn-primary flex items-center mb-1 is-drawer-close:tooltip is-drawer-close:tooltip-right"
                  data-tip="Homepage"
                >
                  {/* Home icon */}

                  <FaHome />
                  <span className="is-drawer-close:hidden">Homepage</span>
                </Link>
              </li>

              {/* our dashboard links */}
              {/* my model */}
              <li>
                <Link
                  to="/myModel"
                  className="btn flex items-center mb-1 is-drawer-close:tooltip is-drawer-close:tooltip-right"
                  data-tip="My Models"
                >
                  {/* icon */}
                  <MdOutlineModelTraining className=" text-purple-600" />
                  <span className="is-drawer-close:hidden">My Model</span>
                </Link>
              </li>

              {/* my model purchase */}
              <li>
                <Link
                  to="/myModelPurchase"
                  className="btn flex items-center mb-1 is-drawer-close:tooltip is-drawer-close:tooltip-right"
                  data-tip="My Purchase"
                >
                  {/* icon */}
                  <FaShoppingCart className=" text-purple-600" />
                  <span className="is-drawer-close:hidden">My Purchase</span>
                </Link>
              </li>

              {/* user profile */}
              <div className="mt-64 md:mt-80">
                <li>
                  <Link
                    to="/userProfile"
                    className="btn bg-blue-400 flex items-center mb-2 gap-2
    is-drawer-close:tooltip is-drawer-close:tooltip-right"
                    data-tip="My Profile"
                  >
                    <img
                      src={user?.photoURL}
                      alt="User"
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className="is-drawer-close:hidden">My Profile</span>
                  </Link>
                </li>

                {/* log out button */}
                <li>
                  <button
                    onClick={logOutHandler}
                    className="btn bg-red-500 flex items-center is-drawer-close:tooltip is-drawer-close:tooltip-right"
                    data-tip="Log Out"
                  >
                    {/* logout icon */}
                    <CiLogout />
                    <span className="is-drawer-close:hidden">Logout</span>
                  </button>
                </li>
              </div>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
