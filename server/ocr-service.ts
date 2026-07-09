import { invokeLLM } from "./_core/llm";

export interface PaymentExtractionResult {
  amount: string | null;
  date: string | null;
  confidence: number;
  rawText: string;
  notes: string;
}

export interface PaymentValidation {
  amountMatch: boolean;
  dateMatch: boolean;
  amountDifference: number | null;
  dateDifference: number | null;
  validationStatus: "match" | "mismatch" | "partial_match";
  validationNotes: string;
}

/**
 * Extract payment details from uploaded proof using vision AI
 * Supports PDF and image files
 */
export async function extractPaymentFromProof(
  proofUrl: string,
  mimeType: string
): Promise<PaymentExtractionResult> {
  try {
    // Prepare content based on file type
    const content: any[] = [
      {
        type: "text",
        text: `You are an OCR specialist for financial documents. Extract the following information from this payment proof:
1. Payment amount (numerical value, e.g., "1250.50")
2. Payment date (in YYYY-MM-DD format, e.g., "2026-07-09")

Return the extracted information as JSON with fields: amount, date, confidence (0-1), rawText (any text you see), notes (any observations or issues).

If you cannot find a field, set it to null. Confidence should reflect how certain you are about the extraction (1.0 = very confident, 0.5 = moderate confidence, 0.0 = not found).`,
      },
    ];

    // Add file reference based on type
    if (mimeType === "application/pdf") {
      content.push({
        type: "file_url",
        file_url: {
          url: proofUrl,
          mime_type: "application/pdf",
        },
      });
    } else if (mimeType.startsWith("image/")) {
      content.push({
        type: "image_url",
        image_url: {
          url: proofUrl,
          detail: "high",
        },
      });
    } else {
      throw new Error(`Unsupported file type for OCR: ${mimeType}`);
    }

    // Call vision LLM with structured output
    const response = await invokeLLM({
      messages: [
        {
          role: "user",
          content: content,
        },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "payment_extraction",
          strict: true,
          schema: {
            type: "object",
            properties: {
              amount: {
                type: ["string", "null"],
                description: "Extracted payment amount as string (e.g., '1250.50')",
              },
              date: {
                type: ["string", "null"],
                description: "Extracted payment date in YYYY-MM-DD format",
              },
              confidence: {
                type: "number",
                description: "Confidence score from 0 to 1",
                minimum: 0,
                maximum: 1,
              },
              rawText: {
                type: "string",
                description: "Raw text extracted from the document",
              },
              notes: {
                type: "string",
                description: "Any observations or issues during extraction",
              },
            },
            required: ["amount", "date", "confidence", "rawText", "notes"],
            additionalProperties: false,
          },
        },
      },
    });

    // Parse response
    const content_text = response.choices[0]?.message?.content;
    if (!content_text || typeof content_text !== "string") {
      throw new Error("No response from LLM");
    }

    const result = JSON.parse(content_text);
    return {
      amount: result.amount,
      date: result.date,
      confidence: result.confidence,
      rawText: result.rawText,
      notes: result.notes,
    };
  } catch (error) {
    console.error("OCR extraction error:", error);
    throw error;
  }
}

/**
 * Validate extracted payment details against order details
 */
export function validatePaymentExtraction(
  extractedAmount: string | null,
  extractedDate: string | null,
  orderAmount: string,
  orderCreatedDate: string,
  tolerance: number = 0.01 // 1% tolerance
): PaymentValidation {
  const notes: string[] = [];
  let amountMatch = false;
  let dateMatch = false;
  let amountDifference: number | null = null;
  let dateDifference: number | null = null;

  // Validate amount
  if (extractedAmount) {
    try {
      const extracted = parseFloat(extractedAmount);
      const order = parseFloat(orderAmount);
      amountDifference = Math.abs(extracted - order);
      const percentDifference = amountDifference / order;

      if (percentDifference <= tolerance) {
        amountMatch = true;
        notes.push(`Amount matches within ${(tolerance * 100).toFixed(1)}% tolerance`);
      } else {
        notes.push(
          `Amount mismatch: extracted R${extracted.toFixed(2)} vs order R${order.toFixed(2)} (difference: R${amountDifference.toFixed(2)})`
        );
      }
    } catch (e) {
      notes.push("Could not parse extracted amount");
    }
  } else {
    notes.push("No amount extracted from proof");
  }

  // Validate date
  if (extractedDate) {
    try {
      const extracted = new Date(extractedDate);
      const orderDate = new Date(orderCreatedDate);
      const daysDifference = Math.floor(
        (extracted.getTime() - orderDate.getTime()) / (1000 * 60 * 60 * 24)
      );

      // Payment should be within 30 days of order creation
      if (daysDifference >= 0 && daysDifference <= 30) {
        dateMatch = true;
        dateDifference = daysDifference;
        notes.push(`Payment date is ${daysDifference} day(s) after order creation`);
      } else if (daysDifference < 0) {
        notes.push(
          `Warning: Payment date (${extractedDate}) is before order creation date (${orderCreatedDate})`
        );
      } else {
        notes.push(
          `Warning: Payment date is ${daysDifference} days after order creation (exceeds 30-day window)`
        );
      }
    } catch (e) {
      notes.push("Could not parse extracted date");
    }
  } else {
    notes.push("No date extracted from proof");
  }

  // Determine overall validation status
  let validationStatus: "match" | "mismatch" | "partial_match" = "mismatch";
  if (amountMatch && dateMatch) {
    validationStatus = "match";
  } else if (amountMatch || dateMatch) {
    validationStatus = "partial_match";
  }

  return {
    amountMatch,
    dateMatch,
    amountDifference,
    dateDifference,
    validationStatus,
    validationNotes: notes.join("; "),
  };
}
