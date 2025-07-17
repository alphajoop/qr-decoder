'use client';

import { z } from 'zod';
import { qrCodeFileSchema } from '@/lib/validators';
import {
  Upload,
  Loader2,
  QrCode,
  CheckCircle,
  XCircle,
  Copy,
  Download,
} from 'lucide-react';
import { toast } from 'sonner';
import { useState, useRef, useEffect, useTransition } from 'react';
import { decodeQrCode } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import type { DecodedResult } from '@/types/qr';
import Image from 'next/image';

export default function QrDecoder() {
  const [decodedData, setDecodedData] = useState<DecodedResult[] | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (decodedData && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [decodedData]);
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState<boolean>(false);
  const [isPending, startTransition] = useTransition();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  const validateFile = (file: File) => {
    try {
      qrCodeFileSchema.parse({ file });
      setValidationError(null);
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        setValidationError(error.issues[0]?.message || 'Invalid file.');
      } else {
        setValidationError('An unexpected validation error occurred.');
      }
      return false;
    }
  };

  const handleFileSelect = (file: File) => {
    setDecodedData(null);
    setError(null);

    if (validateFile(file)) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    } else {
      setSelectedFile(null);
      setPreviewUrl(null);
      toast.error('Invalid file. Please select a valid image file.');
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setValidationError(null);
    // Also revoke the object URL to avoid memory leaks
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const onSubmit = async () => {
    if (!selectedFile) return;

    startTransition(async () => {
      try {
        setError(null);
        setDecodedData(null);

        const formData = new FormData();
        formData.append('file', selectedFile);

        const result = await decodeQrCode(formData);

        if (result && result[0]?.symbol[0]?.data) {
          setDecodedData(result);
          toast.success('QR code decoded successfully');
        } else {
          const errorMessage = (
            result[0]?.symbol[0]?.error ||
            'Could not decode QR code from the image.'
          ).replace(/\//g, ' or ');
          setError(errorMessage);
          toast.error(errorMessage);
        }
      } catch (err) {
        const errorMessage = (
          err instanceof Error
            ? err.message
            : 'An unexpected error occurred while processing the image.'
        ).replace(/\//g, ' or ');
        setError(errorMessage);
        toast.error(errorMessage);
      }
    });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Text copied to clipboard');
  };

  const downloadAsText = (text: string) => {
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'qr-code-content.txt';
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Text downloaded successfully');
  };

  const getContentType = (data: string) => {
    if (data.startsWith('http://') || data.startsWith('https://')) return 'URL';
    if (data.startsWith('mailto:')) return 'Email';
    if (data.startsWith('tel:')) return 'Phone';
    if (data.startsWith('sms:')) return 'SMS';
    if (data.includes('WIFI:')) return 'WiFi';
    if (data.includes('VCARD') || data.includes('BEGIN:VCARD'))
      return 'Contact';
    return 'Text';
  };

  return (
    <div className="container mx-auto max-w-4xl space-y-8 p-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold tracking-tight">QR Code Decoder</h1>
        <p className="text-muted-foreground">
          Upload an image containing a QR code to decode its content instantly
        </p>
      </div>

      <Card className="border-muted-foreground/25 bg-card/50 relative border-2 border-dashed">
        <CardHeader className="text-center">
          <QrCode className="text-muted-foreground mx-auto h-12 w-12" />
          <CardTitle className="text-xl">Upload QR Code Image</CardTitle>
          <CardDescription>
            Drag and drop an image file or click to browse
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="file-upload">Image File</Label>
              {previewUrl ? (
                <div className="space-y-4">
                  <div className="border-muted relative mx-auto h-48 w-48 rounded-lg border">
                    <Image
                      src={previewUrl}
                      alt="QR Code Preview"
                      fill
                      className="object-contain"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <div className="bg-muted flex items-center justify-between rounded-lg p-2">
                    <div className="flex min-w-0 flex-1 items-center gap-2 text-sm font-medium">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="truncate">{selectedFile?.name}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleRemoveFile}
                      className="text-destructive hover:bg-destructive/10 h-auto p-1"
                    >
                      <XCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ) : (
                <div
                  className={`relative rounded-lg border-2 border-dashed transition-colors ${
                    dragOver
                      ? 'border-primary bg-primary/5'
                      : 'border-muted-foreground/25 hover:border-muted-foreground/50'
                  }`}
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                >
                  <div className="flex flex-col items-center justify-center px-6 py-10">
                    <Upload className="text-muted-foreground mb-6 h-10 w-10" />
                    <div className="mb-4 text-center">
                      <Label
                        htmlFor="file-upload"
                        className="absolute top-1/2 left-1/2 flex h-full w-full -translate-x-1/2 -translate-y-1/2 transform cursor-pointer flex-wrap items-center justify-center"
                      >
                        <span className="text-primary hover:text-primary/80 text-sm font-medium">
                          Click to upload
                        </span>
                        <span className="text-muted-foreground text-sm">
                          {' '}
                          or drag and drop
                        </span>
                      </Label>
                      <Input
                        id="file-upload"
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            handleFileSelect(file);
                          }
                        }}
                      />
                    </div>
                    <p className="text-muted-foreground mt-2 text-xs">
                      PNG, JPG, GIF, WebP up to 5MB
                    </p>
                  </div>
                </div>
              )}

              <p className="text-muted-foreground text-sm">
                Upload an image containing a QR code to decode its content
              </p>

              {validationError && !selectedFile && (
                <p className="text-destructive text-sm">{validationError}</p>
              )}
            </div>

            {error && (
              <Alert variant="destructive">
                <XCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button
              onClick={onSubmit}
              disabled={isPending || !selectedFile || validationError !== null}
              className="w-full"
              size="lg"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Decoding QR Code...
                </>
              ) : (
                <>
                  <QrCode className="mr-2 h-4 w-4" />
                  Decode QR Code
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {decodedData && (
        <div ref={resultsRef} className="scroll-mt-24">
          <Card className="from-background to-muted/20 bg-gradient-to-br">
            <CardHeader>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <CardTitle className="text-xl">Decoded Successfully</CardTitle>
              </div>
              <CardDescription>
                QR code content has been successfully extracted
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {decodedData[0].symbol.map((symbol, index) => (
                <div key={index} className="space-y-3">
                  {symbol.error ? (
                    <Alert variant="destructive">
                      <XCircle className="h-4 w-4" />
                      <AlertDescription>{symbol.error}</AlertDescription>
                    </Alert>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">
                          {getContentType(symbol.data)}
                        </Badge>
                        <Badge variant="outline">{decodedData[0].type}</Badge>
                      </div>

                      <Separator />

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="text-sm font-medium">
                            Decoded Content:
                          </Label>
                          <div className="flex gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyToClipboard(symbol.data)}
                              className="h-8 w-8 p-0"
                              title="Copy to clipboard"
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => downloadAsText(symbol.data)}
                              className="h-8 w-8 p-0"
                              title="Download as text"
                            >
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <Textarea
                          value={symbol.data}
                          readOnly
                          className="min-h-[100px] w-full resize-none font-mono text-sm"
                        />
                      </div>

                      <div className="text-muted-foreground text-xs">
                        Characters: {symbol.data.length}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
