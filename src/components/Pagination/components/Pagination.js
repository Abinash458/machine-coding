export const PaginationComponent = ({
  numberOfPages,
  setCurrentPage,
  currentPage,
}) => {
  const handlePrevPage = () => {
    setCurrentPage((prevState) => prevState - 1);
  };

  const handleNextPage = () => {
    setCurrentPage((prevState) => prevState + 1);
  };

  return (
    <div className="pagination-cointainer">
      <div>
        <button
          disabled={currentPage === 0}
          className="btns"
          onClick={handlePrevPage}
        >
          Prev
        </button>
        {[...Array(numberOfPages).keys()].map((n) => (
          <button
            key={n}
            onClick={() => setCurrentPage(n)}
            className={`btns ${currentPage === n && "active"}`}
          >
            {n + 1}
          </button>
        ))}
        <button
          disabled={currentPage === numberOfPages - 1}
          className="btns"
          onClick={handleNextPage}
        >
          Next
        </button>
      </div>
    </div>
  );
};
