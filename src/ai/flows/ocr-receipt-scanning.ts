'use server';

/**
 * @fileOverview This file defines a Genkit flow for OCR receipt scanning.
 *
 * It allows users to scan receipts, extract expense details (amount, date, merchant),
 * and uses an LLM to validate the OCR results.
 *
 * @fileOverview OCRReceiptScanningFlow - A function that handles the OCR receipt scanning process.
 * @fileOverview OCRReceiptScanningInput - The input type for the OCRReceiptScanningFlow function.
 * @fileOverview OCRReceiptScanningOutput - The return type for the OCRReceiptScanningFlow function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { ocrService } from '@/services/ocr-service';

const OCRReceiptScanningInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a receipt, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type OCRReceiptScanningInput = z.infer<typeof OCRReceiptScanningInputSchema>;

const OCRReceiptScanningOutputSchema = z.object({
  amount: z.number().optional().describe('The amount on the receipt.'),
  date: z.string().optional().describe('The date on the receipt (ISO format).'),
  merchant: z.string().optional().describe('The merchant on the receipt.'),
  isAcceptable: z.boolean().describe('Whether the OCR results are acceptable.'),
  rawOcrText: z.string().describe('Raw OCR text from the receipt image.')
});
export type OCRReceiptScanningOutput = z.infer<typeof OCRReceiptScanningOutputSchema>;

export async function ocrReceiptScanning(input: OCRReceiptScanningInput): Promise<OCRReceiptScanningOutput> {
  return ocrReceiptScanningFlow(input);
}

const ocrValidationPrompt = ai.definePrompt({
  name: 'ocrValidationPrompt',
  input: {
    schema: z.object({
      rawOcrText: z.string().describe('The raw OCR text extracted from the receipt.'),
      amount: z.string().optional().describe('The extracted amount from the receipt.'),
      date: z.string().optional().describe('The extracted date from the receipt.'),
      merchant: z.string().optional().describe('The extracted merchant from the receipt.'),
    }),
  },
  output: {
    schema: z.object({
      isAcceptable: z.boolean().describe('Whether the extracted information is acceptable.'),
      reason: z.string().optional().describe('Reason why the extracted information is not acceptable.'),
    }),
  },
  prompt: `You are an expert at validating OCR results from receipts.

  You will be provided with the raw OCR text, and extracted fields (amount, date, merchant).
  Your task is to determine if the extracted fields are accurate and acceptable given the raw OCR text.

  Respond with whether the extracted information is acceptable.

  Here is the information:
  Raw OCR Text: {{{rawOcrText}}}
  Amount: {{{amount}}}
  Date: {{{date}}}
  Merchant: {{{merchant}}}

  Consider factors such as:
    - Completeness of the extracted information
    - Accuracy of the extracted information compared to the raw OCR text
    - Presence of any errors or inconsistencies
  `,
});


const ocrReceiptScanningFlow = ai.defineFlow(
  {
    name: 'ocrReceiptScanningFlow',
    inputSchema: OCRReceiptScanningInputSchema,
    outputSchema: OCRReceiptScanningOutputSchema,
  },
  async input => {
    const ocrResult = await ocrService(input.photoDataUri);

    const promptInput = {
      rawOcrText: ocrResult.text,
      amount: ocrResult.amount,
      date: ocrResult.date,
      merchant: ocrResult.merchant,
    };

    const { output: validationResult } = await ocrValidationPrompt(promptInput);

    return {
      amount: ocrResult.amount ? parseFloat(ocrResult.amount) : undefined,
      date: ocrResult.date,
      merchant: ocrResult.merchant,
      isAcceptable: validationResult!.isAcceptable,
      rawOcrText: ocrResult.text,
    };
  }
);
