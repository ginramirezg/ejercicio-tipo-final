import { SearchAPI } from "./api";
import { Character } from "@/app/types";

const getIdFromUrl = (url: string) => {
  const parts = url.split("/").filter((part) => part !== "");
  return parts[parts.length - 1];
};

export const getAllCharacters = async (): Promise<Character[]> => {
  const response = await SearchAPI.get<Character[]>("/people");

  const characters = response.data.map((character) => {
    return {
      ...character,
      id: getIdFromUrl(character.url),
    };
  });

  return characters;
};

export const getCharacterById = async (id: string): Promise<Character> => {
  const response = await SearchAPI.get<Character>(`/people/${id}`);

  const character = {
    ...response.data,
    id: getIdFromUrl(response.data.url),
  };

  return character;
};