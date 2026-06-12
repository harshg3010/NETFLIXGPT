import React from "react";
import { IMG_CDN_URL } from "../utils/Constants";

const MovieCard = ({ posterPath, title }) => {
  if (!posterPath) return null;

  const handleCLick = () => {
    if (!title) return null;
    const youtubeUrl =
      "https://www.youtube.com/results?search_query=" +
      encodeURIComponent(title + " full movie");
    window.open(youtubeUrl, "_blank");
  };

  return (
    <div className="w-36 flex-shrink-0 hover:scale-110 transition-transform duration-200 cursor-pointer p-2">
      <img
        src={IMG_CDN_URL + posterPath}
        alt="Movie Card"
        className="rounded-md w-full"
        onClick={handleCLick}
      />
    </div>
  );
};

export default MovieCard;
