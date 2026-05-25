import axios from "axios";

export const SearchAPI = axios.create({
  baseURL: "https://swapi.info/api",
  timeout: 500000
});