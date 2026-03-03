import { useState, useMemo } from "react";

export default function useSearch(data, key) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return data.filter((item) =>
      item[key]
        .toLowerCase()
        .includes(query.toLowerCase())
    );
  }, [query, data, key]);

  return { query, setQuery, filtered };
}