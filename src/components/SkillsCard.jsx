import { Card } from "@/components/ui/card";

function SkillsCard({ skills }) {
  return (
<Card className="p-8 rounded-2xl shadow-xl bg-white dark:bg-gray-800 dark:text-white">
      <h2 className="text-2xl font-bold mb-6">
        Skills Detected 
      </h2>

      <div className="flex flex-wrap gap-4">

        {skills.length > 0 ? (

          skills.map((skill, index) => (
            <span
              key={index}
              className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full"
            >
              {skill}
            </span>
          ))

        ) : (

          <p className="text-red-500">
            No matching skills detected
          </p>

        )}

      </div>

    </Card>
  );
}

export default SkillsCard;