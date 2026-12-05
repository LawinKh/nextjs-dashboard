'use server';
// Chapter 11: Server Actions that change invoice data in the database.

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import postgres from 'postgres';

// Chapter 11: prepare: false is needed for the Supabase connection, like in data.ts.
const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require', prepare: false });

// Chapter 11: Zod checks the form data and turns the amount into a number.
const FormSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  amount: z.coerce.number(),
  status: z.enum(['pending', 'paid']),
  date: z.string(),
});

// Chapter 11: id and date are not in the form, so they are left out.
const CreateInvoice = FormSchema.omit({ id: true, date: true });
const UpdateInvoice = FormSchema.omit({ id: true, date: true });

// Chapter 11: Saves a new invoice in cents, then refreshes and goes back to the list.
export async function createInvoice(formData: FormData) {
  const { customerId, amount, status } = CreateInvoice.parse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
  const amountInCents = amount * 100;
  const date = new Date().toISOString().split('T')[0];

  // Chapter 12: try/catch returns a message if the database insert fails.
  try {
    await sql`
      INSERT INTO invoices (customer_id, amount, status, date)
      VALUES (${customerId}, ${amountInCents}, ${status}, ${date})
    `;
  } catch (error) {
    console.error(error);
    return { message: 'Database Error: Failed to Create Invoice.' };
  }

  // Chapter 12: redirect stays outside try/catch, because it works by throwing an error.
  revalidatePath('/dashboard/invoices');
  redirect('/dashboard/invoices');
}

// Chapter 11: Updates an existing invoice by its id.
export async function updateInvoice(id: string, formData: FormData) {
  const { customerId, amount, status } = UpdateInvoice.parse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
  const amountInCents = amount * 100;

  // Chapter 12: try/catch returns a message if the database update fails.
  try {
    await sql`
      UPDATE invoices
      SET customer_id = ${customerId}, amount = ${amountInCents}, status = ${status}
      WHERE id = ${id}
    `;
  } catch (error) {
    console.error(error);
    return { message: 'Database Error: Failed to Update Invoice.' };
  }

  revalidatePath('/dashboard/invoices');
  redirect('/dashboard/invoices');
}

// Chapter 11: Deletes an invoice and refreshes the table.
export async function deleteInvoice(id: string) {

/* 
Chapter 12: Temporary test error to show error.tsx, removed after testing. 
Code part: throw new Error('Failed to Delete Invoice');
*/
  await sql`DELETE FROM invoices WHERE id = ${id}`;
  revalidatePath('/dashboard/invoices');
}