import React from "react";
import GPTSearchBar from "./GPTSearchBar";
import GPTSearchSuggestions from "./GPTMovieSuggestions";
import { BG_IMG } from "../utils/Constants";

const GPTSearch = () => {
  return (
    <div>
      <img src={BG_IMG} alt="bg img " className="absolute -z-10" />
      <GPTSearchBar />
      <GPTSearchSuggestions />
    </div>
  );
};

export default GPTSearch;
