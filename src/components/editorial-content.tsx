import type { Heading, StoreContent } from "@/sanity/content/types";

export function EditorialHeading({ title, accent }: Heading) {
  return <>{title}{accent && <><br /><span>{accent}</span></>}</>;
}

export function StoreAddress({ street, city }: Pick<StoreContent, "street" | "city">) {
  return <>{street}<br />{city}</>;
}

export function OpeningHours({ rows }: { rows: StoreContent["openingHours"] }) {
  return (
    <dl>
      {rows?.map(({ _key, days, hours }) => (
        <div key={_key}><dt>{days}:</dt><dd>{hours}</dd></div>
      ))}
    </dl>
  );
}
