import Modal from "react-modal";
import s from "./ImageModal.module.css";

// Erişilebilirlik için
Modal.setAppElement("#root");

const customStyles = {
  overlay: {
    backgroundColor: "rgba(0, 0, 0, 0.75)",
    zIndex: 9999, // SearchBar'ın altında kalmaması için yüksek z-index
  },
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-50%",
    transform: "translate(-50%, -50%)",
    border: "none",
    background: "transparent",
    padding: 0,
    maxWidth: "90vw",
    maxHeight: "90vh",
    overflow: "hidden"
  },
};

const ImageModal = ({ isOpen, onClose, image }) => {
  if (!image) return null;

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      style={customStyles}
      contentLabel="Image Modal"
    >
      <div className={s.modalContent}>
        <img
          src={image.urls.regular}
          alt={image.alt_description}
          className={s.image}
        />
        <div className={s.info}>
            <p><strong>Yazar:</strong> {image.user.name}</p>
            <p><strong>Beğeni:</strong> {image.likes}</p>
            {image.description && <p><strong>Açıklama:</strong> {image.description}</p>}
        </div>
      </div>
    </Modal>
  );
};

export default ImageModal;