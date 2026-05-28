import axios from "axios";
import { TMDB_HEADERS } from "./Api/tmdb";

const instance = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: TMDB_HEADERS,
});

export default instance;
