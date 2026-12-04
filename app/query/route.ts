import postgres from 'postgres';

// Chapter 6: prepare: false again, same Supabase pooler fix as in the seed route.
const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require', prepare: false });
// This original code: const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

// Chapter 6: Test query that joins invoices and customers to check the database works.
async function listInvoices() {
  const data = await sql`
    SELECT invoices.amount, customers.name
    FROM invoices
    JOIN customers ON invoices.customer_id = customers.id
    WHERE invoices.amount = 666;
  `;

  return data;
}

export async function GET() {
  try {
    return Response.json(await listInvoices());
  } catch (error) {
    return Response.json({ error }, { status: 500 });
  }
}