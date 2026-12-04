import type { APIRoute } from "astro";
import {
  clientSystems,
  network,
  openSourceAndProducts,
  venturesAndPartners,
  type WorkCardItem,
} from "../../data/work";

export const prerender = true;

function serializeItem(item: WorkCardItem) {
  return {
    id: item.id,
    title: item.title,
    ...(item.category ? { category: item.category } : {}),
    ...(item.outcome ? { outcome: item.outcome } : {}),
    description: item.description,
    ...(item.href ? { url: item.href } : {}),
  };
}

export const GET: APIRoute = () => {
  const payload = {
    client_systems: clientSystems.map(serializeItem),
    open_source_and_products: openSourceAndProducts.map(serializeItem),
    ventures_and_partners: venturesAndPartners.map(serializeItem),
    network: network.map((person) => ({
      name: person.name,
      url: person.href,
      ...(person.personId ? { person_id: person.personId } : {}),
      description: person.description,
    })),
  };

  return new Response(`${JSON.stringify(payload, null, 2)}\n`, {
    headers: { "content-type": "application/json; charset=utf-8" },
  });
};
