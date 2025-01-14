'use client';

import React, { useState, ChangeEvent } from 'react';
import { decodeQR } from '@/lib/api';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  QrCode,
  Upload,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import Image from 'next/image';

interface DecodedResult {
  data: string;
  type: string;
}

interface ApiResponse {
  results?: DecodedResult[];
  error?: string;
}

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [decodedData, setDecodedData] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleFile = (file: File) => {
    setSelectedFile(file);
    setDecodedData(null);
    setError(null);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleDecode = async () => {
    if (!selectedFile) {
      setError('Please select a file first.');
      return;
    }

    setIsLoading(true);
    try {
      const result: ApiResponse = await decodeQR(selectedFile);
      if (result.error) {
        setError(result.error);
      } else if (result.results && result.results.length > 0) {
        setDecodedData(result.results[0].data);
      }
    } catch (err) {
      setError('Failed to decode the QR code.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 px-4 py-6 sm:py-12 md:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Card className="bg-white/80 shadow backdrop-blur-sm transition-all duration-300 hover:shadow-blue-100">
          <CardHeader className="space-y-3 px-4 pb-4 text-center sm:px-6">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-blue-500 opacity-10 blur-2xl"></div>
              <div className="relative mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 sm:mb-6 sm:h-16 sm:w-16">
                <QrCode className="h-6 w-6 text-white sm:h-8 sm:w-8" />
              </div>
            </div>
            <CardTitle className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-2xl font-bold tracking-tight text-transparent sm:text-3xl md:text-4xl">
              QR Code Decoder
            </CardTitle>
            <CardDescription className="mx-auto max-w-md text-base text-gray-600 sm:text-lg">
              Transform your QR codes into readable content instantly
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6 px-4 sm:space-y-8 sm:px-6">
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-3 rounded-xl border-dashed p-4 text-center transition-all duration-300 sm:p-8 ${
                isDragging
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
              }`}
            >
              <Input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="flex cursor-pointer flex-col items-center gap-3 sm:gap-4"
              >
                <div className="rounded-full bg-blue-100 p-3 sm:p-4">
                  <Upload className="h-6 w-6 text-blue-600 sm:h-8 sm:w-8" />
                </div>
                <div className="space-y-1 sm:space-y-2">
                  <p className="text-sm font-medium text-blue-600 sm:text-base">
                    {selectedFile ? selectedFile.name : 'Choose a file'}
                  </p>
                  <p className="text-xs text-gray-500 sm:text-sm">
                    or drag and drop your QR code image here
                  </p>
                </div>
              </label>
            </div>

            {previewUrl && (
              <div className="group relative">
                <div className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-blue-100 to-purple-100 opacity-75 blur-xl"></div>
                <div className="relative flex justify-center rounded-xl bg-white/50 p-3 backdrop-blur-sm sm:p-4">
                  <Image
                    src={previewUrl}
                    alt="Preview"
                    width={256}
                    height={256}
                    className="max-h-48 rounded-lg object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-64"
                  />
                </div>
              </div>
            )}

            <Button
              onClick={handleDecode}
              disabled={!selectedFile || isLoading}
              className="h-10 w-full bg-gradient-to-r from-blue-500 to-purple-500 text-sm transition-all duration-300 hover:from-blue-600 hover:to-purple-600 sm:h-12 sm:text-base"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Decoding...</span>
                </div>
              ) : (
                'Decode QR Code'
              )}
            </Button>

            {error && (
              <Alert
                variant="destructive"
                className="animate-slide-up text-sm sm:text-base"
              >
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {decodedData && (
              <Alert className="animate-slide-up border-green-200 bg-gradient-to-r from-green-50 to-emerald-50">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-sm text-green-800 sm:text-base">
                  <span className="font-semibold">Decoded Content:</span>{' '}
                  <span className="font-mono break-all rounded bg-white/50 px-2 py-1">
                    {decodedData}
                  </span>
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
