import "./Pagination.css";

const Pagination = ({ active }) => {
    // active — это номер текущей страницы (1, 2, 3 или 4)

    return (
        <div className="flex">
            {[1, 2, 3, 4].map((page) => {
                const isActive = active === page;

                return (
                    <div
                        key={page}
                        className={`item ${isActive ? "active" : ""}`}
                    >
                        {isActive ? (
                            // Активная страница — НЕ кликабельна
                            <span>{page}</span>
                        ) : (
                            // Остальные страницы — кликабельны
                            <a href={getPageLink(page)}>{page}</a>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

// Вспомогательная функция для ссылок (легко поменять пути)
const getPageLink = (page) => {
    switch (page) {
        case 1:
            return "../page1.js";     // или просто "index.html", если нужно
        case 2:
            return "../page2/index2.html";
        case 3:
            return "../page3/index3.html";
        case 4:
            return "../page4/index4.html";
        default:
            return "#";
    }
};

export default Pagination;