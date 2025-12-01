import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function SignupSuccessPage() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6 animate-in fade-in duration-500">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-primary">CROP LINK</h1>
            <p className="text-sm text-muted-foreground">Long-Range IoT for the Unconnected</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Account Created</CardTitle>
              <CardDescription>Verify your email to activate your account</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                We&apos;ve sent a confirmation link to your email address. Please click it to activate your account and
                start monitoring your agricultural IoT devices.
              </p>
              <Link href="/auth/login" className="block">
                <Button variant="outline" className="w-full bg-transparent">
                  Back to Login
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
