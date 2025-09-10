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
import { getTranslations } from 'next-intl/server';

export default async function QrNotFoundPage() {
  const t = await getTranslations('NotFound');

  return (
    <div className="container mx-auto max-w-4xl space-y-8 p-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold tracking-tight">QR Code Decoder</h1>
        <p className="text-muted-foreground">{t('description')}</p>
      </div>

      <Card className="border-destructive/25 bg-destructive/5 border-2 border-dashed">
        <CardHeader className="text-center">
          <AlertCircle className="text-destructive mx-auto mb-4 h-16 w-16" />
          <CardTitle className="text-destructive text-2xl">
            {t('title')}
          </CardTitle>
          <CardDescription className="text-base">
            {t('description')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>{t('error404')}</strong> {t('description')}
            </AlertDescription>
          </Alert>

          <Separator />

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">{t('whatYouCanDo')}</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="bg-card/50">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <QrCode className="text-primary mt-0.5 h-5 w-5" />
                    <div>
                      <h4 className="mb-1 font-medium">{t('decodeQR')}</h4>
                      <p className="text-muted-foreground mb-3 text-sm">
                        {t('description')}
                      </p>
                      <Button asChild className="w-full" variant="default">
                        <Link href="/qr-decoder">
                          <QrCode className="mr-2 h-4 w-4" />
                          {t('decodeQR')}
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
                      <h4 className="mb-1 font-medium">{t('backHome')}</h4>
                      <p className="text-muted-foreground mb-3 text-sm">
                        {t('description')}
                      </p>
                      <Button asChild variant="outline" className="w-full">
                        <Link href="/">
                          <Home className="mr-2 h-4 w-4" />
                          {t('backHome')}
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
            <h3 className="text-lg font-semibold">{t('popularFeatures')}</h3>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="secondary" className="flex-1">
                <Link href="/qr-decoder">
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                  {t('retryPage')}
                </Link>
              </Button>

              <Button asChild variant="outline" className="flex-1">
                <Link href="/qr-decoder">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  {t('goBack')}
                </Link>
              </Button>
            </div>
          </div>

          <Separator />

          <div className="bg-muted/50 rounded-lg p-4">
            <h4 className="mb-2 flex items-center gap-2 font-medium">
              <Search className="h-4 w-4" />
              {t('popularFeatures')}
            </h4>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">{t('uploadImage')}</Badge>
              <Badge variant="secondary">{t('decodeQR')}</Badge>
              <Badge variant="secondary">{t('copyContent')}</Badge>
              <Badge variant="secondary">{t('downloadResults')}</Badge>
              <Badge variant="secondary">{t('multipleFormats')}</Badge>
            </div>
          </div>

          <div className="text-muted-foreground text-center text-sm">
            <p>{t('needHelp')}</p>
          </div>
        </CardContent>
      </Card>

      <Card className="from-background to-muted/20 bg-gradient-to-br">
        <CardHeader>
          <CardTitle className="text-lg">{t('helpTitle')}</CardTitle>
          <CardDescription>{t('helpDescription')}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2 text-center">
              <div className="bg-primary/10 mx-auto flex h-12 w-12 items-center justify-center rounded-full">
                <QrCode className="text-primary h-6 w-6" />
              </div>
              <h4 className="font-medium">{t('decodeQR')}</h4>
              <p className="text-muted-foreground text-sm">
                {t('uploadImage')} {t('copyContent')}
              </p>
            </div>

            <div className="space-y-2 text-center">
              <div className="bg-primary/10 mx-auto flex h-12 w-12 items-center justify-center rounded-full">
                <Search className="text-primary h-6 w-6" />
              </div>
              <h4 className="font-medium">{t('multipleFormats')}</h4>
              <p className="text-muted-foreground text-sm">
                {t('formatsDescription')}
              </p>
            </div>

            <div className="space-y-2 text-center">
              <div className="bg-primary/10 mx-auto flex h-12 w-12 items-center justify-center rounded-full">
                <Home className="text-primary h-6 w-6" />
              </div>
              <h4 className="font-medium">{t('easyToUse')}</h4>
              <p className="text-muted-foreground text-sm">
                {t('easyUseDescription')}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
