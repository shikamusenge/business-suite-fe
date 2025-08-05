import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimatedBackground } from "@/components/ui/animated-background"

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black">
      <AnimatedBackground />
      <div className="relative z-10 flex flex-col items-center justify-center p-4 text-center">
        <Card className="w-full max-w-md bg-white/80 backdrop-blur-sm dark:bg-gray-800/80">
          <CardHeader>
            <CardTitle className="text-6xl font-bold text-gray-900 dark:text-gray-50">404</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-lg text-gray-700 dark:text-gray-300">Oops! The page you're looking for doesn't exist.</p>
            <Link href="/" passHref>
              <Button className="w-full py-3 text-lg">Go to Home</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
