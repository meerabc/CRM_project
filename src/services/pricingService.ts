import { ProjectCapitolato } from "@/types/capitolato";

/**
 * Estimate the upgrade cost of a capitolato for a given unit surface area
 * Formula: unitSurface × average(material.pricePerM2)
 */
export function estimateCapitolatoPrice(
  unitM2: number,
  capitolato?: ProjectCapitolato
): number {
  if (!capitolato?.materials?.length) return 0;

  const totalPricePerM2 = capitolato.materials.reduce(
    (sum, material) => sum + material.pricePerM2,
    0
  );
  const avgPricePerM2 = totalPricePerM2 / capitolato.materials.length;

  return Math.round(unitM2 * avgPricePerM2);
}
