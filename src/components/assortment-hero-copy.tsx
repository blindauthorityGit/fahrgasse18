import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

export function AssortmentHeroCopy({
  titleId,
  variants,
  children,
}: {
  titleId: string;
  variants: Variants;
  children: ReactNode;
}) {
  return (
    <motion.div className="seeing-hero-copy" variants={variants}>
      <h1 id={titleId}>{children}</h1>
      <p>Wir freuen uns, dass wir einen Auszug aus der Produktpalette anbieten können.</p>
    </motion.div>
  );
}
