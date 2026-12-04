// Chapter 4: A page.tsx inside the dashboard folder makes the /dashboard route public.
// Chapter 7: The dashboard page is an async Server Component, so it can fetch data straight from the database.
import { Card } from '@/app/ui/dashboard/cards';
import RevenueChart from '@/app/ui/dashboard/revenue-chart';
import LatestInvoices from '@/app/ui/dashboard/latest-invoices';
import { lusitana } from '@/app/ui/fonts';
import { fetchRevenue, fetchLatestInvoices, fetchCardData } from '@/app/lib/data'; // Chapter 7: Data functions that run SQL queries.

export default async function Page() {
  // Chapter 7: Each await waits for its query before the next one starts.
  const revenue = await fetchRevenue();
  const latestInvoices = await fetchLatestInvoices();
  const {
    numberOfInvoices,
    numberOfCustomers,
    totalPaidInvoices,
    totalPendingInvoices,
  } = await fetchCardData();

  return (
    <main>
      <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Dashboard
      </h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Chapter 7: Summary cards filled with data from fetchCardData. */}
        <Card title="Collected" value={totalPaidInvoices} type="collected" />
        <Card title="Pending" value={totalPendingInvoices} type="pending" />
        <Card title="Total Invoices" value={numberOfInvoices} type="invoices" />
        <Card
          title="Total Customers"
          value={numberOfCustomers}
          type="customers"
        />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
        {/* Chapter 7: Revenue chart and latest invoices get their data through props. */}
        <RevenueChart revenue={revenue} />
        <LatestInvoices latestInvoices={latestInvoices} />
      </div>
    </main>
  );
}

/* Old code. Chapter 7 required making changes where the code above was added.

Chapter 4: A page.tsx inside the dashboard folder makes the /dashboard route public.

export default function Page() {
  return <p>Dashboard Page</p>;
}
*/
