import Card from "../common/Card";
import Skeleton from "../common/Skeleton";

type Props = {
  statsCount?: number;
  listItems?: number;
  showSidebar?: boolean;
};

function DashboardSkeleton({
  statsCount = 4,
  listItems = 5,
  showSidebar = false,
}: Props) {
  return (
    <div className="space-y-8">
      {/* Stats */}
      <div
        className={`grid gap-6 ${
          statsCount === 3 ? "md:grid-cols-3" : "md:grid-cols-2 xl:grid-cols-4"
        }`}
      >
        {Array.from({ length: statsCount }).map((_, index) => (
          <Card key={index}>
            <Skeleton className="mb-4 h-5 w-28" />
            <Skeleton className="h-10 w-16" />
          </Card>
        ))}
      </div>

      {showSidebar ? (
        <div className="grid gap-8 xl:grid-cols-3">
          <div className="space-y-6 xl:col-span-2">
            <Card>
              <Skeleton className="mb-6 h-6 w-48" />

              <div className="space-y-4">
                {Array.from({ length: listItems }).map((_, index) => (
                  <Skeleton key={index} className="h-24 w-full rounded-xl" />
                ))}
              </div>
            </Card>

            <Card>
              <Skeleton className="mb-6 h-6 w-40" />
              <Skeleton className="h-40 w-full rounded-xl" />
            </Card>
          </div>

          <Card>
            <Skeleton className="mb-6 h-6 w-32" />
            <Skeleton className="h-64 w-full rounded-xl" />
          </Card>
        </div>
      ) : (
        <Card>
          <Skeleton className="mb-6 h-6 w-48" />

          <div className="space-y-4">
            {Array.from({ length: listItems }).map((_, index) => (
              <Skeleton key={index} className="h-16 w-full" />
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

export default DashboardSkeleton;
