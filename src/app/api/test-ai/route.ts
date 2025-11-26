import { NextResponse } from "next/server";
import { getGitHubModelsService } from "@/lib/services/github-models.services";

export async function GET() {
  try {
    console.log("🧪 Starting GitHub Models Service test...");

    const service = getGitHubModelsService();

    const result = await service.generateMicroblogContent(
      "The future of web development",
      "technical",
      "React, TypeScript, AI"
    );

    console.log("✅ Test successful:", result);

    return NextResponse.json({
      success: true,
      data: result,
      message: "Test executed successfully!",
    });
  } catch (error) {
    console.error("❌ Test failed:", error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
        message: "Test failed",
      },
      { status: 500 }
    );
  }
}
