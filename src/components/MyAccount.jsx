import { useState } from 'react';
import { FaInfoCircle } from 'react-icons/fa';

export default function MyAccount() {
  const [activeTab, setActiveTab] = useState('general');

  return (
    <div className="max-w-xl mx-auto mt-16 p-4">
      <button 
        className="px-4 py-2 text-sm italic text-gray-400 bg-gray-100 rounded cursor-not-allowed"
        disabled
      >
        MyAccount
      </button>

      <div className="flex border-b mb-6">
        <button
          className={`px-4 py-2  font-semibold ${
            activeTab === 'general'
              ? 'border-b-2 border-black text-black'
              : 'text-gray-500'
          }`}
          onClick={() => setActiveTab('general')}
        >
          General
        </button>
        <button
          className={`px-4 py-2 font-semibold ml-2 ${
            activeTab === 'password'
              ? 'border-b-2 border-black text-black'
              : 'text-gray-500'
          }`}
          onClick={() => setActiveTab('password')}
        >
          Password
        </button>
      </div>

      {activeTab === 'general' && (
        <form className="space-y-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Your Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border rounded px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Registered Email Address</label>
            <input
              type="email"
              placeholder="Email"
              className="w-full border rounded px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Registered Mobile Number</label>
            <input
              type="tel"
              value="9289005584"
              className="w-full border rounded px-3 py-2 text-sm text-gray-500"
              readOnly
            />
          </div>
        </form>
      )}

      {activeTab === 'password' && (
       <form className='space-y-4'>
        <div>
            <label className="block text-sm text-gray-600 mb-1">Current Password</label>
            <input
              type="text"
              placeholder="Current Password"
              className="w-full border rounded px-3 py-2 text-sm"
            /> 
        </div>
         <div>
            <label className="block text-sm text-gray-600 mb-1">New Password</label>
            <input
              type="text"
              placeholder="New Password"
              className="w-full border rounded px-3 py-2 text-sm"
            /> 
        </div>
         <div>
            <label className="block text-sm text-gray-600 mb-1">Confirm Password</label>
            <input
              type="text"
              placeholder="Re-enter new Password"
              className="w-full border rounded px-3 py-2 text-sm"
            /> 
        </div>
        <div >
            <div className="flex items-start text-red-600 text-sm space-x-2 mb-4">
        <FaInfoCircle className="mt-1 text-yellow-600" />
        <p>
         Your password should be consists of 8 to 15 characters. It comprises of atleast 1 character, 1 number and 1 special character.
        </p>
      </div>
       <button className="bg-yellow-400 hover:bg-yellow-500 text-white font-medium py-2 px-4 rounded">
        Change Password
      </button>

        </div>



       </form>
      )}
    </div>
  );
}
