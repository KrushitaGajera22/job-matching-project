import Card from "../common/Card";
import Skeleton from "../common/Skeleton";

function ProfileSkeleton() {
  return (
    <Card>
      <div className="flex items-center gap-6">
        <Skeleton className="h-20 w-20 rounded-full" />

        <div className="space-y-3">
          <Skeleton className="h-6 w-52" />
          <Skeleton className="h-4 w-72" />
        </div>
      </div>

      <div className="mt-8 space-y-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} className="h-12 w-full" />
        ))}
      </div>
    </Card>
  );
}

export default ProfileSkeleton;
