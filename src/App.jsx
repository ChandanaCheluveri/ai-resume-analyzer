import { useState, useContext } from "react";

import * as pdfjsLib from "pdfjs-dist";
import workerSrc from "pdfjs-dist/build/pdf.worker?url";

import skillsDatabase from "./data/skills";

import { ThemeContext } from "./context/ThemeContext";

import Navbar from "./components/Navbar";
import UploadSection from "./components/UploadSection";
import Loading from "./components/Loading";
import ScoreCard from "./components/ScoreCard";
import ParsedDataCard from "./components/ParsedDataCard";
import SkillsCard from "./components/SkillsCard";
import RecommendationsCard from "./components/RecommendationsCard";

pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

function App() {

  const { theme } = useContext(ThemeContext);

  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);

  const [showResults, setShowResults] = useState(false);

  const [resumeData, setResumeData] = useState(null);

  const [error, setError] = useState("");

  const handleFileChange = (e) => {

    const uploadedFile = e.target.files[0];

    if (
      uploadedFile &&
      uploadedFile.type !== "application/pdf"
    ) {

      setError("Please upload only PDF files");

      setFile(null);

      return;
    }

    setError("");

    setFile(uploadedFile);

    setShowResults(false);

    setResumeData(null);
  };

  const extractTextFromPDF = async (file) => {

    const fileReader = new FileReader();

    return new Promise((resolve, reject) => {

      fileReader.onload = async function () {

        try {

          const typedArray = new Uint8Array(this.result);

          const pdf = await pdfjsLib.getDocument({
            data: typedArray,
          }).promise;

          let fullText = "";

          for (
            let pageNum = 1;
            pageNum <= pdf.numPages;
            pageNum++
          ) {

            const page = await pdf.getPage(pageNum);

            const textContent =
              await page.getTextContent();

            const pageText = textContent.items
              .map((item) => item.str)
              .join(" ");

            fullText += pageText + " ";
          }

          resolve(fullText);

        } catch (error) {

          reject(error);
        }
      };

      fileReader.onerror = reject;

      fileReader.readAsArrayBuffer(file);
    });
  };

  const handleAnalyze = async () => {

    if (!file) {

      setError("Please upload a PDF resume first");

      return;
    }

    setLoading(true);

    setError("");

    try {

      const resumeText =
        await extractTextFromPDF(file);

      if (!resumeText.trim()) {

        setError(
          "Could not extract text from resume"
        );

        setLoading(false);

        return;
      }

      const detectedSkills =
        skillsDatabase.filter((skill) =>
          resumeText
            .toLowerCase()
            .includes(skill.toLowerCase())
        );

      const missingSkills =
        skillsDatabase.filter(
          (skill) =>
            !detectedSkills.includes(skill)
        );

      let score = detectedSkills.length * 8;

      if (
        detectedSkills.includes("React")
      ) {
        score += 10;
      }

      if (
        detectedSkills.includes(
          "JavaScript"
        )
      ) {
        score += 10;
      }

      if (
        detectedSkills.includes("Node.js")
      ) {
        score += 10;
      }

      score = Math.min(score, 100);

      const data = {
        name: file.name.split(".")[0],
        score,
        skills: detectedSkills,
        missingSkills,
      };

      setResumeData(data);

      setShowResults(true);

    } catch (error) {

      console.error(error);

      setError("Failed to analyze resume");

    }

    setLoading(false);
  };

  return (
    <div
  className={`min-h-screen transition-all duration-300 ${
    theme === "dark" ? "dark bg-gray-900 text-white" : "bg-gray-100 text-black"
  }`}
>
      <Navbar />

      <UploadSection
        file={file}
        error={error}
        handleFileChange={handleFileChange}
        handleAnalyze={handleAnalyze}
      />

      {loading && <Loading />}

      {showResults && resumeData && (

        <div className="max-w-6xl mx-auto mt-12 px-4 pb-10">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <ScoreCard
              score={resumeData.score}
            />

            <ParsedDataCard
              name={resumeData.name}
              skillsCount={
                resumeData.skills.length
              }
            />

          </div>

          <SkillsCard
            skills={resumeData.skills}
          />

          <RecommendationsCard
            missingSkills={
              resumeData.missingSkills
            }
          />

        </div>
      )}

    </div>
  );
}

export default App;