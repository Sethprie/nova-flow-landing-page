'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Check, Play, Star, Zap, BarChart3, Users, Clock } from 'lucide-react';

export default function Page() {
  return (
    <div className="w-full min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-sm border-b border-border z-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold text-foreground">NovaFlow</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
            <a href="#testimonials" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Testimonials</a>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm">Sign in</Button>
            <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">Start free trial</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-3">
                <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight">
                  Manage projects faster with AI-powered workflows
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Organize tasks, automate workflows, and track productivity in real time. Built for small teams that want to work smarter, not harder.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                  Start free trial
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="gap-2">
                  <Play className="w-4 h-4" />
                  View demo
                </Button>
              </div>
              <p className="text-sm text-muted-foreground pt-2">
                No credit card required. 14-day free trial.
              </p>
            </div>
            <div className="hidden md:block">
              <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-8 border border-border">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-background rounded-lg border border-border">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm font-medium text-foreground">Q4 Planning</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-background rounded-lg border border-border">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm font-medium text-foreground">Design System</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-background rounded-lg border border-border">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm font-medium text-foreground">API Development</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-background rounded-lg border border-border opacity-50">
                    <div className="w-2 h-2 bg-muted rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Marketing Campaign</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-12 px-4 md:px-6 border-t border-b border-border bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs uppercase tracking-wider text-muted-foreground text-center mb-8">
            Trusted by forward-thinking teams
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center">
            {[
              { name: 'TechVenture', color: 'bg-slate-700' },
              { name: 'CloudSync', color: 'bg-blue-600' },
              { name: 'DataFlow', color: 'bg-indigo-600' },
              { name: 'AutoScale', color: 'bg-violet-600' },
              { name: 'BuildHub', color: 'bg-cyan-600' },
            ].map((company) => (
              <div key={company.name} className="flex items-center justify-center">
                <div className={`w-12 h-12 ${company.color} rounded-lg flex items-center justify-center text-white font-bold text-sm`}>
                  {company.name.substring(0, 2)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Everything you need to succeed
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Powerful features designed to help your team organize, collaborate, and deliver faster.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: 'AI Task Automation',
                description: 'Let AI handle repetitive tasks and suggest optimizations for your workflow.'
              },
              {
                icon: Users,
                title: 'Real-time Collaboration',
                description: 'Work together seamlessly with instant updates and live notifications.'
              },
              {
                icon: Clock,
                title: 'Smart Project Timelines',
                description: 'AI-powered scheduling that learns from your team\'s patterns.'
              },
              {
                icon: BarChart3,
                title: 'Productivity Analytics',
                description: 'Track velocity, burndown, and team performance with detailed insights.'
              },
              {
                icon: Zap,
                title: 'Workflow Templates',
                description: 'Pre-built workflows for common project types, ready to customize.'
              },
              {
                icon: Star,
                title: 'Integrations',
                description: 'Connect with your favorite tools and build custom integrations.'
              }
            ].map((feature, idx) => {
              const IconComponent = feature.icon;
              return (
                <Card key={idx} className="p-6 border border-border bg-card hover:shadow-lg transition-shadow">
                  <IconComponent className="w-8 h-8 text-primary mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Problem / Solution Section */}
      <section className="py-24 px-4 md:px-6 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-sm uppercase tracking-wider text-primary font-semibold mb-3">
                The Problem
              </h3>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Team chaos wastes time
              </h2>
              <ul className="space-y-3">
                {[
                  'Email and Slack chaos instead of clear task ownership',
                  'Repetitive manual work eating up valuable hours',
                  'No visibility into who\'s doing what and when',
                  'Timeline estimates that are always wrong'
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-3 text-muted-foreground">
                    <span className="text-destructive mt-1">×</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-wider text-primary font-semibold mb-3">
                The Solution
              </h3>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Structured AI-assisted workflows
              </h2>
              <ul className="space-y-3">
                {[
                  'Centralized workspace with clear task ownership',
                  'AI automation handles repetitive work instantly',
                  'Real-time visibility into project progress',
                  'Smart timelines that adapt as you work'
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-3 text-foreground">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Loved by team leaders
            </h2>
            <p className="text-lg text-muted-foreground">
              See what our users have to say
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: 'NovaFlow cut our project planning time in half. The AI suggestions are spot-on.',
                author: 'Sarah Chen',
                role: 'Product Manager at TechVenture'
              },
              {
                quote: 'Finally, a tool that understands how small teams actually work. Game changer.',
                author: 'Marcus Rodriguez',
                role: 'CTO at CloudSync'
              },
              {
                quote: 'The automation features alone save us 5 hours a week. Incredible value.',
                author: 'Emily Watson',
                role: 'Engineering Lead at DataFlow'
              }
            ].map((testimonial, idx) => (
              <Card key={idx} className="p-6 border border-border bg-card">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground mb-4 text-sm leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    {testimonial.author}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-4 md:px-6 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-lg text-muted-foreground">
              Start free. Scale as you grow.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {[
              {
                name: 'Free',
                price: '$0',
                description: 'Perfect for trying it out',
                features: [
                  'Up to 3 projects',
                  '5 team members',
                  'Basic automation',
                  'Community support'
                ],
                cta: 'Start free trial',
                variant: 'outline'
              },
              {
                name: 'Pro',
                price: '$49',
                period: '/month',
                description: 'For growing teams',
                features: [
                  'Unlimited projects',
                  'Unlimited team members',
                  'Advanced AI automation',
                  'Priority support',
                  'Custom integrations',
                  'Advanced analytics'
                ],
                cta: 'Start free trial',
                variant: 'default',
                highlighted: true
              }
            ].map((plan, idx) => (
              <Card
                key={idx}
                className={`p-8 border transition-all ${
                  plan.highlighted
                    ? 'border-primary bg-primary/5 shadow-lg md:scale-105'
                    : 'border-border bg-card'
                }`}
              >
                {plan.highlighted && (
                  <div className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs rounded-full mb-4 font-semibold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {plan.name}
                </h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-muted-foreground ml-1">{plan.period}</span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mb-6">
                  {plan.description}
                </p>
                <Button
                  className="w-full mb-8"
                  variant={plan.variant as 'default' | 'outline'}
                  size="lg"
                >
                  {plan.cta}
                </Button>
                <div className="space-y-3">
                  {plan.features.map((feature, featureIdx) => (
                    <div key={featureIdx} className="flex gap-3 items-start">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Ready to transform your workflow?
            </h2>
            <p className="text-xl text-muted-foreground">
              Join hundreds of teams using NovaFlow to work smarter and faster.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
              Start free trial
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline">
              Schedule a demo
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            No credit card required. Get started in less than 2 minutes.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Docs</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">API</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-primary rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-semibold text-foreground">NovaFlow</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 NovaFlow. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
