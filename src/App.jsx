import { useState, useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { fetchImages } from "./services/api.js";

import SearchBar from "./components/SearchBar/SearchBar.jsx";
import ImageGallery from "./components/ImageGallery/ImageGallery.jsx";
import Loader from "./components/Loader/Loader.jsx";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage.jsx";
import LoadMoreBtn from "./components/LoadMoreBtn/LoadMoreBtn.jsx";
import ImageModal from "./components/ImageModal/ImageModal.jsx";

import s from "./App.module.css";

function App() {
  const [images, setImages] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [totalPages, setTotalPages] = useState(0);
  
  // Modal State
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (!query) return;

    const getData = async () => {
      try {
        setLoading(true);
        setError(false);
        const data = await fetchImages(query, page);
        
        // Yeni resimleri öncekilerle birleştir
        setImages((prev) => [...prev, ...data.results]);
        setTotalPages(data.total_pages);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, [query, page]);

  // Yeni Arama
  const handleSearch = (newQuery) => {
    if (newQuery === query) return; // Aynı aramayı tekrar yapma
    setQuery(newQuery);
    setPage(1);
    setImages([]);
  };

  // Daha Fazla Yükle
  const handleLoadMore = () => {
    setPage((prev) => prev + 1);
  };

  // Modal Açma
  const openModal = (image) => {
    setSelectedImage(image);
    setModalIsOpen(true);
  };

  // Modal Kapama
  const closeModal = () => {
    setModalIsOpen(false);
    setSelectedImage(null);
  };

  return (
    <div className={s.app}>
      <Toaster position="top-right" />
      
      <SearchBar onSubmit={handleSearch} />

      {error && <ErrorMessage message="Bir hata oluştu, lütfen sayfayı yenileyin!" />}

      {images.length > 0 && <ImageGallery images={images} onImageClick={openModal} />}

      {loading && <Loader />}

      {images.length > 0 && !loading && page < totalPages && (
        <LoadMoreBtn onClick={handleLoadMore} />
      )}

      <ImageModal 
        isOpen={modalIsOpen} 
        onClose={closeModal} 
        image={selectedImage} 
      />
    </div>
  );
}

export default App;