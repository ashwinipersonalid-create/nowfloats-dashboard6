import React from 'react';



const Footer = () => {
  return (
    <footer className="w-full  border-t border-gray-100 bg-[#192057]  py-3 px-4 fixed bottom-0 left-0">
      <div className="max-w-screen-xl mx-auto flex items-center space-x-4 text-xs text-gray-100">
        
       
       
        <div>
          © {new Date().getFullYear()} Honey Translation Services. All rights reserved.
        </div>
       
  <div className="flex pl-150 space-x-6">
    <a href="#" className="hover:underline">Contact us</a>
    <a href="#" className="hover:underline">Privacy Policy</a>
    <a href="#" className="hover:underline">Terms of Use</a>
    <a href="#" className="hover:underline">Caution Notice</a>
  </div>
</div>
     
    </footer>
  );
};

export default Footer;

