interface Env {
  DB: D1Database;
}

interface EnquiryPayload {
  fullName?: string;
  email?: string;
  company?: string;
  service?: string;
  budget?: string;
  timeline?: string;
  message?: string;
}

const ALLOWED_SERVICES = [
  "ai-automation",
  "enterprise-saas",
  "custom-software",
  "ai-agents",
  "digital-transformation",
];

const ALLOWED_BUDGETS = [
  "$5k - $10k",
  "$10k - $25k",
  "$25k - $50k",
  "$50k - $100k",
  "$100k+",
];

const ALLOWED_TIMELINES = [
  "< 1 Month",
  "1-3 Months",
  "3-6 Months",
  "6+ Months",
];

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_COMPANY_LENGTH = 150;
const MAX_MESSAGE_LENGTH = 5000;

function jsonResponse(
  data: Record<string, unknown>,
  status = 200
): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") {
    return "";
  }

  return value
    .trim()
    .replace(/\u0000/g, "")
    .slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isAllowedValue(
  value: string,
  allowedValues: string[]
): boolean {
  return allowedValues.includes(value);
}

export const onRequestOptions = async (): Promise<Response> => {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
};

export const onRequestPost: PagesFunction<Env> = async (
  context
): Promise<Response> => {
  try {
    const contentType =
      context.request.headers.get("content-type") || "";

    if (!contentType.includes("application/json")) {
      return jsonResponse(
        {
          success: false,
          message: "Request must use application/json.",
        },
        415
      );
    }

    const body =
      (await context.request.json()) as EnquiryPayload;

    const fullName = cleanText(
      body.fullName,
      MAX_NAME_LENGTH
    );

    const email = cleanText(
      body.email,
      MAX_EMAIL_LENGTH
    ).toLowerCase();

    const company = cleanText(
      body.company,
      MAX_COMPANY_LENGTH
    );

    const service = cleanText(
      body.service,
      100
    );

    const budget = cleanText(
      body.budget,
      50
    );

    const timeline = cleanText(
      body.timeline,
      50
    );

    const message = cleanText(
      body.message,
      MAX_MESSAGE_LENGTH
    );

    /*
     * Required fields
     */

    if (!fullName) {
      return jsonResponse(
        {
          success: false,
          message: "Full name is required.",
        },
        400
      );
    }

    if (!email || !isValidEmail(email)) {
      return jsonResponse(
        {
          success: false,
          message: "Please provide a valid email address.",
        },
        400
      );
    }

    if (!service) {
      return jsonResponse(
        {
          success: false,
          message: "Please select a service.",
        },
        400
      );
    }

    if (!message) {
      return jsonResponse(
        {
          success: false,
          message: "Project details are required.",
        },
        400
      );
    }

    /*
     * Validate controlled values
     */

    if (
      !isAllowedValue(
        service,
        ALLOWED_SERVICES
      )
    ) {
      return jsonResponse(
        {
          success: false,
          message: "Invalid service selected.",
        },
        400
      );
    }

    if (
      budget &&
      !isAllowedValue(
        budget,
        ALLOWED_BUDGETS
      )
    ) {
      return jsonResponse(
        {
          success: false,
          message: "Invalid budget selected.",
        },
        400
      );
    }

    if (
      timeline &&
      !isAllowedValue(
        timeline,
        ALLOWED_TIMELINES
      )
    ) {
      return jsonResponse(
        {
          success: false,
          message: "Invalid timeline selected.",
        },
        400
      );
    }

    /*
     * Basic duplicate protection.
     *
     * Prevents the exact same email + message
     * from being submitted repeatedly within 5 minutes.
     */

    const duplicate = await context.env.DB
      .prepare(
        `
        SELECT id
        FROM enquiries
        WHERE email = ?
          AND message = ?
          AND created_at >= datetime('now', '-5 minutes')
        LIMIT 1
        `
      )
      .bind(email, message)
      .first();

    if (duplicate) {
      return jsonResponse(
        {
          success: false,
          message:
            "This enquiry was already submitted recently.",
        },
        429
      );
    }

    /*
     * Generate enquiry ID.
     */

    const enquiryId =
      `SSE-${Date.now()}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;

    /*
     * Save enquiry.
     */

    await context.env.DB
      .prepare(
        `
        INSERT INTO enquiries (
          enquiry_id,
          full_name,
          email,
          company,
          service,
          budget,
          timeline,
          message,
          status,
          created_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'new', datetime('now'))
        `
      )
      .bind(
        enquiryId,
        fullName,
        email,
        company,
        service,
        budget,
        timeline,
        message
      )
      .run();

    return jsonResponse({
      success: true,
      message:
        "Your enquiry has been submitted successfully.",
      enquiryId,
    });
  } catch (error) {
    console.error(
      "ENQUIRY_SUBMISSION_ERROR",
      error
    );

    return jsonResponse(
      {
        success: false,
        message:
          "Unable to submit your enquiry right now. Please try again later.",
      },
      500
    );
  }
};