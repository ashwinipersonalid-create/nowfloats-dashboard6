import React, { useState, useEffect } from "react";

const LatestUpdates = () => {
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [updates, setUpdates] = useState([]);
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const updatesPerPage = 6;

  useEffect(() => {
    const storedUpdates = localStorage.getItem("latest_updates");
    if (storedUpdates) {
      setUpdates(JSON.parse(storedUpdates));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("latest_updates", JSON.stringify(updates));
  }, [updates]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && (file.type === "image/jpeg" || file.type === "image/png")) {
      if (file.size > 1024 * 1024) {
        alert("File size should be under 1MB.");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(file);
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      alert("Only JPEG and PNG files are allowed.");
    }
  };

  const handlePostUpdate = () => {
    if (!title.trim() || !content.trim()) {
      alert("Please fill out both the title and content.");
      return;
    }

    const updateData = {
      title,
      content,
      image: imagePreview,
      timestamp: new Date().toISOString(),
    };

    if (isEditing && editIndex !== null) {
      const updatedList = [...updates];
      updatedList[editIndex] = updateData;
      setUpdates(updatedList);
    } else {
      setUpdates([updateData, ...updates]);
    }

   
    setTitle('');
    setContent('');
    setImage(null);
    setImagePreview(null);
    setIsEditing(false);
    setEditIndex(null);
    setShowModal(false);
    setCurrentPage(1);
  };

  const handleRemoveUpdate = (indexToRemove) => {
    const updatedList = updates.filter((_, index) => index !== indexToRemove);
    setUpdates(updatedList);
  };

  const handleEditUpdate = (index) => {
    const update = updates[index];
    setTitle(update.title);
    setContent(update.content);
    setImagePreview(update.image);
    setIsEditing(true);
    setEditIndex(index);
    setShowModal(true);
  };

  const totalPages = Math.ceil(updates.length / updatesPerPage);
  const startIndex = (currentPage - 1) * updatesPerPage;
  const currentUpdates = updates.slice(startIndex, startIndex + updatesPerPage);

  return (
    <div className="max-w-xl mx-auto mt-16 p-4">
      <div className="flex justify-between items-center mb-4">
        <button
          className="px-4 py-2 text-sm italic text-gray-400 bg-gray-100 rounded cursor-not-allowed"
          disabled
        >
          All Updates ({updates.length})
        </button>

        <button
          onClick={() => {
            setShowModal(true);
            setIsEditing(false);
            setEditIndex(null);
            setTitle('');
            setContent('');
            setImage(null);
            setImagePreview(null);
          }}
          className="px-4 py-2 text-sm font-bold text-white bg-yellow-400 rounded hover:bg-yellow-500"
        >
          <span className="mr-1">+</span>ADD AN UPDATE
        </button>
      </div>

      {updates.length === 0 ? (
        <p className="text-gray-500 italic">No updates yet.</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {currentUpdates.map((update, index) => {
              const actualIndex = startIndex + index;
              return (
                <div
                  key={actualIndex}
                  className="border border-gray-200 rounded-lg shadow hover:shadow-md transition p-4 flex flex-col items-center bg-white"
                >
                  {update.image && (
                    <img
                      src={update.image}
                      alt={update.title}
                      className="w-full h-60 object-cover rounded mb-4"
                    />
                  )}
                  <h3 className="font-semibold text-center text-gray-800 text-lg mb-2">
                    {update.title}
                  </h3>
                  <p className="text-xs text-green-600 mb-2">
                    {new Date(update.timestamp).toLocaleString('en-US', {
                      weekday: 'short',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                  <button
                    onClick={() => handleEditUpdate(actualIndex)}
                    className="text-blue-500 hover:underline text-sm mb-1"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleRemoveUpdate(actualIndex)}
                    className="text-red-500 hover:underline text-sm"
                  >
                    Remove
                  </button>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-end mt-6 space-x-4 text-sm text-gray-600">
            <span>
              {startIndex + 1} - {Math.min(startIndex + updatesPerPage, updates.length)} of {updates.length}
            </span>

            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="text-gray-500 hover:text-black disabled:opacity-30"
            >
              ◀
            </button>
            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="text-gray-500 hover:text-black disabled:opacity-30"
            >
              ▶
            </button>
          </div>
        </>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-xl p-6 rounded shadow-lg relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-black text-xl"
              onClick={() => setShowModal(false)}
            >
              ×
            </button>

            <h2 className="text-xl font-bold mb-4">
              {isEditing ? 'Edit Update' : 'Add an Update'}
            </h2>

            <input
              type="text"
              placeholder="Enter title here"
              className="w-full border border-gray-300 px-4 py-2 mb-2 rounded"
              maxLength={100}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              placeholder="Update your website regularly and relevantly to grow the search traffic..."
              className="w-full border border-gray-300 px-4 py-2 h-32 rounded mb-2"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />

            <div className="border border-gray-300 rounded p-4 mb-4 text-center">
              {imagePreview ? (
                <div className="flex flex-col items-center">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-32 h-32 object-cover mb-2 rounded"
                  />
                  <button
                    onClick={() => {
                      setImage(null);
                      setImagePreview(null);
                    }}
                    className="text-red-500 text-sm"
                  >
                    Remove image
                  </button>
                </div>
              ) : (
                <>
                  <label className="text-gray-400 text-sm mb-2 block">
                    JPEG/PNG (max 1MB, min 600×600)
                  </label>
                  <input
                    type="file"
                    accept="image/png, image/jpeg"
                    onChange={handleImageUpload}
                    className="text-sm"
                  />
                </>
              )}
            </div>

            <div className="text-sm text-gray-600 mb-4">
              Also send this to:
              <div className="flex flex-wrap gap-3 mt-2">
                {[
                  'My Twitter page',
                  'My Fb page',
                  'My GMB page',
                  'My Instagram page',
                  'My website subscribers',
                ].map((label, i) => (
                  <label key={i} className="flex items-center gap-1">
                    <input type="checkbox" />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              onClick={handlePostUpdate}
              className="bg-yellow-400 hover:bg-yellow-500 text-white font-bold px-6 py-2 rounded float-right"
            >
              {isEditing ? 'UPDATE' : 'POST NOW'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LatestUpdates;
