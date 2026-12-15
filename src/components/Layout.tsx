import { Outlet } from "react-router-dom";
import NavbarSlashLinks from "@/components/navbars/NavbarSlashLinks";
import FooterWordmarkMarquee from "@/components/sections/footer/FooterWordmarkMarquee";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSlashLinks
          brand="Sohail General Store"
          navItems={[
            {
              name: "About Store",
              href: "#about"
            },
            {
              name: "Grocery Items",
              href: "#product"
            },
            {
              name: "6 Rice Varieties",
              href: "#gallery-corner-masks"
            },
            {
              name: "Store Reviews",
              href: "#testimonial"
            },
            {
              name: "FAQs",
              href: "#faq-slash-list"
            },
            {
              name: "Order / Contact",
              href: "#contact-reserve-form"
            }
          ]}
          primaryButton={{
            text: "Call Store: 03456541412",
            href: "tel:03456541412"
          }}
          introDelay={3}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterWordmarkMarquee
          wordmark="Sohail General Store"
          stickerText="Main Bazar Jagna"
          newsletterTitle="Get Daily Rate Updates & Offers"
          emailLabel="Mobile / WhatsApp Number*"
          emailPlaceholder=""
          submitText="Get Rate Updates"
          imageSrc="https://img.b2bpic.net/free-photo/close-up-ancient-greece-ingredients_23-2151026703.jpg"
          imageAlt="Close up on ancient greece ingredients"
          caption="/Abbas Colony Main Bazar Jagna, Gujranwala, Punjab, Pakistan"
          columns={[
            {
              title: "Address",
              items: [
                {
                  label: "Abbas Colony Main Bazar Jagna"
                },
                {
                  label: "Gujranwala, Punjab, Pakistan"
                }
              ]
            },
            {
              title: "Contact",
              items: [
                {
                  label: "Phone: 03456541412",
                  href: "tel:03456541412"
                },
                {
                  label: "WhatsApp:  03-456541412",
                  href: "https://wa.me/923456541412"
                }
              ]
            },
            {
              title: "Timings",
              items: [
                {
                  label: "7:00 AM - 11:00 PM Daily"
                },
                {
                  label: "Open 7 Days a Week"
                }
              ]
            },
            {
              title: "Categories",
              items: [
                {
                  label: "Rice (4-6 Types)",
                  href: "#gallery-corner-masks"
                },
                {
                  label: "Daalls & Pulses",
                  href: "#product"
                },
                {
                  label: "Ghee & Oils",
                  href: "#product"
                },
                {
                  label: "Dry Masalas & Spices",
                  href: "#product"
                },
                {
                  label: "Lays & Biscuits",
                  href: "#product"
                },
                {
                  label: "Everyday Cosmetics",
                  href: "#product"
                }
              ]
            }
          ]}
          copyright="© 2026 Sohail General Store. All rights reserved."
          credit="Abbas Colony Main Bazar Jagna, Gujranwala."
          successText="Thank you! We will update you with current grocery prices."
          sendingText="Submitting..."
          errorText="Could not register. Please call 03456541412 directly."
          ariaLabel="Footer navigation and contact details"
        />
      </footer>
    </div>
  );
}
