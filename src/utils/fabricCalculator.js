import { FABRIC_DATABASE, FIT_MULTIPLIERS } from "../data/fabrics.js";

/**
 * Evaluates raw mathematical string formulas securely against measurements
 */
function evaluateFormula(formulaStr, measurements) {
  try {
    const keys = Object.keys(measurements);
    const values = Object.values(measurements);
    const mathFn = new Function(...keys, `return ${formulaStr};`);
    return mathFn(...values);
  } catch (err) {
    console.error(`Error calculating formula: ${formulaStr}`, err);
    return 0;
  }
}

/**
 * Calculates itemized meters per fabric component
 */
export function calculateGarmentFabrics({ garment, measurements, fitType, selectedWidths, wastageMargin = 0.10 }) {
  const fitMult = FIT_MULTIPLIERS[fitType] || 1.0;

  const calculatedMaterials = garment.requiredFabric.map((item) => {
    const fabricSpecs = FABRIC_DATABASE[item.fabricId];
    let baseMeters = 0;

    // 1. Resolve base length from formula or fixed value
    if (item.formula) {
      baseMeters = evaluateFormula(item.formula, measurements);
    } else if (item.fixedMeter) {
      baseMeters = item.fixedMeter;
    }

    // 2. Adjust for Fit (applied primarily to body fabrics, not fixed interfacings)
    if (item.formula) {
      baseMeters *= fitMult;
    }

    // 3. Width Scale Factor calculation
    // e.g. 36" fabric takes MORE linear meters than 58" fabric
    const selectedWidth = selectedWidths[item.fabricId] || fabricSpecs.standardWidth;
    const widthRatio = fabricSpecs.standardWidth / selectedWidth;
    
    let adjustedMeters = baseMeters * widthRatio;

    // 4. Add Cutting Wastage Margin (default 10%)
    const finalMeters = adjustedMeters * (1 + wastageMargin);

    return {
      fabricId: item.fabricId,
      name: fabricSpecs.name,
      role: item.role,
      baseMeters: Number(baseMeters.toFixed(2)),
      finalMeters: Number(finalMeters.toFixed(2)),
      selectedWidth: `${selectedWidth}"`,
      pricePerMeter: fabricSpecs.pricePerMeter
    };
  });

  return calculatedMaterials;
}