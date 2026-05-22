import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

function UploadSection({
  file,
  error,
  handleFileChange,
  handleAnalyze,
}) {
  return (
    <div className="flex items-center justify-center mt-16 px-4">

<Card className="w-full max-w-3xl p-6 md:p-10 rounded-2xl shadow-2xl bg-white dark:bg-gray-800 dark:text-white">
        <h2 className="text-3xl font-bold text-center">
          Upload Your Resume 
        </h2>

<p className="text-center text-gray-500 dark:text-gray-300 mt-2">          Upload PDF Resume for Analysis
        </p>

<div className="border-2 border-dashed border-gray-400 dark:border-gray-600 rounded-2xl p-10 mt-8 text-center">
<p className="text-lg text-gray-600 dark:text-gray-300">            Drag & Drop Resume Here
          </p>

          <p className="text-sm text-gray-400 mt-2">
            or
          </p>

          <input
            type="file"
            accept=".pdf"
            className="mt-4"
            onChange={handleFileChange}
          />

          {file && (
            <p className="mt-4 text-green-600 font-medium">
              Uploaded: {file.name}
            </p>
          )}

          {error && (
            <p className="text-red-500 mt-4 font-medium">
              {error}
            </p>
          )}

        </div>

        <Button
          className="w-full mt-8 text-lg py-6 rounded-xl"
          onClick={handleAnalyze}
        >
          Analyze Resume 
        </Button>

      </Card>

    </div>
  );
}

export default UploadSection;