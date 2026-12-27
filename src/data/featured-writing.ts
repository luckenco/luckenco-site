import { getCollection } from "astro:content";

export async function getFeaturedWriting() {
  const posts = await getCollection(
    "blog",
    ({ data }) => data.published && data.category === "engineering",
  );
  const latest = posts.sort(
    (a, b) => b.data.publishingDate.getTime() - a.data.publishingDate.getTime(),
  )[0];

  const items = [
    {
      label: "Manifesto",
      title: "The Wieland Manifesto",
      description:
        "Why software engineering is shifting toward verifiers, system architecture, and operators working with agents in the field.",
      href: "https://luckenbachparzer.com/wieland-manifesto",
      linkLabel: "Read the Wieland Manifesto ↗",
      external: true,
    },
    {
      label: "Off-screen",
      title: "Fighting forward head posture (kill your nerd neck)",
      description:
        "The Great Unshrimpening: a work-in-progress guide to fixing desk posture.",
      href: "/writing/fighting-forward-head-posture",
      linkLabel: "I want to sit straight →",
      external: false,
    },
  ];

  if (latest) {
    items.unshift({
      label: "Engineering",
      title: latest.data.title,
      description: latest.data.description,
      href: `/writing/${latest.id}`,
      linkLabel: "Read article →",
      external: false,
    });
  }
  return items;
}
