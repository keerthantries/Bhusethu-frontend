import { api } from "./api";

export async function fetchProperties() {
  const res = await api.get("/api/properties");
  return (res.data || []).filter((p) => p.status !== "draft");
}

export function displayImage(url) {
  if (!url || !url.includes("/image/upload/")) return url;
  return url.replace("/image/upload/", "/image/upload/e_trim,q_auto,f_auto/");
}

const SMALL_WORDS = new Set(["of", "and", "the", "in", "at"]);

export function formatLocation(value) {
  const text = String(value || "").replace(/\s+/g, " ").trim();
  if (!text) return "";
  return text
    .split(" ")
    .map((word, index) => {
      if (index > 0 && SMALL_WORDS.has(word.toLowerCase())) {
        return word.toLowerCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}

// Enquiry-generated drafts can carry their "[Sell a property]" form header
// into the description; drop those bracket-only lines on display.
export function cleanDescription(value) {
  return String(value || "")
    .replace(/\[[^\]]*sell a property[^\]]*\]/gi, "")
    .split(/\r?\n/)
    .filter((line) => !/^\s*\[[^\]]+\]\s*$/.test(line))
    .join("\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function toCard(property) {
  const images = (property.images || []).map((img) => displayImage(img.url));
  return {
    id: property.id,
    title: property.title,
    location: formatLocation(property.location) || "Location on request",
    type: property.type || "Property",
    price: property.price || "Price on request",
    badge: "Verified",
    image: images[0] || "",
    gallery: images,
    facts: [
      { label: "Type", value: property.type || "—" },
      { label: "Location", value: property.location || "—" },
      { label: "Images", value: String(images.length) },
    ],
    description:
      cleanDescription(property.description) ||
      "Contact our team for full details, documents and a site visit.",
  };
}
