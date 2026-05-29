import { useState } from "react";
import axios from "axios";

const SymptomChecker = () => {
  const [symptoms, setSymptoms] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const handleCheck = async () => {
    if (!symptoms.trim()) return;

    try {
      setLoading(true);
      setResult("");

      const { data } = await axios.post(
        import.meta.env.VITE_BACKEND_URL + "/api/ai/symptom-checker",
        { symptoms }
      );

      if (data.success) {
        setResult(data.reply);
      } else {
        setResult("Something went wrong. Please try again.");
      }

    } catch (error) {
      console.log(error);
      setResult("Server error. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-5">

      {/* TITLE */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          🧠 AI Symptom Checker
        </h1>
        <p className="text-sm text-gray-500">
          Get basic health guidance (not medical diagnosis)
        </p>
      </div>

      {/* INPUT */}
      <textarea
        value={symptoms}
        onChange={(e) => setSymptoms(e.target.value)}
        placeholder="e.g. fever, headache, cough..."
        className="w-full border border-gray-300 rounded-xl p-3 h-28 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* BUTTON */}
      <button
        onClick={handleCheck}
        disabled={loading}
        className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold transition ${
          loading
            ? "bg-blue-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
        } text-white`}
      >
        {loading ? (
          <>
            <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
            Checking...
          </>
        ) : (
          "Check Symptoms"
        )}
      </button>

      {/* RESULT BOX */}
      {result && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-sm text-gray-700 max-h-96 overflow-y-auto whitespace-pre-line leading-relaxed">

          {result}

        </div>
      )}

    </div>
  );
};

export default SymptomChecker;