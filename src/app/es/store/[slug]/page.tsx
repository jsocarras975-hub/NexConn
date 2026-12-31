import { ProductPage, productMetadata } from "@/components/product-page";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return productMetadata(slug, "es");
}

export default async function Producto({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProductPage slug={slug} locale="es" />;
}
