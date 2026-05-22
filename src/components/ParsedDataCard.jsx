import { Card } from "@/components/ui/card";

function ParsedDataCard({ name, skillsCount }) {
  return (
<Card className="p-8 rounded-2xl shadow-xl bg-white dark:bg-gray-800 dark:text-white">
      <h2 className="text-2xl font-bold mb-6">
        Parsed Resume Data 
      </h2>

      <div className="space-y-3">

        <p>
          <span className="font-bold">
            Resume Name:
          </span>{" "}
          {name}
        </p>

        <p>
          <span className="font-bold">
            Skills Found:
          </span>{" "}
          {skillsCount}
        </p>

      </div>

    </Card>
  );
}

export default ParsedDataCard;