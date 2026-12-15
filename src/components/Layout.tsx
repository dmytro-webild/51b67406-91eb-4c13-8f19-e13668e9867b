import { Outlet } from "react-router-dom";
import NavbarSlashLinks from "@/components/navbars/NavbarSlashLinks";
import FooterWordmarkMarquee from "@/components/sections/footer/FooterWordmarkMarquee";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSlashLinks
          brand="Goraya Dairy Farm"
          navItems={[
            {
              name: "About Us",
              href: "#about"
            },
            {
              name: "Our Products",
              href: "#product"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "FAQs",
              href: "#faq-slash-list"
            },
            {
              name: "Contact",
              href: "#contact-reserve-form"
            }
          ]}
          primaryButton={{
            text: "Call Now",
            href: "tel:+919876543210"
          }}
          introDelay={3}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterWordmarkMarquee
          wordmark="Goraya Dairy Farm"
          stickerText="100% Pure Milk"
          newsletterTitle="Get Fresh Dairy Updates"
          emailLabel="Email*"
          emailPlaceholder="you@email.com"
          submitText="Subscribe"
          imageSrc="https://img.b2bpic.net/free-photo/bottles-milk-arrangement-still-life_23-2150642901.jpg?_wi=2"
          imageAlt="Fresh milk bottles delivered daily from Goraya Dairy Farm"
          caption="/Pure farm fresh dairy delivered to your doorstep"
          columns={[
            {
              title: "Contact",
              items: [
                {
                  label: "+91 98765 43210",
                  href: "tel:+919876543210"
                },
                {
                  label: "WhatsApp Us",
                  href: "https://wa.me/919876543210"
                }
              ]
            },
            {
              title: "Hours",
              items: [
                {
                  label: "5:00 AM - 9:00 AM Morning"
                },
                {
                  label: "5:00 PM - 8:00 PM Evening"
                }
              ]
            },
            {
              title: "Explore",
              items: [
                {
                  label: "About Us",
                  href: "#about"
                },
                {
                  label: "Our Products",
                  href: "#product"
                },
                {
                  label: "Customer Reviews",
                  href: "#testimonial"
                },
                {
                  label: "Order Delivery",
                  href: "#contact-reserve-form"
                }
              ]
            },
            {
              title: "Help",
              items: [
                {
                  label: "FAQs",
                  href: "#faq-slash-list"
                },
                {
                  label: "Quality Guarantee",
                  href: "#about"
                }
              ]
            },
            {
              title: "Socials",
              items: [
                {
                  label: "Facebook",
                  href: "#"
                },
                {
                  label: "Instagram",
                  href: "#"
                },
                {
                  label: "WhatsApp Direct",
                  href: "https://wa.me/919876543210"
                }
              ]
            }
          ]}
          copyright="© 2026 Goraya Dairy Farm. All rights reserved."
          credit="Pure Milk, Fresh Future."
          successText="Thank you for joining our fresh daily list!"
          sendingText="Subscribing..."
          errorText="Could not subscribe. Please call +91 98765 43210 directly."
          ariaLabel="Footer navigation and contact details"
        />
      </footer>
    </div>
  );
}
