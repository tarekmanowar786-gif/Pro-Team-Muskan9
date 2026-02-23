
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { X, Download, Loader2, Image as ImageIcon, Sparkles } from 'lucide-react';

interface ImageGeneratorModalProps {
  onClose: () => void;
  initialPrompt?: string;
}

const ImageGeneratorModal: React.FC<ImageGeneratorModalProps> = ({ onClose, initialPrompt = '' }) => {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateImage = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              text: prompt,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1",
          },
        },
      });

      let imageUrl = null;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          const base64EncodeString = part.inlineData.data;
          imageUrl = `data:image/png;base64,${base64EncodeString}`;
          break;
        }
      }

      if (imageUrl) {
        setGeneratedImage(imageUrl);
      } else {
        throw new Error("No image was generated in the response.");
      }
    } catch (err: any) {
      console.error("Generation error:", err);
      setError(err.message || "Failed to generate image. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `generated-asset-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row h-[90vh] md:h-auto max-h-[800px]">
        {/* Left Side: Controls */}
        <div className="w-full md:w-1/3 p-8 border-r border-gray-100 flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-indigo-100 rounded-lg">
                <Sparkles className="w-5 h-5 text-indigo-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">AI Generator</h2>
            </div>
            <button onClick={onClose} className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors">
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          <div className="flex-grow space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wider">
                Prompt
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the image you want to create..."
                className="w-full h-40 p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none text-gray-800 placeholder:text-gray-400"
              />
            </div>

            <button
              onClick={generateImage}
              disabled={isGenerating || !prompt.trim()}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-bold rounded-2xl shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 group"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <ImageIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Generate Asset
                </>
              )}
            </button>

            {error && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm">
                {error}
              </div>
            )}
          </div>

          <div className="mt-auto pt-6 text-xs text-gray-400 text-center">
            Powered by Gemini 2.5 Flash
          </div>
        </div>

        {/* Right Side: Preview */}
        <div className="w-full md:w-2/3 bg-gray-50 p-8 flex flex-col relative">
          <button 
            onClick={onClose} 
            className="hidden md:block absolute top-6 right-6 p-2 hover:bg-white rounded-full shadow-sm transition-all z-10"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>

          <div className="flex-grow flex items-center justify-center">
            {generatedImage ? (
              <div className="relative group w-full h-full flex items-center justify-center">
                <img
                  src={generatedImage}
                  alt="Generated Asset"
                  className="max-w-full max-h-full rounded-2xl shadow-2xl object-contain"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl flex items-center justify-center gap-4">
                  <button
                    onClick={handleDownload}
                    className="p-4 bg-white rounded-full hover:scale-110 transition-transform shadow-xl flex items-center gap-2 font-bold text-gray-900"
                  >
                    <Download className="w-6 h-6" />
                    Download
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-white rounded-3xl shadow-sm flex items-center justify-center mx-auto">
                  <ImageIcon className="w-10 h-10 text-gray-300" />
                </div>
                <div className="space-y-1">
                  <p className="text-gray-900 font-semibold">Ready to Create</p>
                  <p className="text-gray-500 text-sm max-w-[240px]">
                    Enter a prompt on the left to generate your unique creative asset.
                  </p>
                </div>
              </div>
            )}
          </div>

          {generatedImage && (
            <div className="mt-6 flex justify-center">
              <p className="text-xs text-gray-400 italic">
                Tip: You can refine your prompt and generate again for better results.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageGeneratorModal;
