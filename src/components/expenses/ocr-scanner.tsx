"use client";

import { useState, useRef, type ChangeEvent } from "react";
import { ocrReceiptScanning, type OCRReceiptScanningOutput } from "@/ai/flows/ocr-receipt-scanning";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Upload, Loader2, Wand2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type OCRScannerProps = {
  onScanComplete: (data: Partial<OCRReceiptScanningOutput>) => void;
};

export default function OCRScanner({ onScanComplete }: OCRScannerProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    setError(null);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const photoDataUri = reader.result as string;
      
      try {
        const result = await ocrReceiptScanning({ photoDataUri });
        onScanComplete(result);

        if (!result.isAcceptable) {
          toast({
            title: "Review Recommended",
            description: "AI suggests reviewing the scanned details for accuracy.",
            variant: "default",
          });
        } else {
            toast({
                title: "Scan Successful",
                description: "Expense details have been filled in.",
                variant: "default",
            });
        }
      } catch (err) {
        console.error("OCR scanning failed:", err);
        setError("Failed to scan the receipt. Please try again or enter details manually.");
        toast({
            title: "Scan Error",
            description: "Could not process the receipt image.",
            variant: "destructive",
        });
      } finally {
        setIsLoading(false);
        // Reset file input value to allow re-uploading the same file
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
      }
    };
    reader.onerror = () => {
        setIsLoading(false);
        setError("Failed to read the file.");
        toast({
            title: "File Error",
            description: "Could not read the selected file.",
            variant: "destructive",
        });
    };
  };

  return (
    <div className="space-y-4">
      <Alert>
        <Wand2 className="h-4 w-4" />
        <AlertTitle>AI-Powered Scanning</AlertTitle>
        <AlertDescription>
          Upload a receipt to automatically fill in the details.
        </AlertDescription>
      </Alert>

      <Input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        id="receipt-upload"
        disabled={isLoading}
      />
      <Button
        variant="outline"
        className="w-full"
        onClick={() => fileInputRef.current?.click()}
        disabled={isLoading}
      >
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Upload className="mr-2 h-4 w-4" />
        )}
        {isLoading ? 'Scanning...' : 'Upload Receipt'}
      </Button>

      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
