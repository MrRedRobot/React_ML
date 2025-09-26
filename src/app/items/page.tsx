import Link from "next/link";
import api from "@/api";

export default async function ItemsPage({
  searchParams,
}: {
  searchParams: { search?: string };
}) {
  const query = searchParams.search ?? ""; // Normaliza query
  const { results } = await api.item.search(query);

  return (
    <section>
      <article className="grid gap-4">
        {results.length > 0 ? (
          results.map((item) => (
            <Link
              key={item.id}
              href={`/items/${item.id}`}
              className="flex gap-4"
            >
              <img src={item.thumbnail} alt={item.title} />
              <div>
                <p className="text-xl font-bold">
                  {Number(item.price).toLocaleString("es-CO", {
                    style: "currency",
                    currency: item.currency_id,
                  })}
                </p>
                <p>{item.title}</p>
              </div>
              <span className="ml-auto text-sm capitalize opacity-50">
                {item.seller_address?.city?.name?.toLowerCase() ?? "sin ciudad"}
              </span>
            </Link>
          ))
        ) : (
          <p>No se encontraron resultados.</p>
        )}
      </article>
    </section>
  );
}
