import {
  Home,
  Search,
  QrCode,
  AlertCircle,
  ArrowLeft,
  RefreshCw,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';

export default function QrNotFoundPage() {
  return (
    <div className="container mx-auto max-w-4xl space-y-8 p-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold tracking-tight">QR Code Decoder</h1>
        <p className="text-muted-foreground">
          Upload an image containing a QR code to decode its content instantly
        </p>
      </div>

      <Card className="border-destructive/25 bg-destructive/5 border-2 border-dashed">
        <CardHeader className="text-center">
          <AlertCircle className="text-destructive mx-auto mb-4 h-16 w-16" />
          <CardTitle className="text-destructive text-2xl">
            Page Not Found
          </CardTitle>
          <CardDescription className="text-base">
            The QR code decoder page you&apos;re looking for doesn&apos;t exist
            or has been moved
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>Error 404:</strong> The requested page could not be found.
              This might be due to a broken link, mistyped URL, or the page may
              have been removed.
            </AlertDescription>
          </Alert>

          <Separator />

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">What you can do:</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="bg-card/50">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <QrCode className="text-primary mt-0.5 h-5 w-5" />
                    <div>
                      <h4 className="mb-1 font-medium">Go to QR Decoder</h4>
                      <p className="text-muted-foreground mb-3 text-sm">
                        Access the main QR code decoder functionality
                      </p>
                      <Button asChild className="w-full" variant="default">
                        <Link href="/qr-decoder">
                          <QrCode className="mr-2 h-4 w-4" />
                          QR Code Decoder
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/50">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Home className="text-primary mt-0.5 h-5 w-5" />
                    <div>
                      <h4 className="mb-1 font-medium">Return Home</h4>
                      <p className="text-muted-foreground mb-3 text-sm">
                        Go back to the main page and explore other features
                      </p>
                      <Button asChild variant="outline" className="w-full">
                        <Link href="/">
                          <Home className="mr-2 h-4 w-4" />
                          Go Home
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Actions</h3>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="secondary" className="flex-1">
                <Link href="/qr-decoder">
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                  Retry Page
                </Link>
              </Button>

              <Button asChild variant="outline" className="flex-1">
                <Link href="/qr-decoder">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Go Back
                </Link>
              </Button>
            </div>
          </div>

          <Separator />

          <div className="bg-muted/50 rounded-lg p-4">
            <h4 className="mb-2 flex items-center gap-2 font-medium">
              <Search className="h-4 w-4" />
              Popular QR Code Features
            </h4>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Upload Image</Badge>
              <Badge variant="secondary">Decode QR Code</Badge>
              <Badge variant="secondary">Copy Content</Badge>
              <Badge variant="secondary">Download Results</Badge>
              <Badge variant="secondary">Multiple Formats</Badge>
            </div>
          </div>

          <div className="text-muted-foreground text-center text-sm">
            <p>
              If you continue to experience issues, please check the URL or
              contact support.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="from-background to-muted/20 bg-gradient-to-br">
        <CardHeader>
          <CardTitle className="text-lg">Need Help?</CardTitle>
          <CardDescription>
            Here are some helpful resources and information
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2 text-center">
              <div className="bg-primary/10 mx-auto flex h-12 w-12 items-center justify-center rounded-full">
                <QrCode className="text-primary h-6 w-6" />
              </div>
              <h4 className="font-medium">QR Code Decoder</h4>
              <p className="text-muted-foreground text-sm">
                Upload images and decode QR codes instantly
              </p>
            </div>

            <div className="space-y-2 text-center">
              <div className="bg-primary/10 mx-auto flex h-12 w-12 items-center justify-center rounded-full">
                <Search className="text-primary h-6 w-6" />
              </div>
              <h4 className="font-medium">Multiple Formats</h4>
              <p className="text-muted-foreground text-sm">
                Support for PNG, JPG, GIF, and WebP images
              </p>
            </div>

            <div className="space-y-2 text-center">
              <div className="bg-primary/10 mx-auto flex h-12 w-12 items-center justify-center rounded-full">
                <Home className="text-primary h-6 w-6" />
              </div>
              <h4 className="font-medium">Easy to Use</h4>
              <p className="text-muted-foreground text-sm">
                Simple drag and drop interface with instant results
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
