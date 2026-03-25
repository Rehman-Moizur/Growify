"use client";

import { useState, useRef, useEffect } from "react";
import { Upload, X, AlertCircle, Check, Settings, Loader2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getDiseaseInfo } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface BoundingBox {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  class: string;
  confidence: number;
  detection_id?: string;
}

export default function DetectPage() {
  const [activeCrop, setActiveCrop] = useState<"wheat" | "rice" | "corn">("wheat");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<BoundingBox[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [confidenceThreshold, setConfidenceThreshold] = useState(0.25);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  // Clear data when image changes
  const resetResults = () => {
    setResults([]);
    setError(null);
    if (canvasRef.current) {
        const ctx = canvasRef.current.getContext("2d");
        ctx?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      resetResults();
    }
  };

  const handleAnalyze = async () => {
    if (!imageFile) return;

    setLoading(true);
    setError(null);
    setResults([]);

    try {
      const formData = new FormData();
      formData.append("file", imageFile);
      formData.append("cropType", activeCrop);
      formData.append("confidence", (confidenceThreshold - 0.05).toString()); // Send slightly lower to API, filter locally

      const response = await fetch("/api/detect", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.details || "Analysis failed");
      }

      const data = await response.json();
      
      if (data.predictions) {
        // Filter by user threshold
        const validPredictions = data.predictions.filter((p: BoundingBox) => p.confidence >= confidenceThreshold);
        setResults(validPredictions);
        if (validPredictions.length === 0) {
            setError("No diseases detected above the confidence threshold.");
        }
      } else {
        setResults([]);
        setError("No predictions returned from model.");
      }

    } catch (err: unknown) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // Draw Boxes on Canvas
  useEffect(() => {
    if (!imageRef.current || !canvasRef.current || results.length === 0) return;

    const img = imageRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Match canvas to image display size
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let yOffset = 40;

    results.forEach((box) => {
        const info = getDiseaseInfo(box.class);
        
        ctx.strokeStyle = info.color;
        ctx.lineWidth = 4;
        
        // If we have coordinates, draw the box
        if (box.x !== undefined && box.y !== undefined && box.width !== undefined && box.height !== undefined) {
            // Calculate corner coordinates (x,y are center)
            const x = box.x - box.width / 2;
            const y = box.y - box.height / 2;

            ctx.strokeRect(x, y, box.width, box.height);

            // Label Background
            ctx.fillStyle = info.color;
            const text = `${info.label} (${Math.round(box.confidence * 100)}%)`;
            const textWidth = ctx.measureText(text).width + 10;
            ctx.fillRect(x, y - 24, textWidth, 24);

            // Label Text
            ctx.fillStyle = "#fff";
            ctx.font = "bold 16px Arial";
            ctx.fillText(text, x + 5, y - 6);
        } else {
            // Draw classification result at top-left list
            const text = `${info.label} (${Math.round(box.confidence * 100)}%)`;
            
            ctx.font = "bold 20px Arial";
            const textWidth = ctx.measureText(text).width + 20;
            
            // Background
            ctx.fillStyle = info.color;
            ctx.fillRect(10, yOffset - 24, textWidth, 32);
            
            // Text
            ctx.fillStyle = "#fff";
            ctx.fillText(text, 20, yOffset);
            
            yOffset += 40;
        }
    });

  }, [results, imagePreview]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full mb-20">
        <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Disease Analyzer</h1>
            <p className="text-gray-500">Upload a clear photo of the wheat leaf to identify diseases.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Left: Controls & Upload */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 lg:col-span-1 space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Select Crop Type</label>
                    <div className="grid grid-cols-3 gap-3 mb-6">
                        <button
                            onClick={() => { setActiveCrop("wheat"); resetResults(); }}
                            className={cn(
                                "py-3 rounded-xl font-bold transition-all border-2 text-sm",
                                activeCrop === "wheat" 
                                    ? "bg-green-50 border-green-500 text-green-700 shadow-sm" 
                                    : "bg-white border-gray-100 text-gray-500 hover:border-green-200 hover:bg-green-50/50"
                            )}
                        >
                            Wheat
                        </button>
                        <button
                            onClick={() => { setActiveCrop("rice"); resetResults(); }}
                            className={cn(
                                "py-3 rounded-xl font-bold transition-all border-2 text-sm",
                                activeCrop === "rice" 
                                    ? "bg-green-50 border-green-500 text-green-700 shadow-sm" 
                                    : "bg-white border-gray-100 text-gray-500 hover:border-green-200 hover:bg-green-50/50"
                            )}
                        >
                            Rice
                        </button>
                        <button
                            onClick={() => { setActiveCrop("corn"); resetResults(); }}
                            className={cn(
                                "py-3 rounded-xl font-bold transition-all border-2 text-sm",
                                activeCrop === "corn" 
                                    ? "bg-green-50 border-green-500 text-green-700 shadow-sm" 
                                    : "bg-white border-gray-100 text-gray-500 hover:border-green-200 hover:bg-green-50/50"
                            )}
                        >
                            Corn
                        </button>
                    </div>

                    <label className="block text-sm font-medium text-gray-700 mb-2">Upload Image</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-50 transition-colors relative cursor-pointer group">
                        <input 
                            type="file" 
                            accept="image/*" 
                            onChange={handleFileChange} 
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <div className="flex flex-col items-center justify-center space-y-2">
                            <div className="p-3 bg-green-100 rounded-full group-hover:scale-110 transition-transform">
                                <Upload className="h-6 w-6 text-green-600" />
                            </div>
                            <span className="text-gray-600 font-medium">Click to Upload</span>
                            <span className="text-xs text-gray-400">JPG, PNG (Max 10MB)</span>
                        </div>
                    </div>
                </div>

                {imageFile && (
                    <div className="bg-green-50 p-4 rounded-xl flex justify-between items-center border border-green-100">
                        <span className="text-sm text-green-800 truncate font-medium max-w-[200px]">{imageFile.name}</span>
                        <button onClick={() => { setImageFile(null); setImagePreview(null); resetResults(); }} className="text-red-500 hover:bg-red-100 p-1 rounded-full">
                            <X className="h-4 w-4" />
                        </button>
                    </div>
                )}

                <div>
                    <div className="flex justify-between items-center mb-2">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                            <Settings className="h-4 w-4" /> Confidence Threshold
                        </label>
                        <span className="text-xs font-bold bg-gray-100 px-2 py-1 rounded text-gray-600">{Math.round(confidenceThreshold * 100)}%</span>
                    </div>
                    <input 
                        type="range" 
                        min="0.1" 
                        max="0.9" 
                        step="0.05" 
                        value={confidenceThreshold}
                        onChange={(e) => setConfidenceThreshold(parseFloat(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                    />
                    <p className="text-xs text-gray-400 mt-1">Adjust if detections are missed or false positives appear.</p>
                </div>

                <button 
                    onClick={handleAnalyze} 
                    disabled={!imageFile || loading}
                    className={cn(
                        "w-full py-3 rounded-xl font-bold text-white shadow-lg transition-all flex items-center justify-center gap-2",
                        !imageFile || loading ? "bg-gray-300 cursor-not-allowed shadow-none" : "bg-green-600 hover:bg-green-700 hover:shadow-xl hover:-translate-y-0.5"
                    )}
                >
                    {loading ? <><Loader2 className="h-5 w-5 animate-spin" /> Analyzing...</> : "Analyze Image"}
                </button>

                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm border border-red-100 flex items-start gap-2">
                        <AlertCircle className="h-5 w-5 shrink-0" />
                        <span>{error}</span>
                    </div>
                )}
            </div>

            {/* Right: Preview & Results */}
            <div className="lg:col-span-2 space-y-6">
                
                {/* Image Preview Container */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden relative min-h-[400px] flex items-center justify-center bg-gray-50/50">
                    {imagePreview ? (
                        <div className="relative inline-block max-w-full max-h-[600px]">
                            {/* Original Image */}
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img 
                                ref={imageRef}
                                src={imagePreview} 
                                alt="Preview" 
                                className="block max-w-full max-h-[600px] w-auto h-auto object-contain"
                                onLoad={() => { 
                                    const img = imageRef.current;
                                    const canvas = canvasRef.current;
                                    if(img && canvas) {
                                        // Match resolution to natural size
                                        canvas.width = img.naturalWidth;
                                        canvas.height = img.naturalHeight;
                                    }
                                }}
                            />
                            {/* Overlay Canvas */}
                            <canvas 
                                ref={canvasRef}
                                className="absolute top-0 left-0 w-full h-full pointer-events-none"
                            />
                        </div>
                    ) : (
                        <div className="text-gray-300 flex flex-col items-center">
                            <Upload className="h-16 w-16 mb-4 opacity-20" />
                            <p>No image selected</p>
                        </div>
                    )}
                </div>

                {/* Results List */}
                {results.length > 0 && (
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <Check className="h-5 w-5 text-green-500" /> Analysis Results
                        </h3>
                        <div className="space-y-4">
                            {Array.from(new Set(results.map(r => r.class))).map((diseaseClass) => {
                                const info = getDiseaseInfo(diseaseClass);
                                const count = results.filter(r => r.class === diseaseClass).length;
                                const maxConf = Math.max(...results.filter(r => r.class === diseaseClass).map(r => r.confidence));

                                return (
                                    <div key={diseaseClass} className="border border-gray-100 rounded-xl p-0 overflow-hidden">
                                        <div className="p-4" style={{ backgroundColor: `${info.color}15`, borderLeft: `4px solid ${info.color}` }}>
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <h4 className="font-bold text-lg" style={{ color: info.color }}>{info.label}</h4>
                                                    <span className="text-xs font-semibold bg-white px-2 py-0.5 rounded border border-gray-200 text-gray-500">
                                                        {count} Detection{count > 1 ? 's' : ''} • Max Confidence: {Math.round(maxConf * 100)}%
                                                    </span>
                                                </div>
                                            </div>
                                            <p className="text-sm text-gray-700 mb-3">{info.description}</p>
                                            
                                            <div className="mt-4">
                                                <h5 className="font-semibold text-sm text-gray-900 mb-2 flex items-center gap-2">
                                                    💊 Recommended Treatment
                                                </h5>
                                                <ul className="list-disc list-inside text-sm text-gray-600 space-y-1 bg-white p-3 rounded-lg border border-gray-100">
                                                    {info.treatment.map((step, i) => (
                                                        <li key={i}>{step}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
