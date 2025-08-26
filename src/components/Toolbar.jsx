import React, { useState } from "react";
import { FaCalendarAlt, FaFacebook, FaInstagram, FaLinkedinIn, FaYoutube,  } from "react-icons/fa";
import { MdStore } from "react-icons/md";
import { DateRange } from "react-date-range";
import { format, subDays, subMonths, subYears } from "date-fns";
import { FaCommentAlt, FaMousePointer, FaEye, FaThumbsUp, FaUserCog, FaUser } from "react-icons/fa";

import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { FaXTwitter } from "react-icons/fa6";

const Toolbar = () => {
  const [dateRange, setDateRange] = useState([
    {
      startDate: new Date(2025, 4, 1), 
      endDate: new Date(2025, 6, 31),  
      key: "selection",
    },
  ]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  

  const applyPreset = (start, end) => {
    setDateRange([{ startDate: start, endDate: end, key: "selection" }]);
    setShowDropdown(false);
    setShowCalendar(false);
  };

  const presets = [
    {
      label: "Last Week",
      range: () => applyPreset(subDays(new Date(), 7), new Date()),
    },
    {
      label: "Last Month",
      range: () => applyPreset(subMonths(new Date(), 1), new Date()),
    },
    {
      label: "Last 3 Months",
      range: () => applyPreset(subMonths(new Date(), 3), new Date()),
    },
    {
      label: "Last Year",
      range: () => applyPreset(subYears(new Date(), 1), new Date()),
    },
  ];

  const handleCalendarChange = (item) => {
    setDateRange([item.selection]);
  };
   const handleFacebookClick = () => {
  
    
         window.open("https://www.facebook.com/YourPageHandle", "_blank");
   

   
  };
  const handleTwitterClick = () => {
  window.open("https://twitter.com/YourProfile", "_blank");
};

const handleGMBClick = () => {
  window.open("https://www.google.com/business/", "_blank");
};
const handleInstagramClick = () => {
  window.open("https://www.instagram.com/YourUsername", "_blank");
};

const handleLinkedInClick = () => {
  window.open("https://www.linkedin.com/in/YourUsername", "_blank");
};

const handleYouTubeClick = () => {
  window.open("https://www.youtube.com/", "_blank");
};






  return (
    <div className="w-full border-t border-gray-300 px-4 py-30 pt-5 bg-white">
    
      <div className="inline-flex items-center bg-gray-100 text-gray-800 text-base font-medium px-4 py-2 rounded-md shadow-sm">
        <span>Social analytics</span>
        <span className="ml-2 text-yellow-500 text-lg">?</span>
      </div>

     
      <div className="m-5 flex px-2 gap-4 border-t border-gray-300 pt-4">
        <button className="border px-4 py-2 rounded-md flex items-center gap-2 text-gray-100 bg-[#2A3181] hover:bg-blue-500 cursor-pointer"
          onClick={handleFacebookClick}>
          <FaFacebook className="text-blue-800 bg-gray-100" />
          Facebook Page
        </button>

        <button className="border px-4 py-2 rounded-md flex items-center gap-2 text-gray-100 bg-[#2A3181] hover:bg-blue-500 cursor-pointer"
        onClick={handleTwitterClick}>
          <FaXTwitter className="text-gray-900 bg-gray-100" />

           Profile
        </button>

        <button className="border px-4 py-2 rounded-md flex items-center gap-2 text-gray-100 bg-[#2A3181] hover:bg-blue-500 cursor-pointer"
        onClick={ handleGMBClick}>
          <MdStore className="text-red-600 bg-gray-100" />
          Google My Business
        </button>

         <button className="border px-4 py-2 rounded-md flex items-center gap-2 text-gray-100 bg-[#2A3181] hover:bg-blue-500 cursor-pointer"
        onClick={ handleInstagramClick}>
          <FaInstagram className="text-pink-600 bg-gray-100" />
          Instagram Profile
        </button>
         <button className="border px-4 py-2 rounded-md flex items-center gap-2 text-gray-100 bg-[#2A3181] hover:bg-blue-500 cursor-pointer"
        onClick={ handleLinkedInClick}>
          <FaLinkedinIn className="text-blue-800 bg-gray-100" />
          LinkedIn Profile
        </button>
         <button className="border px-4 py-2 rounded-md flex items-center gap-2 text-gray-100 bg-[#2A3181] hover:bg-blue-500 cursor-pointer"
        onClick={ handleYouTubeClick}>
          <FaYoutube className="text-red-800 bg-gray-100" />
          Youtube
        </button>
      </div>

      
      <div className="flex items-center justify-between mt-6 relative">
        <div>
          <span className="font-semibold text-gray-700">Synced profile: </span>
          <span className="text-gray-500">Honey Translation Services</span>
        </div>

        
        <div className="relative">
          <button
            onClick={() => {
              setShowDropdown(!showDropdown);
              setShowCalendar(false);
            }}
            className="flex items-center gap-2 text-sm border px-4 py-2 rounded-md text-gray-900"
          >
            <FaCalendarAlt />
            {`${format(dateRange[0].startDate, "MMM d, yyyy")} - ${format(
              dateRange[0].endDate,
              "MMM d, yyyy"
            )}`}
            <span className="ml-1">&#9662;</span>
          </button>

        
          {showDropdown && (
            <div className="absolute z-50 right-0 mt-2 bg-white rounded-md shadow-lg py-1 w-44">
              {presets.map((preset) => (
                <button
                  key={preset.label}
                  onClick={preset.range}
                  className="block w-full text-left text-sm px-4 py-2 hover:bg-gray-400 text-gray-800"
                >
                  {preset.label}
                </button>
              ))}

              <div className="border-t border-gray-200 my-1" />

              
            </div>
          )}

      
          {showCalendar && (
            <div className="absolute z-50 right-0 mt-2 bg-white p-4 shadow-md rounded-md">
              <DateRange
                editableDateInputs
                onChange={handleCalendarChange}
                moveRangeOnFirstSelection={false}
                ranges={dateRange}
                maxDate={new Date()}
              />
              <div className="flex justify-end mt-2">
                <button
                  onClick={() => setShowCalendar(false)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700"
                >
                  Apply
                </button>
              </div>
            </div>
          )}
        </div>
        

        
      </div>
       <div className="flex m-20 items-center pl-100 gap-4 opacity-50 text-gray-400 ">
           <FaCommentAlt size={54} />
        <FaMousePointer size={54} />
        <FaEye size={54} />
        <FaThumbsUp size={54} />
        <FaUserCog size={54} />
        <FaUser size={54} />
        
        </div>
         <p className="text-center text-gray-600 text-l mb-1">
        No significant engagement found on your facebook page during selected period. Try changing the date range.
      </p>
     
    </div>
  );
};

export default Toolbar;
