import { StorefrontPage } from "@/components/store/storefront";
export const metadata = {
  title: "الأكثر مبيعاً",
  description: "اختيارات عميلات MORA المفضلة من الشنط والأحذية.",
};
export default function Page() {
  return <StorefrontPage pageKey="best-sellers" />;
}
