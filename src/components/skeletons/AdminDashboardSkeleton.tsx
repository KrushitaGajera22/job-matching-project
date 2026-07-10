import Skeleton from "../common/Skeleton";

function AdminDashboardSkeleton() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <Skeleton className="h-8 w-64 rounded-lg" />

        <Skeleton className="mt-3 h-4 w-96 rounded-lg" />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-slate-200 bg-white p-6"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-3">
                <Skeleton className="h-4 w-24 rounded" />
                <Skeleton className="h-8 w-16 rounded" />
              </div>

              <Skeleton className="h-12 w-12 rounded-xl" />
            </div>
          </div>
        ))}
      </div>

      {/* Recruiters & Candidates */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {Array.from({ length: 2 }).map((_, card) => (
          <div
            key={card}
            className="rounded-2xl border border-slate-200 bg-white p-6"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <Skeleton className="h-6 w-40 rounded" />

                <Skeleton className="mt-2 h-4 w-56 rounded" />
              </div>

              <Skeleton className="h-9 w-24 rounded-lg" />
            </div>

            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 rounded-xl border border-slate-200 p-4"
                >
                  <Skeleton className="h-12 w-12 rounded-full" />

                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-40 rounded" />
                    <Skeleton className="h-3 w-56 rounded" />
                    <Skeleton className="h-3 w-28 rounded" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Recent Jobs */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <Skeleton className="h-6 w-40 rounded" />

            <Skeleton className="mt-2 h-4 w-60 rounded" />
          </div>

          <Skeleton className="h-9 w-24 rounded-lg" />
        </div>

        <div className="space-y-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="rounded-xl border border-slate-200 p-5">
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-4">
                  <Skeleton className="h-6 w-56 rounded" />

                  <div className="flex gap-4">
                    <Skeleton className="h-4 w-28 rounded" />
                    <Skeleton className="h-4 w-24 rounded" />
                  </div>

                  <Skeleton className="h-7 w-24 rounded-full" />
                </div>

                <Skeleton className="h-10 w-20 rounded-lg" />
              </div>

              <Skeleton className="mt-5 h-4 w-40 rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboardSkeleton;
