import Card from "../common/Card";
import Skeleton from "../common/Skeleton";

function MatchCardSkeleton() {
  return (
    <Card>
      <div className="flex items-center gap-4">
        <Skeleton className="h-14 w-14 rounded-full" />

        <div className="flex-1 space-y-3">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-4 w-28" />
        </div>

        <Skeleton className="h-10 w-16 rounded-full" />
      </div>

      <div className="mt-6 space-y-4">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-5/6" />
        <Skeleton className="h-3 w-4/6" />
      </div>
    </Card>
  );
}

export default MatchCardSkeleton;
