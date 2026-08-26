export interface Env {
  sse_enquiries: D1Database;
  ASSETS: Fetcher;
}

type EnquiryPayload = {
  fullName: string;
  email: string;
  company?: string;
  service: string;
  budget?: string;
  timeline?: string;
  message: string;
};

function json(data: unknown, status = 200): Response {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store"
    }
  });
}

function generateEnquiryId(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = crypto.randomUUID()
    .replace(/-/g, "")
    .slice(0, 8)
    .toUpperCase();

  return `SSE-${timestamp}-${random}`;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function clean(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

async function handleCreateEnquiry(
  request: Request,
  env: Env
): Promise<Response> {
  if (request.method !== "POST") {
    return json(
      {
        success: false,
        error: "Method not allowed"
      },
      405
    );
  }

  let body: EnquiryPayload;

  try {
    body = await request.json();
  } catch {
    return json(
      {
        success: false,
        error: "Invalid JSON request body"
      },
      400
    );
  }

  const fullName = clean(body.fullName);
  const email = clean(body.email).toLowerCase();
  const company = clean(body.company);
  const service = clean(body.service);
  const budget = clean(body.budget);
  const timeline = clean(body.timeline);
  const message = clean(body.message);

  if (!fullName) {
    return json(
      {
        success: false,
        error: "Full name is required"
      },
      400
    );
  }

  if (!email || !isValidEmail(email)) {
    return json(
      {
        success: false,
        error: "A valid email address is required"
      },
      400
    );
  }

  if (!service) {
    return json(
      {
        success: false,
        error: "Service is required"
      },
      400
    );
  }

  if (!message) {
    return json(
      {
        success: false,
        error: "Project details are required"
      },
      400
    );
  }

  if (fullName.length > 120) {
    return json(
      {
        success: false,
        error: "Full name is too long"
      },
      400
    );
  }

  if (email.length > 254) {
    return json(
      {
        success: false,
        error: "Email address is too long"
      },
      400
    );
  }

  if (company.length > 200) {
    return json(
      {
        success: false,
        error: "Company name is too long"
      },
      400
    );
  }

  if (message.length > 5000) {
    return json(
      {
        success: false,
        error: "Project details are too long"
      },
      400
    );
  }

  const enquiryId = generateEnquiryId();

  try {
    await env.sse_enquiries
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
          status
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'new')
        `
      )
      .bind(
        enquiryId,
        fullName,
        email,
        company || null,
        service,
        budget || null,
        timeline || null,
        message
      )
      .run();

    return json(
      {
        success: true,
        message: "Enquiry submitted successfully",
        enquiryId
      },
      201
    );
  } catch (error) {
    console.error("D1 enquiry insert failed:", error);

    return json(
      {
        success: false,
        error: "Unable to save enquiry"
      },
      500
    );
  }
}

export default {
  async fetch(
    request: Request,
    env: Env
  ): Promise<Response> {
    const url = new URL(request.url);

    /*
     * Health check
     */
    if (url.pathname === "/api/health") {
      return json({
        success: true,
        service: "SSE Enquiry API",
        database: "connected",
        timestamp: new Date().toISOString()
      });
    }

    /*
     * Create enquiry
     */
    if (url.pathname === "/api/enquiries") {
      return handleCreateEnquiry(request, env);
    }

    /*
     * API 404
     */
    if (url.pathname.startsWith("/api/")) {
      return json(
        {
          success: false,
          error: "API endpoint not found"
        },
        404
      );
    }

    /*
     * React SPA
     */
    return env.ASSETS.fetch(request);
  }
};