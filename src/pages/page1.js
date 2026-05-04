import React, { useState, useEffect } from "react";
import "./Page1.css";
import Popap from "../components/Popap";
import Pagination from "../components/Pagination";

function Page1() {
  const [carsData, setCarsData] = useState({});
  const [selectedCar, setSelectedCar] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Загрузка данных
  useEffect(() => {
    setIsLoading(true);
    setError(null);

    fetch("/database/index.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then((jsonData) => {
        const allCars = jsonData.all_cars || jsonData;
        setCarsData(allCars);
        console.log(
          "✅ Данные о машинах загружены:",
          Object.keys(allCars).length,
          "машин",
        );
      })
      .catch((err) => {
        console.error("❌ Ошибка загрузки данных:", err);
        setError(
          "Не удалось загрузить данные автомобилей. Проверьте файл index.json",
        );
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  // Открытие попапа
  const openPopup = (carId) => {
    const car = carsData[carId];

    if (!car) {
      console.error(`Данные для машины ${carId} не найдены`);
      return;
    }

    const card = document.querySelector(`[data-car-id="${carId}"]`);
    const imgElement = card?.querySelector(".mazda_rx7");
    const imageUrl =
      imgElement?.getAttribute("data-image-src") ||
      imgElement?.src ||
      car.image ||
      "";

    setSelectedCar({
      ...car,
      imageUrl,
    });
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
    setTimeout(() => setSelectedCar(null), 300);
  };

  // Только первые 4 машины
  const displayedCars = Object.entries(carsData).slice(0, 4);

  return (
    <div className="App">
      <h1 className="h1">Добро пожаловать в Бастион</h1>
      <h2 className="h2">Часть первая: Grand Turismo 7</h2>

      <div className="all_cars">
        {isLoading ? (
          <p>Загрузка данных о автомобилях...</p>
        ) : error ? (
          <p style={{ color: "red" }}>{error}</p>
        ) : displayedCars.length > 0 ? (
          displayedCars.map(([carId, car]) => (
            <div key={carId} className="block_mazda_rx7" data-car-id={carId}>
              <img
                className="mazda_rx7"
                src={
                  car.image ||
                  "https://via.placeholder.com/400x250?text=No+Image"
                }
                alt={car.h2 || "Автомобиль"}
                data-image-src={car.image || ""}
                onClick={() => openPopup(carId)}
                style={{ cursor: "pointer" }}
              />

              <div className="block_text">
                <p className="price">Цена : {car.cost || "—"} кр</p>
                <div className="text">
                  <ol className="list_param">
                    {car.ul && Array.isArray(car.ul)
                      ? car.ul.map((item, index) => <li key={index}>{item}</li>)
                      : null}
                  </ol>
                </div>
                {car.flag && (
                  <img src={car.flag} alt="flag" className="block_text_flag" />
                )}
              </div>
            </div>
          ))
        ) : (
          <p>Машины не найдены</p>
        )}
      </div>

      {/* Попап */}
      <Popap isOpen={isPopupOpen} onClose={closePopup} car={selectedCar} />

      <Pagination active={1} />
    </div>
  );
}

export default Page1;
