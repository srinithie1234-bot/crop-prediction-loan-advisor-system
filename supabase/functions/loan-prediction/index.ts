import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface LoanPredictionRequest {
  income: number;
  creditScore: number;
  loanAmount: number;
  landSize: number;
  loanTenure?: number;
}

interface LoanPredictionResult {
  approvalStatus: "approved" | "rejected" | "conditional";
  emiAmount: number;
  riskLevel: "low" | "medium" | "high";
  interestRate: number;
  totalAmount: number;
  totalInterest: number;
  recommendations: string[];
  loanTenureMonths: number;
}

function predictLoan(input: LoanPredictionRequest): LoanPredictionResult {
  const { income, creditScore, loanAmount, landSize, loanTenure = 60 } = input;

  let riskScore = 0;
  let baseInterestRate = 8.5;

  if (creditScore >= 750) {
    riskScore += 40;
    baseInterestRate = 7.5;
  } else if (creditScore >= 700) {
    riskScore += 30;
    baseInterestRate = 8.5;
  } else if (creditScore >= 650) {
    riskScore += 20;
    baseInterestRate = 9.5;
  } else if (creditScore >= 600) {
    riskScore += 10;
    baseInterestRate = 11;
  } else {
    riskScore += 5;
    baseInterestRate = 13;
  }

  const loanToIncomeRatio = loanAmount / (income * 12);
  if (loanToIncomeRatio <= 2) {
    riskScore += 30;
  } else if (loanToIncomeRatio <= 3) {
    riskScore += 20;
  } else if (loanToIncomeRatio <= 4) {
    riskScore += 10;
  } else {
    riskScore += 5;
  }

  const collateralValue = landSize * 500000;
  const loanToValueRatio = loanAmount / collateralValue;
  if (loanToValueRatio <= 0.5) {
    riskScore += 20;
  } else if (loanToValueRatio <= 0.7) {
    riskScore += 15;
  } else if (loanToValueRatio <= 0.8) {
    riskScore += 10;
  } else {
    riskScore += 5;
  }

  const monthlyIncome = income;
  const emiToIncomeRatio = 0.4;
  const maxEMI = monthlyIncome * emiToIncomeRatio;

  if ((loanAmount / monthlyIncome) <= 50) {
    riskScore += 10;
  }

  let approvalStatus: "approved" | "rejected" | "conditional";
  let riskLevel: "low" | "medium" | "high";
  let finalInterestRate = baseInterestRate;

  if (riskScore >= 80) {
    approvalStatus = "approved";
    riskLevel = "low";
  } else if (riskScore >= 60) {
    approvalStatus = "approved";
    riskLevel = "medium";
    finalInterestRate += 0.5;
  } else if (riskScore >= 40) {
    approvalStatus = "conditional";
    riskLevel = "medium";
    finalInterestRate += 1;
  } else if (riskScore >= 25) {
    approvalStatus = "conditional";
    riskLevel = "high";
    finalInterestRate += 2;
  } else {
    approvalStatus = "rejected";
    riskLevel = "high";
    finalInterestRate += 3;
  }

  const monthlyRate = finalInterestRate / 12 / 100;
  const emiAmount =
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, loanTenure)) /
    (Math.pow(1 + monthlyRate, loanTenure) - 1);

  const totalAmount = emiAmount * loanTenure;
  const totalInterest = totalAmount - loanAmount;

  const recommendations: string[] = [];

  if (creditScore < 700) {
    recommendations.push("Improve your credit score to get better interest rates");
  }

  if (emiAmount > maxEMI) {
    recommendations.push(
      `Consider increasing loan tenure or reducing loan amount. Recommended EMI: ₹${Math.round(maxEMI)}`
    );
  }

  if (loanToValueRatio > 0.7) {
    recommendations.push("High loan-to-value ratio. Consider providing additional collateral");
  }

  if (loanToIncomeRatio > 3) {
    recommendations.push("Loan amount is high relative to income. Consider a co-applicant");
  }

  if (approvalStatus === "conditional") {
    recommendations.push("Conditional approval: May require additional documentation or guarantor");
  }

  if (approvalStatus === "approved" && riskLevel === "low") {
    recommendations.push("Excellent! You qualify for preferential interest rates");
  }

  if (landSize > 5) {
    recommendations.push("Large land holdings improve your loan eligibility");
  }

  return {
    approvalStatus,
    emiAmount: Math.round(emiAmount),
    riskLevel,
    interestRate: Math.round(finalInterestRate * 100) / 100,
    totalAmount: Math.round(totalAmount),
    totalInterest: Math.round(totalInterest),
    recommendations,
    loanTenureMonths: loanTenure,
  };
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

    const requestData: LoanPredictionRequest = await req.json();

    const prediction = predictLoan(requestData);

    await supabaseClient.from("loan_predictions").insert({
      user_id: user.id,
      income: requestData.income,
      credit_score: requestData.creditScore,
      loan_amount: requestData.loanAmount,
      land_size: requestData.landSize,
      approval_status: prediction.approvalStatus,
      emi_amount: prediction.emiAmount,
      risk_level: prediction.riskLevel,
      interest_rate: prediction.interestRate,
      loan_tenure_months: prediction.loanTenureMonths,
    });

    return new Response(
      JSON.stringify({
        success: true,
        prediction,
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
