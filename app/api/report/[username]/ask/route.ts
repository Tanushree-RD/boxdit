import { NextResponse } from "next/server";
import { answerProfileQuestion, isGroqConfigured } from "@/lib/ai/groq";
import { ProfileFetchError, ProfileNotFoundError } from "@/lib/scraper";
import { getProfileReport } from "@/lib/services/profileReport";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface AskBody {
  question?: unknown;
  history?: unknown;
}

export async function POST(
  request: Request,
  context: { params: Promise<{ username: string }> }
) {
  if (!isGroqConfigured()) {
    return NextResponse.json(
      { error: "GROQ_API_KEY is not configured on the server." },
      { status: 503 }
    );
  }

  let body: AskBody;
  try {
    body = (await request.json()) as AskBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const question =
    typeof body.question === "string" ? body.question.trim() : "";
  if (!question) {
    return NextResponse.json(
      { error: "Please enter a question." },
      { status: 400 }
    );
  }
  if (question.length > 500) {
    return NextResponse.json(
      { error: "Question must be 500 characters or fewer." },
      { status: 400 }
    );
  }

  const history = Array.isArray(body.history)
    ? body.history
        .filter(
          (item): item is { role: "user" | "assistant"; text: string } =>
            Boolean(item) &&
            typeof item === "object" &&
            (item.role === "user" || item.role === "assistant") &&
            typeof item.text === "string"
        )
        .slice(-4)
    : [];

  try {
    const { username } = await context.params;
    const decodedUsername = decodeURIComponent(username.trim());
    const report = await getProfileReport(decodedUsername);
    const result = await answerProfileQuestion({
      profile: report.profile,
      analytics: report.analytics,
      question,
      history,
    });

    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof ProfileNotFoundError) {
      return NextResponse.json(
        { error: "Profile not found on Letterboxd." },
        { status: 404 }
      );
    }
    if (error instanceof ProfileFetchError) {
      return NextResponse.json(
        { error: "Could not load Letterboxd profile data." },
        { status: 502 }
      );
    }
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Could not generate an answer right now.",
      },
      { status: 500 }
    );
  }
}
