"use client";

import { useRouter } from "next/navigation";
import { Character } from "@/app/types";

export const CharacterDetail = ({ character }: { character: Character }) => {
  const router = useRouter();

  return (
    <section className="CharacterDetail">
      <h2>{character.name}</h2>

      <div className="DetailCard">
        <p>Altura: {character.height} cm</p>
        <p>Peso: {character.mass} kg</p>
        <p>Color de pelo: {character.hair_color}</p>
        <p>Color de piel: {character.skin_color}</p>
        <p>Color de ojos: {character.eye_color}</p>
        <p>Año de nacimiento: {character.birth_year}</p>
        <p>Género: {character.gender}</p>
        <p>Planeta natal: {character.homeworld}</p>
        <p>Películas: {character.films.length}</p>
        <p>Vehículos: {character.vehicles.length}</p>
        <p>Naves: {character.starships.length}</p>
      </div>

      <button onClick={() => router.back()}>
        Volver
      </button>
    </section>
  );
};

