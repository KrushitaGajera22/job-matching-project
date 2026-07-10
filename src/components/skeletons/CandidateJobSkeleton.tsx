import Card from "../common/Card";
import Skeleton from "../common/Skeleton";

function CandidateJobsSkeleton() {
  return (
    <div className="space-y-8">
      {/* Search */}
      <Card>
        <Skeleton className="h-12 w-full rounded-xl" />
      </Card>

      {/* Job Cards */}
      <div className="space-y-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <Card key={index}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <Skeleton className="h-7 w-56" />

                <Skeleton className="mt-3 h-4 w-40" />
              </div>

              <Skeleton className="h-12 w-12 rounded-full" />
            </div>

            <Skeleton className="mt-6 h-3 w-full rounded-full" />

            <div className="mt-6 flex justify-end">
              <Skeleton className="h-10 w-32 rounded-xl" />
            </div>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-3">
        <Skeleton className="h-10 w-24 rounded-lg" />
        <Skeleton className="h-10 w-10 rounded-lg" />
        <Skeleton className="h-10 w-10 rounded-lg" />
        <Skeleton className="h-10 w-10 rounded-lg" />
        <Skeleton className="h-10 w-24 rounded-lg" />
      </div>
    </div>
  );
}

export default CandidateJobsSkeleton;
