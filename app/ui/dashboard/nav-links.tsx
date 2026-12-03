'use client'; // Chapter 5: This has to be a client component because usePathname is a hook.

import {
  UserGroupIcon,
  HomeIcon,
  DocumentDuplicateIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link'; // Chapter 5: Using Link so the page changes without reloading.
import { usePathname } from 'next/navigation'; // Chapter 5: Gets the current URL.
import clsx from 'clsx'; // Chapter 5: Helps me add the active style only when needed.

// Map of links to display in the side navigation.
// Depending on the size of the application, this would be stored in a database.
const links = [
  { name: 'Home', href: '/dashboard', icon: HomeIcon },
  {
    name: 'Invoices',
    href: '/dashboard/invoices',
    icon: DocumentDuplicateIcon,
  },
  { name: 'Customers', href: '/dashboard/customers', icon: UserGroupIcon },
];

export default function NavLinks() {
  const pathname = usePathname(); // Chapter 5: Saves the current path so I can check which link is active.
  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        return (
          /* Chapter 5: Changed a to Link, so Next.js loads the page in the background and only swaps the content. */
          <Link
            key={link.name}
            href={link.href}
            className={clsx(
              'flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3',
              {
                'bg-sky-100 text-blue-600': pathname === link.href,
              },
            )}
          >
            <LinkIcon className="w-6" />
            <p className="hidden md:block">{link.name}</p>
          </Link>
        );
      })}
    </>
  );
}
