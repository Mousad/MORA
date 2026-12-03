import { StorefrontPage } from "@/components/store/storefront";
import { products } from "@/data/products";
import type { Metadata } from "next";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  return {
    title: product?.name ?? "المنتج",
    description: product?.description ?? "اكتشفي منتجات MORA",
  };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <StorefrontPage pageKey="product" slug={slug} />;
}
