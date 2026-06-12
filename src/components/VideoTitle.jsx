import React from "react";

const VideoTitle = ({ title, overview }) => {
  const handlePlay = () => {
    if (!title) return;
    const youtubeUrl =
      "https://www.youtube.com/results?search_query=" +
      encodeURIComponent(title + " full movie");
    window.open(youtubeUrl, "_blank");
  };

  const handleMoreInfo = () => {
    if (!title) return;
    const tmdbUrl =
      "https://www.google.com/search?q=" + encodeURIComponent(title + " movie");
    window.open(tmdbUrl, "_blank");
  };

  return (
    <div className="absolute top-0 left-0 h-full px-12 pt-16 text-white w-1/2 flex flex-col  justify-center bg-gradient-to-r from-black/80 to-transparent z-10 ">
      <h1
        style={{
          fontSize: "3rem",
          fontWeight: "bold",
          color: "white",
          textShadow: "2px 2px 8px rgba(0,0,0,0.8)",
          marginBottom: "16px",
        }}
      >
        {title}
      </h1>
      <p className="text-lg w-2/4 text-white drop-shadow-md overflow-hidden">
        {overview}
      </p>
      <div className="flex gap-3 mt-4">
        <button
          className="bg-white text-black p-3 px-10 text-l font-bold cursor-pointer rounded-lg hover:bg-white/80"
          onClick={handlePlay}
        >
          ▶ Play
        </button>
        <button
          className="bg-gray-500/60 text-white p-3 px-10 text-l font-bold cursor-pointer rounded-lg hover:bg-gray-500/40"
          onClick={handleMoreInfo}
        >
          More Info
        </button>
      </div>
    </div>
  );
};

export default VideoTitle;
