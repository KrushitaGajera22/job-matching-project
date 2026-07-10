import Card from "../common/Card";
import Skeleton from "../common/Skeleton";

function RecruitersSkeleton() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <Skeleton className="h-8 w-56 rounded-lg" />
        <Skeleton className="mt-3 h-4 w-80 rounded-lg" />
      </div>

      {/* Search */}
      <Card>
        <Skeleton className="h-12 w-full rounded-xl" />
      </Card>

      {/* Table */}
      <Card className="overflow-hidden p-0">
        <table className="min-w-full">
          <thead className="border-b bg-slate-50">
            <tr>
              <th className="px-6 py-4 text-left">
                <Skeleton className="h-4 w-20" />
              </th>

              <th className="px-6 py-4 text-left">
                <Skeleton className="h-4 w-16" />
              </th>

              <th className="px-6 py-4 text-left">
                <Skeleton className="h-4 w-16" />
              </th>

              <th className="px-6 py-4 text-right">
                <Skeleton className="ml-auto h-4 w-16" />
              </th>
            </tr>
          </thead>

          <tbody>
            {Array.from({ length: 8 }).map((_, index) => (
              <tr
                key={index}
                className="border-b border-slate-100 last:border-b-0"
              >
                <td className="px-6 py-5">
                  <Skeleton className="h-5 w-64" />
                </td>

                <td className="px-6 py-5">
                  <Skeleton className="h-7 w-20 rounded-full" />
                </td>

                <td className="px-6 py-5">
                  <Skeleton className="h-5 w-28" />
                </td>

                <td className="px-6 py-5 text-right">
                  <Skeleton className="ml-auto h-9 w-20 rounded-lg" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Pagination */}
      <div className="flex justify-center gap-3">
        <Skeleton className="h-10 w-24 rounded-lg" />
        <Skeleton className="h-10 w-10 rounded-lg" />
        <Skeleton className="h-10 w-10 rounded-lg" />
        <Skeleton className="h-10 w-24 rounded-lg" />
      </div>
    </div>
  );
}

export default RecruitersSkeleton;
