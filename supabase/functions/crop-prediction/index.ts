import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface CropPredictionRequest {
  landSize: number;
  soilType: string;
  temperature: number;
  humidity: number;
  rainfall: number;
  location: string;
}

interface CropRecommendation {
  crop: string;
  confidence: number;
  suitability: string;
  expectedYield: string;
  season: string;
  waterRequirement: string;
  profitability: string;
}

function predictCrops(input: CropPredictionRequest): CropRecommendation[] {
  const crops: CropRecommendation[] = [];

  const soilLower = input.soilType.toLowerCase();
  const temp = input.temperature;
  const humid = input.humidity;
  const rain = input.rainfall;

  const cropDatabase = [
    {
      name: "Rice",
      soilTypes: ["clay", "loamy", "alluvial"],
      tempRange: [20, 37],
      humidityRange: [70, 95],
      rainfallRange: [1000, 2500],
      waterReq: "High",
      season: "Kharif (Monsoon)",
    },
    {
      name: "Wheat",
      soilTypes: ["loamy", "clay", "sandy loam"],
      tempRange: [12, 25],
      humidityRange: [50, 70],
      rainfallRange: [300, 1000],
      waterReq: "Medium",
      season: "Rabi (Winter)",
    },
    {
      name: "Cotton",
      soilTypes: ["black", "clay", "loamy"],
      tempRange: [21, 30],
      humidityRange: [60, 80],
      rainfallRange: [500, 1000],
      waterReq: "Medium-High",
      season: "Kharif",
    },
    {
      name: "Maize",
      soilTypes: ["loamy", "sandy loam", "alluvial"],
      tempRange: [21, 27],
      humidityRange: [60, 80],
      rainfallRange: [500, 800],
      waterReq: "Medium",
      season: "Kharif & Rabi",
    },
    {
      name: "Sugarcane",
      soilTypes: ["loamy", "clay", "alluvial"],
      tempRange: [21, 27],
      humidityRange: [70, 90],
      rainfallRange: [750, 1500],
      waterReq: "Very High",
      season: "Year-round",
    },
    {
      name: "Groundnut",
      soilTypes: ["sandy", "sandy loam", "red"],
      tempRange: [20, 30],
      humidityRange: [50, 70],
      rainfallRange: [500, 1250],
      waterReq: "Low-Medium",
      season: "Kharif",
    },
    {
      name: "Soybean",
      soilTypes: ["loamy", "black", "red"],
      tempRange: [20, 30],
      humidityRange: [60, 80],
      rainfallRange: [450, 700],
      waterReq: "Medium",
      season: "Kharif",
    },
    {
      name: "Potato",
      soilTypes: ["sandy loam", "loamy", "alluvial"],
      tempRange: [15, 25],
      humidityRange: [70, 90],
      rainfallRange: [500, 700],
      waterReq: "Medium",
      season: "Rabi",
    },
    {
      name: "Tomato",
      soilTypes: ["loamy", "sandy loam", "red"],
      tempRange: [18, 27],
      humidityRange: [60, 80],
      rainfallRange: [400, 600],
      waterReq: "Medium",
      season: "Year-round",
    },
    {
      name: "Onion",
      soilTypes: ["loamy", "sandy loam", "alluvial"],
      tempRange: [13, 24],
      humidityRange: [60, 70],
      rainfallRange: [300, 500],
      waterReq: "Low-Medium",
      season: "Rabi",
    },
    {
      name: "Chickpea",
      soilTypes: ["loamy", "black", "clay"],
      tempRange: [20, 30],
      humidityRange: [50, 70],
      rainfallRange: [400, 800],
      waterReq: "Low",
      season: "Rabi",
    },
    {
      name: "Sunflower",
      soilTypes: ["loamy", "sandy loam", "alluvial"],
      tempRange: [20, 30],
      humidityRange: [50, 70],
      rainfallRange: [400, 600],
      waterReq: "Low-Medium",
      season: "Kharif & Rabi",
    },
    {
      name: "Banana",
      soilTypes: ["loamy", "alluvial", "clay"],
      tempRange: [15, 35],
      humidityRange: [75, 95],
      rainfallRange: [1000, 2500],
      waterReq: "Very High",
      season: "Year-round",
    },
    {
      name: "Mango",
      soilTypes: ["loamy", "alluvial", "red"],
      tempRange: [24, 30],
      humidityRange: [50, 70],
      rainfallRange: [750, 2500],
      waterReq: "Medium",
      season: "Year-round",
    },
    {
      name: "Tea",
      soilTypes: ["loamy", "acidic", "red"],
      tempRange: [20, 30],
      humidityRange: [70, 90],
      rainfallRange: [1500, 2500],
      waterReq: "High",
      season: "Year-round",
    },
    {
      name: "Coffee",
      soilTypes: ["loamy", "red", "volcanic"],
      tempRange: [15, 28],
      humidityRange: [70, 85],
      rainfallRange: [1500, 2500],
      waterReq: "High",
      season: "Year-round",
    },
  ];

  for (const crop of cropDatabase) {
    let score = 0;
    let maxScore = 4;

    if (crop.soilTypes.some(soil => soilLower.includes(soil))) {
      score += 1;
    }

    if (temp >= crop.tempRange[0] && temp <= crop.tempRange[1]) {
      score += 1;
    } else {
      const tempDiff = Math.min(
        Math.abs(temp - crop.tempRange[0]),
        Math.abs(temp - crop.tempRange[1])
      );
      score += Math.max(0, 1 - tempDiff / 10);
    }

    if (humid >= crop.humidityRange[0] && humid <= crop.humidityRange[1]) {
      score += 1;
    } else {
      const humidDiff = Math.min(
        Math.abs(humid - crop.humidityRange[0]),
        Math.abs(humid - crop.humidityRange[1])
      );
      score += Math.max(0, 1 - humidDiff / 20);
    }

    if (rain >= crop.rainfallRange[0] && rain <= crop.rainfallRange[1]) {
      score += 1;
    } else {
      const rainDiff = Math.min(
        Math.abs(rain - crop.rainfallRange[0]),
        Math.abs(rain - crop.rainfallRange[1])
      );
      score += Math.max(0, 1 - rainDiff / 500);
    }

    const confidence = (score / maxScore) * 100;

    if (confidence >= 40) {
      let suitability = "Low";
      let profitability = "Moderate";

      if (confidence >= 80) {
        suitability = "Excellent";
        profitability = "High";
      } else if (confidence >= 65) {
        suitability = "Good";
        profitability = "Good";
      } else if (confidence >= 50) {
        suitability = "Moderate";
        profitability = "Moderate";
      }

      const yieldPerAcre = Math.round((confidence / 100) * Math.random() * 20 + 15);

      crops.push({
        crop: crop.name,
        confidence: Math.round(confidence),
        suitability,
        expectedYield: `${yieldPerAcre}-${yieldPerAcre + 5} quintals/acre`,
        season: crop.season,
        waterRequirement: crop.waterReq,
        profitability,
      });
    }
  }

  crops.sort((a, b) => b.confidence - a.confidence);

  return crops.slice(0, 8);
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      throw new Error("Missing authorization header");
    }

    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? "",
      {
        global: {
          headers: { Authorization: authHeader },
        },
      }
    );

    const {
      data: { user },
      error: userError,
    } = await supabaseClient.auth.getUser();

    if (userError || !user) {
      throw new Error("Unauthorized");
    }

    const requestData: CropPredictionRequest = await req.json();

    const predictions = predictCrops(requestData);

    await supabaseClient.from("crop_predictions").insert({
      user_id: user.id,
      land_size: requestData.landSize,
      soil_type: requestData.soilType,
      temperature: requestData.temperature,
      humidity: requestData.humidity,
      rainfall: requestData.rainfall,
      location: requestData.location,
      predicted_crops: predictions,
    });

    return new Response(
      JSON.stringify({
        success: true,
        predictions,
        message: `Found ${predictions.length} suitable crops for your conditions`,
      }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message,
      }),
      {
        status: 400,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});
