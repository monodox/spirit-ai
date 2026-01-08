import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Cookie } from 'lucide-react'

export default function CookiesPage() {
  return (
    <main className="container mx-auto p-8">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Cookie className="h-6 w-6" />
            Cookie Policy
          </CardTitle>
        </CardHeader>
        <CardContent className="prose prose-gray max-w-none">
          <div className="space-y-6">
            <section>
              <h2 className="text-xl font-semibold mb-3">What Are Cookies</h2>
              <p className="text-muted-foreground">
                Cookies are small text files that are placed on your computer by websites that 
                you visit. They are widely used in order to make websites work, or work more 
                efficiently, as well as to provide information to the owners of the site.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">How We Use Cookies</h2>
              <p className="text-muted-foreground">
                We use cookies for the following purposes:
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1 text-muted-foreground">
                <li>To enable certain functions of the website</li>
                <li>To provide analytics and track usage</li>
                <li>To store your preferences</li>
                <li>To improve user experience</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">Types of Cookies We Use</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium">Essential Cookies</h3>
                  <p className="text-muted-foreground text-sm">
                    These cookies are necessary for the website to function and cannot be 
                    switched off in our systems.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium">Analytics Cookies</h3>
                  <p className="text-muted-foreground text-sm">
                    These cookies allow us to count visits and traffic sources so we can 
                    measure and improve the performance of our site.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium">Functional Cookies</h3>
                  <p className="text-muted-foreground text-sm">
                    These cookies enable the website to provide enhanced functionality and 
                    personalisation.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">Managing Cookies</h2>
              <p className="text-muted-foreground">
                You can control and/or delete cookies as you wish. You can delete all cookies 
                that are already on your computer and you can set most browsers to prevent them 
                from being placed.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">Contact Us</h2>
              <p className="text-muted-foreground">
                If you have any questions about our use of cookies, please contact us at 
                privacy@example.com.
              </p>
            </section>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}