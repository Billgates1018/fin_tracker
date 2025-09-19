import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

interface AuthFormCardProps {
  title: string;
  description: string;
  form: React.ReactNode;
  footerText: string;
  footerLink: string;
  footerLinkText: string;
}

export function AuthFormCard({
  title,
  description,
  form,
  footerText,
  footerLink,
  footerLinkText,
}: AuthFormCardProps) {
  return (
    <Card className="z-10 w-full max-w-sm border-border/50 bg-card/80 backdrop-blur-sm">
      <CardHeader className="text-center">
        <CardTitle className="font-headline text-3xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>{form}</CardContent>
      <Separator className="mb-4" />
      <CardFooter>
        <p className="w-full text-center text-sm text-muted-foreground">
          {footerText}{' '}
          <Link href={footerLink} className="font-semibold text-primary hover:underline">
            {footerLinkText}
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
