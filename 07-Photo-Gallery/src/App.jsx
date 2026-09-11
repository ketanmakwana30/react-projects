import { useState, useEffect } from "react";
import axios from "axios";

export default function App() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPhotos() {
      try {
        const response = await axios.get("https://picsum.photos/v2/list?page=2&limit=10");
        setPhotos(response.data);
      } catch (err) {
        setError("Failed to fetch photos. Please try again later.", { err });
      } finally {
        setLoading(false);
      }
    }

    fetchPhotos();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <p className="text-xl font-medium text-gray-600">Loading gallery...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <p className="text-xl font-medium text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Photo Gallery</h1>
          <p className="text-gray-500 mt-1">Fetched from Lorem Picsum API</p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="bg-white rounded-lg shadow overflow-hidden border border-gray-200 flex flex-col justify-between"
            >
              <img
                src={`https://picsum.photos/id/${photo.id}/400/300`}
                alt={`Photo by ${photo.author}`}
                className="w-full h-48 object-cover"
                loading="lazy"
              />
              <div className="p-4 flex flex-col gap-2">
                {/* <p className="text-sm font-semibold text-gray-800 truncate">Photo #{photo.id}</p> */}
                <p className="text-xs text-gray-500">
                  By <span className="text-gray-700 font-medium">{photo.author}</span>
                </p>
                <a
                  href={photo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-center text-xs font-medium text-blue-600 hover:text-blue-800 underline"
                >
                  View Original Source
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
