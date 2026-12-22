import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const pageNum = Number(page);
  return {
    title: `Catálogo de Guías — Página ${pageNum}`,
    description: `Página ${pageNum} del archivo de guías de tallas de bicicleta, biomecánica y comparativas de equipamiento en Amazon.`,
    alternates: { canonical: `${SITE_URL}/guias/pagina/${pageNum}/` },
    robots: { index: true, follow: true },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number(page);
  const articles = getPublishedArticleIndex();
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isInteger(pageNum) || pageNum < 1 || pageNum > totalPages) {
    notFound();
  }
  return (
    <ClusterHubView
      title={`Guías y Comparativas de Ciclismo — Página ${pageNum}`}
      description="Archivo paginado de análisis de productos reales de Amazon y guías técnicas de tallaje y mantenimiento ciclista."
      articles={articles}
      currentPage={pageNum}
      basePath="/guias"
    />
  );
}
