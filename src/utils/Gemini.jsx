import { GoogleGenerativeAI } from "@google/generative-ai";
import { GOOGLE_KEY } from "./Constants";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GOOGLE_KEY);

export default genAI;
