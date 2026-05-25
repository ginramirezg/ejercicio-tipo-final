"use client";

import { useEffect, useState } from "react";
import { AxiosError } from "axios";
import { Character } from "@/app/types";
import { getAllCharacters } from "@/app/lib/utils";
import { Search } from "./components/Search";
import CharacterList from "./components/CharacterList";

const Home = () => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [search, setSearch] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const loadCharacters = async () => {
      try {
        const data = await getAllCharacters();
        setCharacters(data);
      } catch (error) {
        const err = error as AxiosError;
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadCharacters();
  }, []);

  const filteredCharacters = characters.filter((character) =>
    character.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <p>Cargando personajes...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <section className="Home">
      <h2>Personajes de Star Wars</h2>

      <Search setSearch={setSearch} />

      <CharacterList characters={filteredCharacters} />
    </section>
  );
};

export default Home;