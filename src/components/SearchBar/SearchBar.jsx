import { useState } from "react";
import toast from "react-hot-toast";
import { FiSearch } from "react-icons/fi"; // İkonu içe aktar
import s from "./SearchBar.module.css";

const SearchBar = ({ onSubmit }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() === "") {
      toast.error("Lütfen arama yapmak için bir metin girin!");
      return;
    }
    onSubmit(query);
    setQuery("");
  };

  return (
    <header className={s.header}>
      <form className={s.form} onSubmit={handleSubmit}>
        {/* Butonu input'un soluna alıyoruz */}
        <button type="submit" className={s.button}>
          <FiSearch size={20} />
        </button>
        <input
          className={s.input}
          type="text"
          autoComplete="off"
          autoFocus
          placeholder="Search images and photos"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </form>
    </header>
  );
};

export default SearchBar;