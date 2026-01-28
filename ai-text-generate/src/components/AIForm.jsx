import axios from "axios";
import { useState } from "react";
export default function AIForm() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponse("");
    // Simulate API call
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/ai/generate", {
        prompt,
      });
      setResponse(res.data.data || "No content generated.");
    } catch (error) {
      console.error("Error generating content:", error);
      setResponse("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="w-full mx-auto max-w-3xl bg-slate-900 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-700">
      {/* <!-- Header --> */}
      <div className="p-8 text-center border-b border-slate-700">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 640 640"
            className="inline h-10 w-10 mr-2 mb-1 bg-gradient-to-r from-indigo-400 to-cyan-400"
          >
            <path d="M184 120C184 89.1 209.1 64 240 64L264 64C281.7 64 296 78.3 296 96L296 544C296 561.7 281.7 576 264 576L232 576C202.2 576 177.1 555.6 170 528C169.3 528 168.7 528 168 528C123.8 528 88 492.2 88 448C88 430 94 413.4 104 400C84.6 385.4 72 362.2 72 336C72 305.1 89.6 278.2 115.2 264.9C108.1 252.9 104 238.9 104 224C104 179.8 139.8 144 184 144L184 120zM456 120L456 144C500.2 144 536 179.8 536 224C536 239 531.9 253 524.8 264.9C550.5 278.2 568 305 568 336C568 362.2 555.4 385.4 536 400C546 413.4 552 430 552 448C552 492.2 516.2 528 472 528C471.3 528 470.7 528 470 528C462.9 555.6 437.8 576 408 576L376 576C358.3 576 344 561.7 344 544L344 96C344 78.3 358.3 64 376 64L400 64C430.9 64 456 89.1 456 120z" />
          </svg>
          AI Powered Content Generator
        </h1>
        <p className="mt-3 text-slate-400 text-sm md:text-base">
          Generate high-quality content instantly using the power of AI
        </p>
      </div>

      {/* <!-- Form --> */}
      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        {/* <!-- Prompt --> */}
        <div>
          <label className="block mb-2 text-sm font-medium text-slate-300 text-start">
            Describe What You Want
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows="4"
            placeholder="Write a short description or keywords for your content..."
            className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 
                text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 
                focus:ring-indigo-500 focus:border-indigo-500 transition"
          ></textarea>
        </div>

        {/* <!-- Generate Button --> */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-white 
                    bg-gradient-to-r from-indigo-600 to-cyan-500 
                    hover:from-indigo-500 hover:to-cyan-400 
                    shadow-lg shadow-indigo-900/40 
                    transform hover:-translate-y-0.5 transition-all duration-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            {loading ? "Generating..." : "Generate Content"}
          </button>
        </div>
      </form>
      {/* <!-- Response --> */}
      {response && (
        <div className="p-8 border-t border-slate-700">
          <h2 className="text-2xl font-bold mb-4 text-slate-200">
            Generated Content
          </h2>
          <div className="whitespace-pre-wrap text-slate-300">{response}</div>
        </div>
      )}
    </div>
  );
}
