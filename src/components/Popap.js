import "./Popap.css";
import { useEffect, useRef } from "react";

const Popap = ({ isOpen, onClose, car }) => {
  const dialogRef = useRef(null);

  // Закрытие попапа при нажатии ESC
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === "Escape" && isOpen) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && car) {
      dialog.showModal(); // ← вот это обязательно!
    } else {
      dialog.close(); // правильно закрываем
    }

    return () => {
      dialog.close();
    };
  }, [isOpen, car]);

  // Блокировка скролла body при открытом попапе
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("scroll-lock");
    } else {
      document.body.classList.remove("scroll-lock");
    }

    // Очистка при размонтировании
    return () => {
      document.body.classList.remove("scroll-lock");
    };
  }, [isOpen]);

  if (!isOpen || !car) return null;

  return (
    <dialog
      ref={dialogRef}
      id="myDialog"
      style={{ backgroundImage: `url(${car.image})`}}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="dialog-content">
        <h2 id="popup-title">{car.h2}</h2>
        <p id="popup-description">{car.p}</p>
        <ul id="popup-list" className="popap_list">
          {car.ul_popup?.map((element, index) => (
            <li key={index}>{element}</li>
          ))}
        </ul>
        <button className="closeDialogBtn" type="button">
          ×
        </button>
      </div>
    </dialog>
  );
};

export default Popap;
