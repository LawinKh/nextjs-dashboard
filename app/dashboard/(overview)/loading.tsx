/* 
Chapter 9 Step 1: loading.tsx shows instantly while the dashboard page is still fetching data.
export default function Loading() {
  return <div>Loading...</div>;
}
*/

// Chapter 9 Step 2: Shows a grey skeleton of the dashboard instead of plain text while data loads.
import DashboardSkeleton from '@/app/ui/skeletons';

export default function Loading() {
  return <DashboardSkeleton />;
}