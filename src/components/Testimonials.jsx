import React, { useState } from 'react';

const Testimonials = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [title, setTitle] = useState('');
  const [name, setName] = useState('');
  const [review, setReview] = useState('');
  const [testimonials, setTestimonials] = useState([]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
      setImageFile(file);
    }
  };

  const handleCreate = () => {
    if (!title || !name || !review) {
      alert('Please fill in all fields');
      return;
    }

    const newTestimonial = {
      id: Date.now(),
      title,
      name,
      review,
      image: imagePreview,
    };

    setTestimonials([...testimonials, newTestimonial]);
    setIsModalOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setTitle('');
    setName('');
    setReview('');
    setImagePreview(null);
    setImageFile(null);
  };

  return (
    <div className="p-10">
     
      <div className="mb-4">
        <span className="italic bg-gray-100 px-2 py-1 rounded text-gray-600">Testimonials</span>
      </div>

      
      {testimonials.length === 0 ? (
        <div className="bg-gray-50 border border-dashed rounded-lg p-10 text-center text-gray-700">
          <div className="text-5xl text-gray-300 mb-4">“”</div>
          <h2 className="text-lg font-semibold mb-2">You haven’t posted a testimonial yet.</h2>
          <p className="text-sm text-gray-500 mb-6">
            You can showcase customer reviews with this feature to attract more potential customers.
          </p>
          <button
            className="bg-yellow-400 hover:bg-yellow-500 text-white font-semibold px-6 py-2 rounded flex items-center justify-center mx-auto"
            onClick={() => setIsModalOpen(true)}
          >
            <span className="mr-2 text-lg">+</span> ADD A TESTIMONIAL
          </button>
        </div>
      ) : (
        <div className="grid gap-4">
          {testimonials.map((t) => (
            <div key={t.id} className="border rounded p-4 flex items-start gap-4 bg-white shadow-sm">
              <img src={t.image} alt="Reviewer" className="w-16 h-16 object-cover rounded-full border" />
              <div>
                <h3 className="font-semibold">{t.name}</h3>
                <p className="text-sm text-gray-500 mb-1">{t.title}</p>
                <p className="text-gray-700">{t.review}</p>
              </div>
            </div>
          ))}
        </div>
      )}

     
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-[90%] max-w-md p-6 relative">
            <h2 className="text-xl italic font-semibold mb-4">Add A Testimonial</h2>

            <div className="flex gap-4 mb-4">
              
              <div className="w-24 h-24 border border-gray-300 flex items-center justify-center cursor-pointer relative group">
                <label htmlFor="imageUpload" className="cursor-pointer w-full h-full flex items-center justify-center">
                  {imagePreview ? (
                    <img src={imagePreview} alt="Uploaded" className="w-full h-full object-cover rounded" />
                  ) : (
                    <span className="text-xs text-gray-500 text-center">No Image<br />Click to Add</span>
                  )}
                </label>
                <input
                  id="imageUpload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </div>

              
              <div className="flex-1 space-y-2">
                <input
                  type="text"
                  placeholder="Enter Title"
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Enter Name"
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

            
            <div className="mb-4">
              <textarea
                placeholder="Type the detailed review provided by patient…."
                className="w-full h-24 px-3 py-2 border border-gray-300 rounded resize-none"
                value={review}
                onChange={(e) => setReview(e.target.value)}
              ></textarea>
            </div>

        
            <div className="flex justify-end gap-4">
              <button
                className="text-gray-500"
                onClick={() => {
                  setIsModalOpen(false);
                  resetForm();
                }}
              >
                CANCEL
              </button>
              <button
                onClick={handleCreate}
                className="bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded shadow-sm"
              >
                CREATE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Testimonials;

