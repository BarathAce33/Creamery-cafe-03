import { useEffect } from "react";

const defaultDescription =
  "Creamery Café Peelamedu, Coimbatore — premium handcrafted milkshakes, artisanal coffee, ice creams, desserts & snacks. Reserve a table or order directly on WhatsApp.";

type SeoProps = {
  title: string;
  description?: string;
  image?: string;
};

export function Seo({ title, description, image }: SeoProps) {
  useEffect(() => {
    document.title = title;
    const setMeta = (
      attr: "name" | "property",
      key: string,
      content: string
    ) => {
      let el = document.head.querySelector<HTMLMetaElement>(
        `meta[${attr}="${key}"]`
      );
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("name", "description", description ?? defaultDescription);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description ?? defaultDescription);
    setMeta(
      "property",
      "og:url",
      `https://creamery-cbe.com${window.location.pathname}`
    );
    if (image) setMeta("property", "og:image", `https://creamery-cbe.com${image}`);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description ?? defaultDescription);
  }, [title, description, image]);

  return null;
}