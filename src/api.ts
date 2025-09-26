// Tipos
export interface Item {
  id: string;
  title: string;
  thumbnail: string;
  price: number;
  currency_id: string;
  seller_address?: {
    city: {
      name: string;
    };
  };
}

const api = {
  item: {
    // Buscar un item por id
    fetch: async (id: string) => {
      const [item, description] = await Promise.all([
        fetch(`https://api.mercadolibre.com/items/${id}`).then((res) =>
          res.json() as Promise<Item>
        ),
        fetch(
          `https://api.mercadolibre.com/items/${id}/description`
        ).then((res) =>
          res.json() as Promise<{ plain_text: string }>
        ),
      ]);

      return {
        ...item,
        description: description.plain_text,
      };
    },

    // Buscar varios items
    search: async (query: string): Promise<{ results: Item[] }> => {
      const data = await fetch(
        `https://api.mercadolibre.com/sites/MLA/search?q=${encodeURIComponent(
          query
        )}&limit=4`
      ).then((res) =>
        res.json() as Promise<{ results?: Item[] }>
      );

      return { results: data.results ?? [] };
    },
  },
};

export default api;
