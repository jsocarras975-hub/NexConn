import { PortalInvoiceDetailPage } from "@/components/portal-invoice-detail";

export const dynamic = "force-dynamic";

export default async function InvoiceDetail({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ payment?: string }> }) {
  const { id } = await params;
  const query = await searchParams;
  return <PortalInvoiceDetailPage id={id} payment={query.payment} locale="en" />;
}
