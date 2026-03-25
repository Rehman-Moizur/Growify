import { NextRequest, NextResponse } from 'next/server';

const API_KEY = process.env.ROBOFLOW_API_KEY;

// Models
const WHEAT_MODEL_ID = "wheat-plant-diseases-tymqc/6";
const RICE_MODEL_ID = "rice-disease-sg9l2/1";
const CORN_MODEL_ID = "corn-disease-hg92o/1";

export async function POST(req: NextRequest) {
  if (!API_KEY) {
    return NextResponse.json(
      { error: "Server configuration error: Missing API Key" },
      { status: 500 }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const cropType = formData.get("cropType") || "wheat"; // Default to wheat
    const confidence = formData.get("confidence") || "0.2";

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }
    
    // Select Model
    let modelId = WHEAT_MODEL_ID;
    if (cropType === "rice") modelId = RICE_MODEL_ID;
    if (cropType === "corn") modelId = CORN_MODEL_ID;
    
    // Roboflow Detection API
    const BASE_URL = `https://detect.roboflow.com/${modelId}`;
    const roboflowUrl = new URL(BASE_URL);
    
    roboflowUrl.searchParams.append("api_key", API_KEY);
    roboflowUrl.searchParams.append("confidence", confidence.toString());
    roboflowUrl.searchParams.append("overlap", "0.5");
    
    // Reconstruct FormData for the upstream request
    const upstreamFormData = new FormData();
    upstreamFormData.append("file", file);

    const response = await fetch(roboflowUrl.toString(), {
      method: "POST",
      body: upstreamFormData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        { error: `Roboflow API Error: ${response.status}`, details: errorText },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);

  } catch (error) {
    console.error("API Route Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
