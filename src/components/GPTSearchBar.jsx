import React, { useRef } from "react";
import lang from "../utils/LanguageConstants";
import { useDispatch, useSelector } from "react-redux";
import { API_OPTIONS, GOOGLE_KEY } from "../utils/Constants";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { addGptResults } from "../utils/GptSlice";

const GPTSearchBar = () => {
  const dispatch = useDispatch();
  const langKey = useSelector((store) => store.config.lang);
  const searchText = useRef(null);

  //search movies in tmdb

  const searchMovieTMDB = async (movie) => {
    const data = await fetch(
      "https://api.themoviedb.org/3/search/movie?query=" +
        movie +
        " &include_adult=false&language=en-US&page=1",
      API_OPTIONS,
    );

    const json = await data.json();
    return json.results;
  };

  const handleGptSearchClick = async () => {
    // make an api call to google api and get movies results

    try {
      const gptQuery = `You are a movie recommendation engine.
Return ONLY a comma-separated list of exactly 7 movie names based on this query: "${searchText.current.value}"

Rules:
- Only movie names, nothing else
- No numbering, no explanation, no extra text
- Comma separated only
- No newlines

Example output format: Gadar, Sholay, Koi Mil Gaya, Golmaal, Don, Dil Chahta Hai, Zindagi Na Milegi Dobara`;

      const client = new GoogleGenerativeAI(GOOGLE_KEY);

      const model = client.getGenerativeModel({
        model: "gemini-2.5-flash",
        systemInstruction: "You are a movie recommendation assistant",
      });

      const gptResults = await model.generateContent(gptQuery);

      const gptMovies = gptResults.response
        .text()
        .split(",")
        .map((m) => m.trim());

      const promiseArray = gptMovies.map((movie) => searchMovieTMDB(movie));
      const tmdbResults = await Promise.all(promiseArray);

      dispatch(
        addGptResults({ movieNames: gptMovies, movieResults: tmdbResults }),
      );
    } catch (err) {
      if (err.message.includes("503")) {
        alert("Server busy, please try again in a few seconds!");
      } else if (err.message.includes("429")) {
        alert("Too many requests, please wait a moment!");
      } else {
        alert("Something went wrong, please try again!");
      }
    }
  };

  return (
    <div className="pt-[4%] flex justify-center">
      <form
        className="w-1/2 bg-black grid grid-cols-12"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          ref={searchText}
          type="text"
          placeholder={lang[langKey].gptSearchPlaceHolder}
          className="p-4 m-4 bg-white rounded-lg col-span-9"
        />
        <button
          className="cursor-pointer text-white bg-red-600 py-2 px-4 rounded-lg hover:bg-red-700  col-span-3 m-4"
          onClick={handleGptSearchClick}
        >
          {lang[langKey].search}
        </button>
      </form>
    </div>
  );
};

export default GPTSearchBar;
