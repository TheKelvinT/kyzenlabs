'use client'

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, BarChart3, Globe, Layers, MessageSquare, ChevronRight, Cloud } from "lucide-react"
import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'

import { Button } from "@/components/ui/button"

export default function Home() {
  const formRef = useRef<HTMLFormElement>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    console.log(e)
    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!, // from EmailJS dashboard
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!, // from EmailJS dashboard
        formRef.current!,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY! // from EmailJS dashboard
      )
      
      setIsSuccess(true)
      formRef.current?.reset()
    } catch (error) {
      setError('Failed to send message. Please try again.')
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2 font-bold">
            <Layers className="h-6 w-6 text-primary" />
            <span>Kyzen Labs</span>
          </div>
          <nav className="hidden md:flex gap-6">
            <Link href="#services" className="text-sm font-medium transition-colors hover:text-primary">
              Services
            </Link>
            <Link href="#about" className="text-sm font-medium transition-colors hover:text-primary">
              About
            </Link>
            <Link href="#work" className="text-sm font-medium transition-colors hover:text-primary">
              Our Work
            </Link>
            <Link href="#contact" className="text-sm font-medium transition-colors hover:text-primary">
              Contact
            </Link>
          </nav>
          <Button asChild>
            <Link href="#contact">Get Started</Link>
          </Button>
        </div>
      </header>
      <main className="flex-1">
        <section className="relative w-full overflow-hidden py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/80 to-background z-0"></div>
          <div className="container relative z-10 px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                    Trusted by Industry Leaders
                  </div>
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Enterprise Solutions That Deliver Impact
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Specialized B2B digital solutions and enterprise dashboards that transform data into actionable
                    insights.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg" className="group">
                    <Link href="#contact">
                      Schedule a Consultation
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg">
                    <Link href="#services">Explore Our Services</Link>
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-br from-primary/20 to-primary/0 blur-sm"></div>
                <Image
                  src="/erp.png"
                  width={550}
                  height={309}
                  alt="Dashboard Preview"
                  className="relative mx-auto overflow-hidden rounded-xl object-contain shadow-xl sm:w-full lg:order-last"
                />
              </div>
            </div>
          </div>
        </section>
        <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/30">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  Our Services
                </div>
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
                  Comprehensive Digital Solutions
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  We create tailored solutions that drive business growth and operational efficiency.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl gap-6 py-12 md:grid-cols-2 lg:grid-cols-3">
              <div className="group flex flex-col gap-2 rounded-lg border bg-background p-6 shadow-md transition-all hover:shadow-xl hover:border-primary/20 hover:-translate-y-1">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Enterprise Dashboards</h3>
                <p className="text-muted-foreground">
                  Custom analytics dashboards that provide real-time insights and drive informed decision-making.
                </p>
                <div className="mt-auto pt-4">
                  <Link href="#contact" className="inline-flex items-center text-sm font-medium text-primary">
                    Learn more <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="group flex flex-col gap-2 rounded-lg border bg-background p-6 shadow-md transition-all hover:shadow-xl hover:border-primary/20 hover:-translate-y-1">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Layers className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">B2B Digital Solutions</h3>
                <p className="text-muted-foreground">
                  Streamlined digital platforms that optimize workflows and enhance collaboration between businesses.
                </p>
                <div className="mt-auto pt-4">
                  <Link href="#contact" className="inline-flex items-center text-sm font-medium text-primary">
                    Learn more <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="group flex flex-col gap-2 rounded-lg border bg-background p-6 shadow-md transition-all hover:shadow-xl hover:border-primary/20 hover:-translate-y-1">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Lead Generation Websites</h3>
                <p className="text-muted-foreground">
                  High-converting websites designed to capture qualified leads and drive business growth.
                </p>
                <div className="mt-auto pt-4">
                  <Link href="#contact" className="inline-flex items-center text-sm font-medium text-primary">
                    Learn more <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="about" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                    About Us
                  </div>
                  <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
                    Digital Excellence, Measurable Results
                  </h2>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    We're a team of digital strategists, designers, and developers dedicated to creating solutions that
                    deliver real business impact.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                      <ArrowRight className="h-4 w-4 text-primary" />
                    </div>
                    <p className="font-medium">Data-driven approach to digital solutions</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                      <ArrowRight className="h-4 w-4 text-primary" />
                    </div>
                    <p className="font-medium">Enterprise-grade security and scalability</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                      <ArrowRight className="h-4 w-4 text-primary" />
                    </div>
                    <p className="font-medium">Dedicated support and continuous improvement</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative">
                  <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-primary/30 via-primary/0 to-primary/10 blur-sm"></div>
                  <Image
                    src="./rentwise.png"
                    width={600}
                    height={338}
                    alt="Team working on digital solutions"
                    className="relative aspect-16/9 overflow-hidden rounded-xl object-contain object-center shadow-lg sm:w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="work" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/30">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  Our Work
                </div>
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">Success Stories</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  See how our solutions have transformed businesses across industries.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl gap-8 py-12 md:grid-cols-2 lg:grid-cols-3">
              <div className="group relative overflow-hidden rounded-lg border bg-background shadow-md transition-all hover:shadow-xl hover:-translate-y-1">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/0 opacity-0 transition-opacity group-hover:opacity-100"></div>
                <div className="aspect-video overflow-hidden">
                  <Image
                    src="./erp.png"
                    width={400}
                    height={300}
                    alt="Case study 1"
                    className="object-contain transition-all group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold">Manufacturing Analytics Dashboard</h3>
                  <p className="mt-2 text-muted-foreground">
                    Increased operational efficiency by 35% through real-time production monitoring.
                  </p>
                  <div className="mt-4 flex items-center text-sm font-medium text-primary">
                    {/* <Link href="#contact">
                      View case study <ChevronRight className="ml-1 h-4 w-4" />
                    </Link> */}
                  </div>
                </div>
              </div>
              <div className="group relative overflow-hidden rounded-lg border bg-background shadow-md transition-all hover:shadow-xl hover:-translate-y-1">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/0 opacity-0 transition-opacity group-hover:opacity-100"></div>
                <div className="aspect-video overflow-hidden">
                  <Image
                    src="./rentwise.png"
                    width={400}
                    height={300}
                    alt="Case study 2"
                    className="object-contain transition-all group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold">B2B SaaS Platform</h3>
                  <p className="mt-2 text-muted-foreground">
                    Streamlined client onboarding process, reducing time-to-value by 60%.
                  </p>
                  <div className="mt-4 flex items-center text-sm font-medium text-primary">
                    {/* <Link href="#contact">
                      View case study <ChevronRight className="ml-1 h-4 w-4" />
                    </Link> */}
                  </div>
                </div>
              </div>
              <div className="group relative overflow-hidden rounded-lg border bg-background shadow-md transition-all hover:shadow-xl hover:-translate-y-1">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/0 opacity-0 transition-opacity group-hover:opacity-100"></div>
                <div className="aspect-video overflow-hidden">
                  <Image
                    src="/nota-website.png"
                    width={400}
                    height={300}
                    alt="Case study 3"
                    className="object-contain transition-all group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold">Lead Generation Website</h3>
                  <p className="mt-2 text-muted-foreground">
                    Increased qualified leads by 120% within the first quarter after launch.
                  </p>
                  <div className="mt-4 flex items-center text-sm font-medium text-primary">
                    {/* <Link href="#contact">
                      View case study <ChevronRight className="ml-1 h-4 w-4" />
                    </Link> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  Testimonials
                </div>
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">What Our Clients Say</h2>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl gap-6 py-12 md:grid-cols-2">
              <div className="relative flex flex-col gap-2 rounded-lg border bg-background p-6 shadow-md">
                <div className="absolute top-0 right-0 h-20 w-20 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-[100px]"></div>
                <div className="flex items-center gap-4">
                  <MessageSquare className="h-6 w-6 text-primary" />
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">Sarah Johnson</p>
                    <p className="text-sm text-muted-foreground">CTO, TechCorp</p>
                  </div>
                </div>
                <p className="text-muted-foreground">
                  "The enterprise dashboard solution has transformed how we analyze and act on our data. The team's
                  expertise and attention to detail exceeded our expectations."
                </p>
              </div>
              <div className="relative flex flex-col gap-2 rounded-lg border bg-background p-6 shadow-md">
                <div className="absolute top-0 right-0 h-20 w-20 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-[100px]"></div>
                <div className="flex items-center gap-4">
                  <MessageSquare className="h-6 w-6 text-primary" />
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">Michael Chen</p>
                    <p className="text-sm text-muted-foreground">Marketing Director, GrowthCo</p>
                  </div>
                </div>
                <p className="text-muted-foreground">
                  "Our lead generation website has been a game-changer for our business. The strategic approach to
                  design and user experience has delivered remarkable results."
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="contact" className="relative w-full py-12 md:py-24 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-background to-secondary/30 z-0"></div>
          <div className="container relative z-10 grid items-center gap-6 px-4 md:px-6 lg:grid-cols-2 lg:gap-10">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                Contact Us
              </div>
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
                Ready to Transform Your Business?
              </h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Let's discuss how our digital solutions can help you achieve your business goals.
              </p>
            </div>
            <div className="relative flex flex-col gap-4 rounded-lg border bg-background p-6 shadow-lg">
              <div className="absolute top-0 right-0 h-32 w-32 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-[100px]"></div>
              <form ref={formRef} onSubmit={handleSubmit} className="relative flex flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <label className="text-sm font-medium leading-none">
                      Name
                    </label>
                    <input
                      name="user_name"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <label className="text-sm font-medium leading-none">
                      Email
                    </label>
                    <input
                      name="user_email"
                      type="email"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium leading-none">
                    Company
                  </label>
                  <input
                    name="user_company"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    placeholder="Enter your company name"
                  />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium leading-none">
                    Message
                  </label>
                  <textarea
                    name="message"
                    className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    placeholder="Tell us about your project"
                    required
                  />
                </div>
                
                {error && <p className="text-red-500 text-sm">{error}</p>}
                {isSuccess && <p className="text-green-500 text-sm">Message sent successfully!</p>}
                
                <Button size="lg" className="w-full" disabled={isLoading}>
                  {isLoading ? 'Sending...' : 'Submit'}
                </Button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <footer className="w-full border-t py-6 md:py-0 bg-secondary/20">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <div className="flex items-center gap-2 font-bold">
            <Layers className="h-6 w-6 text-primary" />
            <span>Kyzen Labs</span>
          </div>
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © {new Date().getFullYear()} Kyzen Labs. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-sm font-medium hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-sm font-medium hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

