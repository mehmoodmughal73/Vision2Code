import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

const Home = () => {
  const { user } = useAuth();
  const [image, setImage] = useState(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!image) return alert("Please select an image first.");
    setLoading(true);
    const formData = new FormData();
    formData.append("image", image);

    try {
      const res = await axios.post("http://localhost:8000/generate-code/", formData);
      setResult(res.data.html_css_code);
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([result], { type: "text/html" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "generated_resume.html";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-[80vh] px-4 py-8 flex flex-col items-center">
      <h1 className="text-4xl font-bold mb-4">Vision2Code 👁️💻</h1>
      {user && (
        <p className="text-green-400 mb-4">Logged in as: {user.email}</p>
      )}

      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="mb-4"
      />

      <button
        onClick={handleUpload}
        className="bg-blue-600 px-6 py-2 rounded hover:bg-blue-700 mb-6"
        disabled={loading}
      >
        {loading ? "Processing..." : "Generate Code"}
      </button>

      {result && (
        <div className="grid md:grid-cols-2 gap-6 w-full max-w-6xl">
          {/* Code Block */}
          <div className="bg-white/5 p-4 rounded-lg">
            <h2 className="text-xl font-semibold mb-2">Generated Code:</h2>
            <textarea
              rows={20}
              value={result}
              readOnly
              className="w-full p-2 bg-black text-green-400 font-mono rounded"
            />
            <button
              onClick={handleDownload}
              className="mt-4 w-full bg-green-600 py-2 rounded hover:bg-green-700"
            >
              Download as .html
            </button>
          </div>

          {/* Live Preview */}
          <div className="bg-white rounded shadow overflow-hidden">
            <iframe
              title="Live Preview"
              srcDoc={result}
              className="w-full h-[500px] border-none"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
