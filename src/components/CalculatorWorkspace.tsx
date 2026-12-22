"use client";

import { useState } from "react";
import BikeSizeCalculator from "@/components/BikeSizeCalculator";
import BrandSizeComparator from "@/components/BrandSizeComparator";

export default function CalculatorWorkspace() {
  const [heightCm, setHeightCm] = useState(175);

  return (
    <>
      <BikeSizeCalculator onMetricsChange={(h) => setHeightCm(h)} />
      <BrandSizeComparator heightCm={heightCm} />
    </>
  );
}
