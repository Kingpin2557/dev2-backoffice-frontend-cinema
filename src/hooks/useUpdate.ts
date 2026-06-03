export function useUpdate<T>(type: string) {
  return async (id: number | string, body: Partial<T>): Promise<T> => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/${type}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return res.json();
  };
}
