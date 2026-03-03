export default function Pagination({
  currentPage,
  totalPages,
  nextPage,
  prevPage,
}) {
  return (
    <div className="flex justify-between mt-4 sm:mt-6 gap-2">
      <button
        onClick={prevPage}
        className="px-3 sm:px-4 py-2 sm:py-3 bg-gray-200 dark:bg-slate-700 rounded cursor-pointer hover:bg-gray-300 dark:hover:bg-slate-600 transition text-sm sm:text-base"
      >
        Previous
      </button>

      <span className="text-sm sm:text-base dark:text-gray-300 flex items-center">
        Page {currentPage} of {totalPages}
      </span>

      <button
        onClick={nextPage}
        className="px-3 sm:px-4 py-2 sm:py-3 bg-gray-200 dark:bg-slate-700 rounded cursor-pointer hover:bg-gray-300 dark:hover:bg-slate-600 transition text-sm sm:text-base"
      >
        Next
      </button>
    </div>
  );
}
