'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { siteContent } from '@/lib/siteContent';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-amber-50">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={siteContent.hero.image}
            alt={siteContent.business.name}
            fill
            className="object-cover brightness-75"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight">
            {siteContent.hero.title}
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl mb-4 font-light tracking-wide text-amber-100">
            {siteContent.hero.subtitle}
          </p>
          <p className="max-w-2xl mx-auto text-base md:text-lg mb-8 text-gray-200 leading-relaxed">
            {siteContent.hero.description}
          </p>
          <Button 
            asChild 
            size="lg" 
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-2xl transition-all hover:scale-105"
          >
            <a href={siteContent.hero.ctaHref}>{siteContent.hero.ctaText}</a>
          </Button>
        </div>
      </section>

      {/* Menu Highlights Section */}
      <section id="menu" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              {siteContent.menuHighlights.title}
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              {siteContent.menuHighlights.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {siteContent.menuHighlights.items.map((item, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 hover:border-amber-400">
                <div className="relative h-64 w-full">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                  {item.popular && (
                    <Badge className="absolute top-4 right-4 bg-amber-600 hover:bg-amber-700 text-white">
                      Popular
                    </Badge>
                  )}
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="font-serif text-2xl text-gray-900">{item.name}</CardTitle>
                    <span className="text-2xl font-bold text-amber-600">{item.price}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-gray-600 leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-32 bg-gradient-to-br from-amber-100 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={siteContent.about.image}
                alt={siteContent.about.title}
                fill
                className="object-cover"
              />
            </div>
            
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  {siteContent.about.title}
                </h2>
                <p className="text-xl text-amber-700 font-medium mb-6">
                  {siteContent.about.subtitle}
                </p>
              </div>
              
              {siteContent.about.content.map((paragraph, index) => (
                <p key={index} className="text-gray-700 leading-relaxed text-lg">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              {siteContent.services.title}
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              {siteContent.services.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {siteContent.services.items.map((service, index) => (
              <Card key={index} className="text-center p-8 hover:shadow-xl transition-all border-2 hover:border-amber-400">
                <CardHeader>
                  <div className="text-6xl mb-4">{service.icon}</div>
                  <CardTitle className="font-serif text-2xl text-gray-900 mb-2">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-gray-600 leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 md:py-32 bg-gradient-to-br from-orange-50 to-amber-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              {siteContent.gallery.title}
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              {siteContent.gallery.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
            {siteContent.gallery.images.map((image, index) => (
              <div 
                key={index} 
                className={`relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 ${
                  index === 0 || index === 5 ? 'md:col-span-1 md:row-span-2 h-[400px]' : 'h-[200px] md:h-[196px]'
                }`}
              >
                <Image
                  src={image.url}
                  alt={image.alt}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Hours Section */}
      <section id="location" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              {siteContent.location.title}
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              {siteContent.location.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-2xl shadow-lg">
              <h3 className="font-serif text-3xl font-bold text-gray-900 mb-6">Our Location</h3>
              <p className="text-xl text-gray-700 mb-8 font-medium">
                {siteContent.location.address}
              </p>
              
              <div className="space-y-4">
                <h4 className="font-serif text-2xl font-bold text-gray-900">Opening Hours</h4>
                {siteContent.location.hours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center py-3 border-b border-amber-200">
                    <span className="font-medium text-gray-800">{schedule.day}</span>
                    <span className="text-amber-700 font-semibold">{schedule.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative h-[400px] md:h-full min-h-[400px] rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                src={siteContent.location.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-600 to-orange-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            {siteContent.cta.title}
          </h2>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-amber-50">
            {siteContent.cta.subtitle}
          </p>
          <Button 
            asChild 
            size="lg" 
            className="bg-white hover:bg-gray-100 text-amber-700 px-8 py-6 text-lg font-semibold rounded-full shadow-2xl transition-all hover:scale-105"
          >
            <a href={siteContent.cta.buttonHref}>{siteContent.cta.buttonText}</a>
          </Button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              {siteContent.contact.title}
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              {siteContent.contact.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-2xl">
                <h3 className="font-serif text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Email</p>
                    <a href={`mailto:${siteContent.contact.email}`} className="text-lg text-amber-700 hover:text-amber-800 font-medium">
                      {siteContent.contact.email}
                    </a>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Phone</p>
                    <a href={`tel:${siteContent.contact.phone}`} className="text-lg text-amber-700 hover:text-amber-800 font-medium">
                      {siteContent.contact.phone}
                    </a>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Location</p>
                    <p className="text-lg text-gray-800 font-medium">
                      {siteContent.business.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-2xl">
                <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">Business Hours</h3>
                <div className="space-y-3">
                  {siteContent.location.hours.map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-gray-700">{schedule.day}</span>
                      <span className="text-amber-700 font-semibold">{schedule.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <Card className="p-8 shadow-xl border-2">
              <form 
                action={`mailto:${siteContent.contact.email}`}
                method="post"
                encType="text/plain"
                className="space-y-6"
              >
                <div className="space-y-2">
                  <Label htmlFor="name">{siteContent.contact.formFields.name}</Label>
                  <Input 
                    id="name" 
                    name="name" 
                    required 
                    className="border-gray-300 focus:border-amber-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">{siteContent.contact.formFields.email}</Label>
                  <Input 
                    id="email" 
                    name="email" 
                    type="email" 
                    required 
                    className="border-gray-300 focus:border-amber-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">{siteContent.contact.formFields.phone}</Label>
                  <Input 
                    id="phone" 
                    name="phone" 
                    type="tel" 
                    required 
                    className="border-gray-300 focus:border-amber-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="orderType">{siteContent.contact.formFields.orderType}</Label>
                  <Select name="orderType" required>
                    <SelectTrigger className="border-gray-300 focus:border-amber-500">
                      <SelectValue placeholder="Select order type" />
                    </SelectTrigger>
                    <SelectContent>
                      {siteContent.contact.orderTypes.map((type, index) => (
                        <SelectItem key={index} value={type.toLowerCase().replace(/\s+/g, '-')}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">{siteContent.contact.formFields.message}</Label>
                  <Textarea 
                    id="message" 
                    name="message" 
                    rows={5} 
                    required 
                    className="border-gray-300 focus:border-amber-500"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white py-6 text-lg font-semibold"
                >
                  Send Message
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4">
            <h3 className="font-serif text-3xl font-bold">{siteContent.business.name}</h3>
            <p className="text-amber-300 text-lg">{siteContent.footer.tagline}</p>
            <p className="text-gray-400">{siteContent.footer.location}</p>
            <div className="flex justify-center gap-8 text-sm text-gray-400">
              <a href={`mailto:${siteContent.business.email}`} className="hover:text-amber-400 transition-colors">
                {siteContent.business.email}
              </a>
              <a href={`tel:${siteContent.business.phone}`} className="hover:text-amber-400 transition-colors">
                {siteContent.business.phone}
              </a>
            </div>
            <p className="text-sm text-gray-500 pt-8 border-t border-gray-700">
              {siteContent.footer.copyright}
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
