import React, { useState } from 'react';
import { FaFacebook, FaWhatsapp } from 'react-icons/fa';
import { MdStore } from 'react-icons/md';
import { FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const ContentSharing = () => {
  const [openMenuIndex, setOpenMenuIndex] = useState(null);

  const syncs = [
    {
      platform: 'Facebook Page',
      name: 'Honey Translation Services',
      iconType: 'emoji',
      icon: <FaFacebook/>,
      status: 'Activated',
       link: 'https://www.facebook.com/login/', 
    },
    {
      platform: 'Instagram',
      name: 'honey_translation_services_',
      iconType: 'emoji',
      icon: <FaInstagram/>,
      status: 'Activated',
       link: 'https://www.instagram.com/honey_translation_services_/', 
    },
    {
      platform: 'Google My Business',
      name: 'Certified Translation Services - Honey Translation Services in Chennai',
      iconType: 'emoji',
      icon: <MdStore/>,
      status: 'Activated',
       link: 'https://www.google.com/business/',
    },
    {
      platform: 'WhatsApp for Business',
      name: '7299005577',
      iconType: 'emoji',
      icon: <FaWhatsapp/>,
      status: 'Activated',
    },
    {
      platform: 'Twitter',
      name: '@honeytranslate',
      iconType: 'emoji',
      icon: <FaXTwitter/> , 
      status: 'Activated',
        link: 'https://twitter.com/honeytranslate',
    },
  ];

  const toggleMenu = (index) => {
    setOpenMenuIndex(openMenuIndex === index ? null : index);
  };

   const handlePlatformClick = (platform, link) => {
    console.log(`Clicked on: ${platform}`);
    if (link) {
      window.open(link, '_blank');
    }
  };

  return (
    <div className="max-w-6xl mx-auto mt-16 p-4">
      <button
        className="px-4 py-2 text-sm italic text-gray-400 bg-gray-100 rounded cursor-not-allowed mb-6"
        disabled
      >
        Content Sharing
      </button>

      <p className="text-gray-700 mb-3">
        Connect your business website to your active social media accounts in order to:
      </p>

      <ol className="list-decimal pl-5 text-sm text-gray-700 mb-6 space-y-2">
        <li>
          Connect your business website to social networks and discovery platforms such as Facebook, Twitter, Google My Business etc.
        </li>
        <li>
          By connecting to these services, you can automatically share your business updates, products/services with the potential customers already on these platforms.
        </li>
      </ol>

      <h3 className="text-lg font-semibold text-gray-700 mb-2">ACTIVE SYNCS</h3>
      <hr className="mb-6" />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {syncs.map((sync, index) => (
          <div
            key={index}
            className="relative border border-gray-200 shadow-sm rounded-lg p-4 bg-white flex flex-col items-center text-center"
          >
            {sync.iconType === 'emoji' ? (
              <div className="text-4xl mb-2">{sync.icon}</div>
            ) : (
              <img
                src={sync.icon}
                alt={sync.platform}
                className="w-10 h-10 mb-2 object-contain"
              />
            )}

            <div className="text-sm text-gray-500">{sync.platform}</div>

               <span
                onClick={() => handlePlatformClick(sync.platform, sync.link)}
                className="font-semibold text-md text-blue-600 hover:underline mt-1 cursor-pointer"
              >
                {sync.name}
              </span>

            <div className="font-semibold text-md text-gray-800 mt-1">{sync.name}</div>
            <div className="text-green-600 text-sm mt-2 font-medium">
              ● {sync.status.toUpperCase()}
            </div>

            
            <div className="absolute top-3 right-3">
              <button
                onClick={() => toggleMenu(index)}
                className="text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                ⋮
              </button>

             
              {openMenuIndex === index && (
                <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded shadow-md z-10">
                  <button className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Deactivate
                  </button>
                  <button className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Learn more
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentSharing;

