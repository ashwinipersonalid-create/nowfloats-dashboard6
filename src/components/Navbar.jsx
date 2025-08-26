import React, { useRef, useState, useEffect } from "react";
import honeytranslogo from "../assets/honeytranslogo.png";
import { Link } from "react-router-dom";
import {
  FiBell,
  FiHeadphones,
  FiPlus,
  FiMenu,
  FiX,
} from "react-icons/fi";


const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [isPlusMenuOpen, setIsPlusMenuOpen] = useState(false);
  const plusMenuRef = useRef(null);
 

  const handleBellClick = () => {
    setShowNotifications(!showNotifications);
  };

  const handleTogglePopup = () => {
    setShowPopup(!showPopup);
  };

  const toggleDropdown = (menu) => {
    setDropdownOpen(dropdownOpen === menu ? null : menu);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        plusMenuRef.current &&
        !plusMenuRef.current.contains(event.target)
      ) {
        setIsPlusMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="shadow bg-white pl-20 ">
      
      <div className="flex items-center justify-between px-6 py-3 ">
        <div className="flex items-center gap-4 ">
          <img
            src={honeytranslogo}
            alt="company logo"
            className="h-12 w-auto"
          />
          <div>
            <h1 className="text-lg md:text-xl font-semibold text-[#FFB900]">
              Honey Universal Digital Private Limited
            </h1>
            <a
              href="https://www.honeytranslation.in"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-gray-600 underline flex items-center gap-1"
            >
              ↗ https://www.honeytranslation.in
            </a>
          </div>
        </div>

       
        <div className="hidden md:flex items-center gap-6 text-gray-500 text-xl ">
         
          <div className="relative">
            <button onClick={handleBellClick}>
              <FiBell
                className="text-gray-400 hover:text-gray-600"
                size={24}
              />
            </button>
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-64 bg-white border rounded-md shadow-lg z-50">
                <div className="p-4 text-gray-500 border-b">
                  0 Pending Notification
                </div>
                <button className="block w-full text-center text-sm text-pink-400 py-2 hover:bg-gray-100">
                  View All
                </button>
              </div>
            )}
          </div>

          <div className="relative">
            <FiHeadphones
              className="cursor-pointer hover:text-gray-700"
              size={24}
              onClick={handleTogglePopup}
            />
            {showPopup && (
              <div className="absolute right-0 mt-3 w-80 bg-white text-black rounded-lg shadow-xl p-5 z-50">
                <div className="flex justify-between items-start">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-white text-lg">
                      😊
                    </div>
                    <div className="ml-3">
                      <h2 className="text-lg font-semibold">
                        We’re happy to help.
                      </h2>
                      <p className="text-sm text-gray-600">
                        Get in touch using any of the medium from below.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleTogglePopup}
                    className="text-gray-400 hover:text-gray-600 ml-2"
                  >
                    ✕
                  </button>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-700">
                      📧
                      <a
                        href="mailto:ria@nowfloats.com"
                        className="ml-2 underline"
                      >
                        ria@nowfloats.com
                      </a>
                    </div>
                    <a
                      href="mailto:ria@nowfloats.com"
                      className="border border-yellow-400 text-yellow-500 px-3 py-1 rounded hover:bg-yellow-400 hover:text-white text-sm"
                    >
                      EMAIL
                    </a>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-700">
                      📞
                      <span className="ml-2">1860-123-1233</span>
                    </div>
                    <a
                      href="tel:18601231233"
                      className="border border-yellow-400 text-yellow-500 px-3 py-1 rounded hover:bg-yellow-400 hover:text-white text-sm"
                    >
                      CALL
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          
          <div className="relative" ref={plusMenuRef}>
            <button
              onClick={() => setIsPlusMenuOpen(!isPlusMenuOpen)}
              className="bg-[#f9a825] text-white rounded-full p-3 hover:bg-yellow-600"
            >
              <FiPlus />
              
            </button>

            {isPlusMenuOpen && (
              <div className="absolute right-0 mt-5 w-screen h-screen  bg-black bg-opacity-90 text-white rounded-xl p-4 shadow-xl flex flex-col space-y-3 z-50">
                
                <button className="flex items-center  h-xl w-xl gap-8 px-4 py-2 bg-gray-700 rounded-full hover:bg-yellow-600 transition"
               >
                  📝 <span>Post an Update</span>
                </button>
                
                <button className="flex items-center h-xl w-xl gap-3 px-4 py-2 bg-gray-700 rounded-full hover:bg-yellow-600 transition">
                  🏷️ <span>Add product to catalogue</span>
                </button>
                <button className="flex items-center h-xl w-xl gap-3 px-4 py-2 bg-gray-700 rounded-full hover:bg-yellow-600 transition">
                  🖼️ <span>Upload to image gallery</span>
                </button>
                <button className="flex items-center h-xl w-xl gap-3 px-4 py-2 bg-gray-700 rounded-full hover:bg-yellow-600 transition">
                  📄 <span>Create a custom page</span>
                </button>
                <button className="flex items-center h-xl w-xl gap-3 px-4 py-2 bg-gray-700 rounded-full hover:bg-yellow-600 transition">
                  💬 <span>Add a testimonial</span>
                </button>
              </div>
            )}
          </div>
        </div>

       
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      <div className="border-t px-3  shadow-md border-gray-100 bg-white  ">
        <nav
          className={`${
            menuOpen ? "block" : "hidden"
          } md:flex md:items-center md:justify-between py-2`}
        >
          <ul className="flex flex-col md:flex-row md:gap-10 text-sm text-gray-200  font-medium">
              <li>
            <Link to="/dashboard">
              <button className="block py-2 text-[#2A3181] ">DASHBOARD</button>
            </Link>
           
          </li>
              <li className="relative">
              <button
                onClick={() => toggleDropdown("customers")}
                className="flex items-center gap-1 py-2 text-[#2A3181] "
              >
                MANAGE CUSTOMERS ▾
              </button>
              {dropdownOpen === "customers" && (
                <ul className="absolute left-0 mt-1 w-48   bg-gray-100 text-[#2A3181] border rounded shadow-lg">
                  <li className="px-4 py-2  hover:bg-yellow-500 cursor-pointer">
                    Calls
                  </li>
                  <li className="px-4 py-2  hover:bg-yellow-500 cursor-pointer">
                    Enquiries
                  </li>
                  <li className="px-4 py-2  hover:bg-yellow-500 cursor-pointer">
                    Orders
                  </li>
                  <li className="px-4 py-2  hover:bg-yellow-500 cursor-pointer">
                    Appointments
                  </li>
                   <li className="px-4 py-2  hover:bg-yellow-500 cursor-pointer">
                   Newsletter Subscriptions
                  </li>
                  

                </ul>
              )}
            </li>

           
            <li className="relative">
              <button
                onClick={() => toggleDropdown("content")}
                className="flex items-center gap-1 py-2 text-[#2A3181] "
              >
                MANAGE CONTENT ▾
              </button>
              {dropdownOpen === "content" && (
                <ul className="absolute left-0 mt-1 w-48   bg-gray-100 text-[#192057] border rounded shadow-lg">
                  <li className="px-4 py-2 hover:bg-yellow-500 cursor-pointer">
                    Service Catalogue
                  </li>

                  <li className="px-4 py-2  hover:bg-yellow-500 cursor-pointer">
                     <Link to="/booking-setup">
              <button className="nav-btn dashboard-btn">BookingSetup</button>
            </Link>
                  </li>
                  <li className="px-4 py-2  hover:bg-yellow-500 cursor-pointer">
                     <Link to="/latest-updates">
              <button className="nav-btn dashboard-btn">Latest Updates</button>
            </Link>
                  </li>
                   <li className="px-4 py-2  hover:bg-yellow-500 cursor-pointer">
                    Image Gallery
                  </li>
                   <li className="px-4 py-2  hover:bg-yellow-500 cursor-pointer">
                    Business Profile
                  </li>
                   <li className="px-4 py-2  hover:bg-yellow-500 cursor-pointer">
                    Custom Pages
                  </li> 
                  <li className="px-4 py-2 hover:bg-yellow-500 cursor-pointer">
                     <Link to="/testimonials">
                       <button className="nav-btn dashboard-btn">Testimonials</button>
                      </Link>
                    
                  </li>
                   <li className="px-4 py-2 hover:bg-yellow-500 cursor-pointer">
                    Other Sections
                  </li>
                   <li className="px-4 py-2 hover:bg-yellow-500 cursor-pointer">
                     <Link to="/content-sharing-setting">
              <button className="nav-btn dashboard-btn">Content Sharing Setting</button>
            </Link>
                  </li>
                   <li className="px-4 py-2 hover:bg-yellow-500 cursor-pointer">
                   Re-Publish Website
                  </li>
                </ul>
              )}
            </li>

            
            <li className="relative">
              <button
                onClick={() => toggleDropdown("reports")}
                className="flex items-center gap-1 py-2 text-[#2A3181] "
              >
                MY REPORTS ▾
              </button>
              {dropdownOpen === "reports" && (
                <ul className="absolute left-0 mt-1 w-48  bg-gray-100 text-[#2A3181] border rounded shadow-lg">
                  <li className="px-4 py-2 hover:bg-yellow-500 cursor-pointer">
                    Social
                  </li>
                  
                </ul>
              )}
            </li>

            <li className="relative">
              <button
                onClick={() => toggleDropdown("addons")}
                className="flex items-center gap-1 py-2 text-[#2A3181] "
              >
                ADD-ONS MARKETPLACE ▾
              </button>
              {dropdownOpen === "addons" && (
                <ul className="absolute left-0 mt-1 w-48   bg-gray-100 text-[#2A3181] border rounded shadow-lg">
                  <li className="px-4 py-2 hover:bg-yellow-500 cursor-pointer">
                    Installed Addons
                  </li>
                  
                </ul>
              )}
            </li>

            
            <li className="relative">
              <button
                onClick={() => toggleDropdown("settings")}
                className="flex items-center gap-1 py-2 text-[#2A3181] "
              >
                SETTINGS ▾
              </button>
              {dropdownOpen === "settings" && (
                <ul className="absolute left-0 mt-1 w-48   bg-gray-100 text-[#2A3181] border rounded shadow-lg">
                  <li className="px-4 py-2 hover:bg-yellow-500 cursor-pointer">
                    <Link to="/my-account">
              <button className="nav-btn dashboard-btn">My Account</button>
            </Link>
                  </li>
                  <li className="px-4 py-2 hover:bg-yellow-500 cursor-pointer">
                    My Digital Channels
                  </li>
                  <li className="px-4 py-2 hover:bg-yellow-500 cursor-pointer">
                    Renewal History
                  </li>
                  <li className="px-4 py-2 hover:bg-yellow-500 cursor-pointer">
                    Domain
                  </li>
                  <li className="px-4 py-2 hover:bg-yellow-500 cursor-pointer">
                    Logout
                  </li>
                </ul>
              )}
            </li>
          
          </ul>

          <div className="flex items-center gap-2 text-sm mt-4 md:mt-0">
            <span className="text-[#2A3181]">38%</span>
            <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#f9a825] "
                style={{ width: "38%" }}
              ></div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
