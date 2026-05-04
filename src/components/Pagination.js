import { Link } from 'react-router-dom';
import './Pagination.css'

const Pagination = ({ active }) => {
  return (
    <div className="flex">
      {[1, 2, 3, 4].map((page) => {
        const isActive = active === page;

        return (
          <div key={page} className={`item ${isActive ? "active" : ""}`}>
            {isActive ? (
              <span>{page}</span>
            ) : (
              <Link to={getPageLink(page)}>{page}</Link>
            )}
          </div>
        );
      })}
    </div>
  );
};

const getPageLink = (page) => {
  switch (page) {
    case 1: return "/";
    case 2: return "/page2";
    case 3: return "/page3";
    case 4: return "/page4";
    default: return "/";
  }
};


export default Pagination