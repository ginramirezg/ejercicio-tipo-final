
import { Character } from "@/app/types";
import CharacterCard from "./CharacterCard";

const CharacterList = ({ characters }: { characters: Character[] }) => {
  return (
    <div className="CharacterList">
      {characters.map((character) => (
        <div key={character.id}>
        <CharacterCard character={character} />
        </div>
      ))}
    </div>
  );
};

export default CharacterList;