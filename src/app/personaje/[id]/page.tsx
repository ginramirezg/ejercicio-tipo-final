"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { AxiosError } from "axios";
import { Character } from "@/app/types";
import { getCharacterById } from "@/app/lib/utils";
import { CharacterDetail } from "@/app/components/CharacterDetail";

const CharacterDetailPage = () => {
  const { id } = useParams<{ id: string }>();

  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const loadCharacter = async () => {
      try {
        const data = await getCharacterById(id);
        setCharacter(data);
      } catch (error) {
        const err = error as AxiosError;
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadCharacter();
  }, [id]);

  if (loading) {
    return <p>Cargando detalle...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  if (!character) {
    return <p>No se ha encontrado el personaje.</p>;
  }

  return <CharacterDetail character={character} />;
};

export default CharacterDetailPage;