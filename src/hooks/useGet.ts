import { useEffect, useState } from "react";

export function useGet<T>(type: string) {
  const [data, setData] = useState<T[]>([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/${type}`)
      .then((res) => res.json())
      .then(setData);
  }, [type]);

  return data;
}
