export function useDelete(type: string) {
  return async (id: number | string): Promise<void> => {
    await fetch(`${import.meta.env.VITE_API_URL}/${type}/${id}`, {
      method: "DELETE",
    });
  };
}
