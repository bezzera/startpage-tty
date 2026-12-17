import type { Collection } from "../types/collection";

export default function CollectionComponent({
  collection,
}: {
  collection: Collection;
}) {
  return (
    <div className="flex md:items-start items-center flex-col">
      <div className="text-xl text-fg-red font-bold text-center w-full">{collection.name}</div>
      {collection.links.map((link) => (
      <a
        href={link.link}
        target="_self"
        className="text-xl text-muted hover:text-foreground hover:font-bold transition-colors"
        >
        {link.name}
      </a>
      ))}
    </div>
  );
}
