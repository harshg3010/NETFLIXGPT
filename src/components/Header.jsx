import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../utils/Firebase";
import React from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../utils/userSlice";
import { removeUser } from "../utils/userSlice";
import { LOGO } from "../utils/Constants";
import { toggleGptSearchView } from "../utils/GptSlice";
import { changeLanguage } from "../utils/ConfigSlice";

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((store) => store.user);
  const showGptSearch = useSelector((store) => store.gpt.showGptSearch);

  const handleSignOut = () => {
    signOut(auth)
      .then(() => {})
      .catch((error) => {
        navigate("/error");
      });
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName, photoURL } = user;
        dispatch(
          addUser({
            uid: uid,
            email: email,
            displayName: displayName,
            photoURL: photoURL,
          }),
        );
        navigate("/browse");
      } else {
        dispatch(removeUser());
        navigate("/");
      }
    });
    return () => unsubscribe();
  }, []);

  const handleGptSearchClick = () => {
    dispatch(toggleGptSearchView());
  };

  const handleLanguageChange = (e) => {
    dispatch(changeLanguage(e.target.value));
  };

  return (
    <div className="fixed top-0 left-0 w-full px-8 py-2 bg-gradient-to-b from-black z-30 flex justify-between">
      <img
        className="w-48 cursor-pointer"
        src={LOGO}
        alt="logo"
        onClick={() => navigate("/browse")}
      />
      {user && (
        <div className="flex">
          {showGptSearch && (
            <select
              className=" cursor-pointer text-white bg-gray-900 px-4 py-2 mr-4 rounded-lg h-10"
              onChange={handleLanguageChange}
            >
              <option value="en">English</option>
              <option value="hindi">Hindi</option>
              <option value="spanish">Spanish</option>
            </select>
          )}
          <button
            className=" cursor-pointer text-white bg-red-600 px-4 py-2 mr-4 rounded-lg hover:bg-red-700 h-10"
            onClick={handleGptSearchClick}
          >
            {showGptSearch ? "Home" : "GPT Search"}
          </button>

          <button
            className="cursor-pointer text-white bg-red-600 px-4 py-2 mr-4 rounded-lg hover:bg-red-700 h-10"
            onClick={handleSignOut}
          >
            Sign Out
          </button>
          <img
            src={user.photoURL}
            alt="user icon"
            className="w-10 h-10 cursor-pointer rounded-full object-cover "
          />
        </div>
      )}
    </div>
  );
};

export default Header;
