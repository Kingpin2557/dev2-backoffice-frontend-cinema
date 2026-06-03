export function useCreate<T>(type: string) {
  return async (body: Partial<T>): Promise<T> => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/${type}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return res.json();
  };
}
