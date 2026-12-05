// Chapter 15: Page title for the customers page.
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Customers',
};

// Chapter 4: Nested folder creates the /dashboard/customers route.

export default function Page() {
  return <p>Customers Page</p>;
}