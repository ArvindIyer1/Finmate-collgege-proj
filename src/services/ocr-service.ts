// This is a mock service to simulate OCR processing of a receipt image.
// In a real application, this would involve a call to a cloud-based OCR API.

export async function ocrService(
  dataUri: string
): Promise<{
  text: string;
  amount?: string;
  date?: string;
  merchant?: string;
}> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // In a real scenario, you'd process the dataUri.
  // Here, we'll just return a hardcoded result for demonstration.
  const mockReceiptText = `
    THE CHAI SPOT
    123 MG Road, Bangalore
    
    Order #5678
    Date: 2023-10-27
    Time: 05:30 PM

    2x Masala Chai   ₹120
    1x Samosa Plate  ₹80

    Subtotal:       ₹200
    GST (5%):       ₹10
    --------------------
    TOTAL:          ₹210

    Dhanyavaad!
  `;

  return {
    text: mockReceiptText,
    amount: "210",
    date: "2023-10-27",
    merchant: "The Chai Spot",
  };
}
