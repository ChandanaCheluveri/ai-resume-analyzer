import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

function ScoreCard({ score }) {
  return (
<Card className="p-8 rounded-2xl shadow-xl bg-white dark:bg-gray-800 dark:text-white">
      <h2 className="text-2xl font-bold mb-6">
        Resume Score 
      </h2>

      <div className="space-y-4">

        <Progress value={score} />

        <p className="text-lg font-semibold text-green-600">
          ATS Score: {score}%
        </p>

      </div>

    </Card>
  );
}

export default ScoreCard;