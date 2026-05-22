import { Card } from "@/components/ui/card";

function RecommendationsCard({ missingSkills }) {
  return (
<Card className="p-8 rounded-2xl shadow-xl bg-white dark:bg-gray-800 dark:text-white">
      <h2 className="text-2xl font-bold mb-6">
        Recommended Skills 
      </h2>

      <div className="flex flex-wrap gap-4">

        {missingSkills
          .slice(0, 5)
          .map((skill, index) => (
            <span
              key={index}
              className="bg-red-100 text-red-700 px-4 py-2 rounded-full"
            >
              {skill}
            </span>
          ))}

      </div>

    </Card>
  );
}

export default RecommendationsCard;