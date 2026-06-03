import { useState } from "react";

const Jsonformatter = () => {

     const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const formatJson = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, 2));
      
    } catch {
      setOutput("Invalid JSON");
    }
  };
   return (
    <div className="p-4">
      <textarea
        className="w-full h-40 border p-2"
        placeholder="Paste JSON here..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button
        onClick={formatJson}
        className="bg-blue-500 text-white px-4 py-2 mt-2 rounded"
      >
        Format JSON
      </button>

      <pre className="bg-gray-100 p-4 mt-4 overflow-auto text-black">
        {output}
      </pre>
    </div>
  );
}

export default Jsonformatter