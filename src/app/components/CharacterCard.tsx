import Link from "next/link";
import { Character } from "@/app/types";

const CharacterCard = ({ character }: { character: Character }) => {
  return (
    <div className="CharacterCard">
      <h2>{character.name}</h2>

      <p>Género: {character.gender}</p>
      <p>Nacimiento: {character.birth_year}</p>
      <p>Altura: {character.height} cm</p>
      <p>Peso: {character.mass} kg</p>

      <Link href={`/personaje/${character.id}`}>
        Ver detalle
      </Link>
    </div>
  );
};

export default CharacterCard;