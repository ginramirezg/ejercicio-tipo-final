
export const Search = ({setSearch,}: {setSearch: React.Dispatch<React.SetStateAction<string>>;}) => {
  return (
    <div className="Search">
      <input
        type="text"
        placeholder="Buscar personaje..."
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
};
