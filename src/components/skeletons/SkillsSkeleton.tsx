import Card from "../common/Card";
import Skeleton from "../common/Skeleton";

function SkillsSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-10 w-64" />

      <Card>
        <Skeleton className="mb-6 h-11 w-full" />

        <div className="space-y-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <Skeleton key={index} className="h-14 w-full rounded-xl" />
          ))}
        </div>
      </Card>
    </div>
  );
}

export default SkillsSkeleton;
