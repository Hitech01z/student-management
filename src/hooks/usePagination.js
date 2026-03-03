import { useState } from "react";

export default function usePagination(data, perPage = 5) {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(data.length / perPage);

  const paginatedData = data.slice(
    (page - 1) * perPage,
    page * perPage
  );

  return {
    page,
    setPage,
    totalPages,
    paginatedData,
  };
}