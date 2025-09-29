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
    THE COFFEE SHOP
    123 Main Street, Anytown
    
    Order #1234
    Date: 2023-10-27
    Time: 09:15 AM

    1x Cappuccino   $4.50
    1x Croissant    $3.25

    Subtotal:       $7.75
    Tax (5%):       $0.39
    --------------------
    TOTAL:          $8.14

    Thank you for your visit!
  `;

  return {
    text: mockReceiptText,
    amount: "8.14",
    date: "2023-10-27",
    merchant: "The Coffee Shop",
  };
}
