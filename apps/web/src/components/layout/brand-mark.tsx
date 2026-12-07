import { Link } from "react-router-dom";
import { PRODUCT } from "@groundwork/shared";

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      to="/"
      className="font-display inline-block font-bold tracking-tighter transition-transform hover:scale-[1.02] focus-visible:scale-[1.02]"
    >
      {compact ? (
        <>
          GW<span className="text-blp-accent">.</span>
        </>
      ) : (
        <>
          {PRODUCT.name}
          <span className="text-blp-accent">.</span>
        </>
      )}
    </Link>
  );
}