import React, { useState } from 'react';
import Footer from "../components/Footer";

const BookingsSetup = () => {
  const [bookingWindow, setBookingWindow] = useState('14');
  const [serviceDuration, setServiceDuration] = useState(30);
  const [appointmentsPerSlot, setAppointmentsPerSlot] = useState('2');
    

  const handleUpdate = () => {
   alert(`Settings Updated:\n- Booking Window: ${bookingWindow} Days\n- Service Duration: ${serviceDuration} Minutes\n- Appointments Per Slot: ${appointmentsPerSlot}`);
    alert('your data has been updated successfully!');
  
  };


  const handleReset = () => {
    setBookingWindow('14');
    setServiceDuration(30);
    setAppointmentsPerSlot('2');
  };
  

  return (
    <div className="p-6 max-w-2xl mx-auto ">
       <button 
        className="px-4 py-2 text-sm italic text-gray-400 bg-gray-100 rounded cursor-not-allowed"
        disabled
      >
        Bookings Setup
      </button>

  
         <button className="px-4 py-2 text-sm  text-gray-600 border m-10 border-gray-400 rounded hover:border-gray-600">
        REVERT TO DEFAULT
      </button>

     
      <button
         onClick={handleUpdate} className="px-4 py-2 text-sm font-bold pl-10 text-white bg-yellow-400 rounded hover:bg-yellow-500">
        UPDATE
      </button>
      
     

    
      <div className="mb-6 border rounded-md p-4">
        <label className="block font-semibold text-gray-500 mb-1">Appointment Booking Window</label>
        <p className="text-sm text-gray-400 mb-2">
         It limits the time for your cusotmers to book an appointment on available upcoming slots .
          E.g., if you select ‘7 days’, a customer visiting your website anyday will only be able to view (and book) available slots ‘from that day till 7th day only’ and not beyond that. 
          At any point of time, your website will show the below selected number of days as booking window.
        </p>
        <select
          value={bookingWindow}
          onChange={(e) => setBookingWindow(e.target.value)}
          className="w-full border p-2 rounded"
        >
          <option value="7">7 Days</option>
          <option value="14">14 Days</option>
          <option value="30">30 Days</option>
           <option value="90">90 Days</option>
            <option value="120">120 Days</option>
             <option value="240">240 Days</option>
              <option value="365">365 Days</option>

        </select>
      </div>

      
      <div className="mb-6 border rounded-md p-4  ">
        <label className="block font-semibold mb-1 text-gray-500">Average Duration Of A Service</label>
        <p className="text-sm text-gray-400 mb-2">
         You can set a limit of duration to your service which helps you to follow consistent time intervals and regulations accordingly.
          This is not a very strict option that blocks you to do a service, assume it as a an approximate time for a service you’re able to allot.
        </p>
        <input
          type="number"
          value={serviceDuration}
          onChange={(e) => setServiceDuration(e.target.value)}
          className="w-full border p-2 rounded"
          min="1"
          max="180"
        />
      </div>

      <div className="mb-6 border rounded-md p-4">
        <label className="block font-semibold mb-1 text-gray-500">Appointments Per Slot</label>
        <p className="text-sm text-gray-400 mb-2">
         This helps you to limit the number of appointments per a slot by estimating the number the service men/women who are in charge. 
         For example, let’s say there are 5 people available to serve in one particular slot, so you can set the appointments limit to 5 per slot.
        </p>
        <select
          value={appointmentsPerSlot}
          onChange={(e) => setAppointmentsPerSlot(e.target.value)}
          className="w-full border p-2 rounded"
        >
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
        </select>
      </div>

     <Footer/>
      
      
    </div>
  );
};

export default BookingsSetup;
