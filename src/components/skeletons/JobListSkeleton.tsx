import Card from "../common/Card";
import Skeleton from "../common/Skeleton";

function JobDetailsSkeleton() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <Skeleton className="mb-3 h-9 w-72" />
        <Skeleton className="h-5 w-52" />
      </div>

      <Card>
        <div className="space-y-8">
          {/* Job Info */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-200 p-5"
              >
                <Skeleton className="mb-3 h-4 w-28" />
                <Skeleton className="h-6 w-40" />
              </div>
            ))}
          </div>

          {/* Description */}
          <div>
            <Skeleton className="mb-4 h-6 w-48" />

            <div className="rounded-xl border border-slate-200 p-6 space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-11/12" />
              <Skeleton className="h-4 w-10/12" />
              <Skeleton className="h-4 w-8/12" />
            </div>
          </div>

          {/* Skills */}
          <div>
            <div className="mb-4 flex justify-between">
              <Skeleton className="h-6 w-28" />
              <Skeleton className="h-10 w-32" />
            </div>

            <div className="flex flex-wrap gap-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <Skeleton key={index} className="h-10 w-24 rounded-full" />
              ))}
            </div>
          </div>

          {/* Matched Candidates */}
          <div>
            <Skeleton className="mb-5 h-6 w-56" />

            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-slate-200 p-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Skeleton className="h-12 w-12 rounded-full" />

                      <div className="space-y-2">
                        <Skeleton className="h-5 w-40" />
                        <Skeleton className="h-4 w-28" />
                      </div>
                    </div>

                    <Skeleton className="h-10 w-20 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 border-t pt-6">
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-24" />
          </div>
        </div>
      </Card>
    </div>
  );
}

export default JobDetailsSkeleton;
