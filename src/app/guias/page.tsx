import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Catálogo de Guías y Comparativas de Ciclismo`,
  description: `Explora todas las guías activas de tallas de bicicleta, tablas de fabricantes, biomecánica y comparativas de equipamiento en Amazon publicadas en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/guias/` },
  robots: { index: true, follow: true },
};

export default function GuiasPage() {
  const articles = getPublishedArticleIndex();
  return (
    <ClusterHubView
      title="Todas las Guías y Comparativas Activas"
      description="Archivo completo de análisis comerciales de bicicletas y accesorios en Amazon, tablas de tallas por fabricante y guías técnicas de ajuste biomecánico."
      articles={articles}
      currentPage={1}
      basePath="/guias"
    />
  );
}
