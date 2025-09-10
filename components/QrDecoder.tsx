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
  Wifi,
  Eye,
  EyeOff,
  WifiOff,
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
import { useTranslations } from 'next-intl';

interface WiFiCredentials {
  ssid: string;
  password: string;
  security: 'WPA' | 'WEP' | 'nopass';
  hidden?: boolean;
}

export default function QrDecoder() {
  const [decodedData, setDecodedData] = useState<DecodedResult[] | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState<boolean>(false);
  const [isPending, startTransition] = useTransition();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [wifiCredentials, setWifiCredentials] =
    useState<WiFiCredentials | null>(null);

  const t = useTranslations('Index');
  const tWiFi = useTranslations('WiFi');

  const validateFile = (file: File) => {
    try {
      qrCodeFileSchema.parse({ file });
      setValidationError(null);
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errorMessage = error.issues[0]?.message;
        if (errorMessage?.includes('File size must be less than 5MB')) {
          setValidationError(t('fileTooLarge'));
        } else if (errorMessage?.includes('Unsupported file type')) {
          setValidationError(t('invalidImageType'));
        } else {
          setValidationError(t('invalidFile'));
        }
      } else {
        setValidationError(t('invalidFile'));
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
      toast.error(validationError || t('invalidFile'));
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

  const parseWiFiQR = (data: string): WiFiCredentials | null => {
    // Format: WIFI:S:<SSID>;T:<WPA|WEP|nopass>;P:<password>;H:true;;
    const wifiRegex = /^WIFI:S:([^;]+);T:([^;]+);(?:P:([^;]*);)?(H:true)?/i;
    const match = data.match(wifiRegex);

    if (!match) return null;

    return {
      ssid: match[1],
      security: (match[2] as 'WPA' | 'WEP' | 'nopass') || 'nopass',
      password: match[3] || '',
      hidden: !!match[4],
    };
  };

  const copyWiFiPassword = () => {
    if (wifiCredentials?.password) {
      navigator.clipboard.writeText(wifiCredentials.password);
      toast.success(t('wifiPasswordCopied'));
    }
  };

  const onSubmit = async () => {
    if (!selectedFile) return;

    startTransition(async () => {
      try {
        setError(null);
        setDecodedData(null);
        setWifiCredentials(null);

        const formData = new FormData();
        formData.append('file', selectedFile);

        const result = await decodeQrCode(formData);

        if (result && result[0]?.symbol[0]?.data) {
          const qrData = result[0].symbol[0].data;

          // Check if it's a WiFi QR code
          const wifiData = parseWiFiQR(qrData);
          if (wifiData) {
            setWifiCredentials(wifiData);
          }

          setDecodedData(result);
          toast.success(t('qrCodeDecoded'));
        } else {
          const errorMessage = (
            result[0]?.symbol[0]?.error || t('couldNotDecode')
          ).replace(/\//g, ' or ');
          setError(errorMessage);
          toast.error(errorMessage);
        }
      } catch (err) {
        const errorMessage = (
          err instanceof Error ? err.message : t('unexpectedError')
        ).replace(/\//g, ' or ');
        setError(errorMessage);
        toast.error(errorMessage);
      }
    });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success(t('textCopied'));
  };

  const downloadAsText = (text: string) => {
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'qr-code-content.txt';
    a.click();
    URL.revokeObjectURL(url);
    toast.success(t('textDownloaded'));
  };

  const getContentType = (data: string) => {
    if (data.startsWith('WIFI:')) return t('wifi');
    if (data.startsWith('http://') || data.startsWith('https://'))
      return t('url');
    if (data.startsWith('mailto:')) return t('email');
    if (data.startsWith('tel:')) return t('phone');
    if (data.startsWith('sms:')) return t('sms');
    if (data.includes('VCARD') || data.includes('BEGIN:VCARD'))
      return t('contact');
    return t('text');
  };

  useEffect(() => {
    if (decodedData && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [decodedData]);

  return (
    <div className="container mx-auto max-w-4xl space-y-8 p-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold tracking-tight">{t('title')}</h1>
        <p className="text-muted-foreground">{t('description')}</p>
      </div>

      <Card className="border-muted-foreground/25 bg-card/50 relative border">
        <CardHeader className="text-center">
          <QrCode className="text-muted-foreground mx-auto h-12 w-12" />
          <CardTitle className="text-xl">{t('uploadQrCode')}</CardTitle>
          <CardDescription>
            {t('dragAndDrop')} {t('or')} {t('clickToBrowse')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="file-upload">{t('imageFile')}</Label>
              {previewUrl ? (
                <div className="space-y-4">
                  <div className="border-muted relative mx-auto h-48 w-48 rounded-lg border">
                    <Image
                      src={previewUrl}
                      alt={t('qrCodePreview')}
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
                          {t('clickToUpload')}
                        </span>
                        <span className="text-muted-foreground text-sm">
                          {t('or')} {t('dragAndDrop')}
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
                      {t('pngJpgGifWebp')} {t('upTo')} 5MB
                    </p>
                  </div>
                </div>
              )}

              <p className="text-muted-foreground text-sm">
                {t('uploadImageWithQrCode')}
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
                  {t('decoding')}
                </>
              ) : (
                <>
                  <QrCode className="mr-2 h-4 w-4" />
                  {t('decode')}
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {decodedData && !wifiCredentials && (
        <div ref={resultsRef} className="scroll-mt-24">
          <Card className="from-background to-muted/20 bg-gradient-to-br">
            <CardHeader>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <CardTitle className="text-xl">
                  {t('decodedSuccessfully')}
                </CardTitle>
              </div>
              <CardDescription>{t('qrCodeContentExtracted')}</CardDescription>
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
                            {t('decodedContent')}
                          </Label>
                          <div className="flex gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyToClipboard(symbol.data)}
                              className="h-8 w-8 p-0"
                              title={t('copyToClipboard')}
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => downloadAsText(symbol.data)}
                              className="h-8 w-8 p-0"
                              title={t('downloadAsText')}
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
                        {t('characters')}: {symbol.data.length}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}

      {wifiCredentials && (
        <Card
          ref={resultsRef}
          className="border-primary/25 relative overflow-hidden"
        >
          <div className="absolute top-4 right-4">
            <Badge variant="outline" className="bg-primary/10 text-primary">
              <Wifi className="mr-2 h-3.5 w-3.5" />
              {t('wifiNetwork')}
            </Badge>
          </div>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Wifi className="h-5 w-5" />
              {t('wifiConnection')}
            </CardTitle>
            <CardDescription>{t('wifiNetworkDetailsFound')}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>{tWiFi('networkName')}</Label>
                <div className="flex items-center gap-2">
                  <Input
                    value={wifiCredentials.ssid}
                    readOnly
                    className="font-mono"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => copyToClipboard(wifiCredentials.ssid)}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>{tWiFi('password')}</Label>
                  {wifiCredentials.security !== 'nopass' && (
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-muted-foreground hover:text-foreground flex items-center gap-1 text-xs"
                    >
                      {showPassword ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" /> {tWiFi('hide')}
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" /> {tWiFi('show')}
                        </>
                      )}
                    </button>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    type={
                      wifiCredentials.security === 'nopass' || showPassword
                        ? 'text'
                        : 'password'
                    }
                    value={
                      wifiCredentials.security === 'nopass'
                        ? tWiFi('noPassword')
                        : wifiCredentials.password
                    }
                    readOnly
                    className="font-mono"
                  />
                  {wifiCredentials.security !== 'nopass' && (
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={copyWiFiPassword}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="space-y-1">
                  <p className="text-sm font-medium">{tWiFi('security')}</p>
                  <div className="flex items-center gap-2">
                    {wifiCredentials.security === 'nopass' ? (
                      <WifiOff className="text-muted-foreground h-4 w-4" />
                    ) : (
                      <Wifi className="text-muted-foreground h-4 w-4" />
                    )}
                    <span className="text-muted-foreground text-sm">
                      {wifiCredentials.security === 'nopass'
                        ? t('openNetwork')
                        : wifiCredentials.security === 'WPA'
                          ? t('wpaWpa2')
                          : t('wep')}
                    </span>
                  </div>
                </div>
                {wifiCredentials.hidden && (
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{t('visibility')}</p>
                    <div className="flex items-center gap-2">
                      <EyeOff className="text-muted-foreground h-4 w-4" />
                      <span className="text-muted-foreground text-sm">
                        {t('hiddenNetwork')}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <Button className="mt-4 w-full" onClick={copyWiFiPassword}>
                <Wifi className="mr-2 h-4 w-4" />
                {tWiFi('copyPassword')}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
