import HeroWordmarkWindow from "@/components/sections/hero/HeroWordmarkWindow";
import AboutScatteredPolaroids from "@/components/sections/about/AboutScatteredPolaroids";
import ProductBestsellerTrack from "@/components/sections/product/ProductBestsellerTrack";
import TestimonialVideoCoverflow from "@/components/sections/testimonial/TestimonialVideoCoverflow";
import GalleryCornerMasks from "@/components/sections/gallery/GalleryCornerMasks";
import FaqSlashList from "@/components/sections/faq/FaqSlashList";
import ContactReserveForm from "@/components/sections/contact/ContactReserveForm";
import LoaderPanelFlick from "@/components/loaders/LoaderPanelFlick";

export default function HomePage() {
  return (
    <>
      <LoaderPanelFlick
        images={[
          "photo://pakistani basmati rice grains in burlap sack",
          "photo://cooking oil bottles and ghee canisters on supermarket shelf",
          "photo://dry spices haldi lal mirch and shan masala packets",
          "photo://pakistani pulses daal chana moong masoor in bowls",
          "photo://pakistani biscuits lays chips and snacks on shelf"
        ]}
        label="/ Sohail General Store"
        caption="/ Abbas Colony Main Bazar Jagna, Gujranwala"
      />

      <div id="hero" data-webild-section="HeroWordmarkWindow" data-webild-section-id="HeroWordmarkWindow-1" data-section="hero" data-scene>
        <HeroWordmarkWindow
          title="Sohail General Store"
          description="Your trusted neighborhood Kiryana & Superstore in Abbas Colony Main Bazar Jagna, Gujranwala. Premium Rice (4-6 types), fresh Daalls, Cooking Oils, Ghee, Kitchen Dry Masalas, Lays, Pakistani Biscuits & Everyday Cosmetics."
          imageSrc="photo://pakistani grocery store counter with spices and rice"
          imageAlt="Sohail General Store front in Abbas Colony Main Bazar Jagna Gujranwala"
          leftLabel="/ Jagna Gujranwala"
          rightLabel="/ Explore Items"
          marquee={[
            "4-6 Rice Varieties",
            "Clean Daalls & Pulses",
            "Sufi & Dalda Oils & Ghee",
            "National & Shan Spices",
            "Lays & Pakistani Biscuits",
            "Everyday Cosmetics"
          ]}
          primaryButton={{
            text: "Order Now: ",
            href: ""
          }}
          introDelay={3}
          handoff
        />
      </div>

      <div id="about" data-webild-section="AboutScatteredPolaroids" data-webild-section-id="AboutScatteredPolaroids-1" data-section="about">
        <AboutScatteredPolaroids
          label="Abbas Colony Main Bazar Jagna"
          title="Fresh Stock, Genuine Quality & Fair Rates Everyday"
          items={[
            {
              imageSrc: "photo://pakistani basmati rice sacks super kernel",
              imageAlt: "Sacks of premium Super Kernel and 1121 Basmati Rice",
              caption: "6 Varieties of Pure Basmati Rice",
              sticker: "4-6 Rice Types"
            },
            {
              imageSrc: "photo://pakistani pulses daal chana moong masoor",
              imageAlt: "Clean stone-free yellow and red pulses in bowls",
              caption: "Clean, Stone-Free Daalls & Pulses",
              sticker: "Fresh Stock"
            },
            {
              imageSrc: "photo://cooking oil banaspati ghee canisters dalda sufi",
              imageAlt: "Canisters of Sufi Ghee and Dalda Cooking Oil",
              caption: "Sufi, Dalda & Habib Oils & Ghee",
              sticker: "Wholesale Rates"
            },
            {
              imageSrc: "photo://shan national spice packets dry masalas haldi mirch",
              imageAlt: "Dry kitchen spices, Shan & National recipe mixes",
              caption: "Pure Kitchen Spices & Masalas",
              sticker: "Kitchen Essentials"
            },
            {
              imageSrc: "photo://pakistani biscuits lays chips kurkure sooper",
              imageAlt: "Snack shelf with Lays, Sooper biscuits and Kurkure",
              caption: "Lays, Sooper Biscuits & Snacks",
              sticker: "Daily Fresh"
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="ProductBestsellerTrack" data-webild-section-id="ProductBestsellerTrack-1" data-section="product" data-scene>
        <ProductBestsellerTrack
          label="/ Kitchen & Home Essentials"
          title="Rice, Pulses, Ghee, Masalas, Snacks & Cosmetics"
          items={[
            {
              name: "Super Kernel Basmati Rice",
              price: "Rs. 320 / kg",
              imageSrc: "photo://super kernel basmati long grain rice",
              imageAlt: "Extra long grain Super Kernel Basmati Rice"
            },
            {
              name: "1121 Steam Basmati Rice",
              price: "Rs. 340 / kg",
              imageSrc: "photo://raw aromatic basmati rice",
              imageAlt: "Aromatic 1121 Steam Basmati Rice"
            },
            {
              name: "Daal Chana & Daal Moong",
              price: "Rs. 260 / kg",
              imageSrc: "photo://yellow split daal moong and chana in wooden bowl",
              imageAlt: "High quality yellow Daal Moong and Daal Chana"
            },
            {
              name: "Daal Masoor & Daal Mash",
              price: "Rs. 280 / kg",
              imageSrc: "photo://red masoor lentils and white mash daal",
              imageAlt: "Pure red Daal Masoor and white Daal Mash"
            },
            {
              name: "Sufi & Dalda Banaspati Ghee",
              price: "Rs. 520 / L",
              imageSrc: "photo://cooking oil bottles and ghee tin packaging",
              imageAlt: "Sufi and Dalda Banaspati Ghee packaging"
            },
            {
              name: "Dry Spices (Haldi, Mirch, Zeera)",
              price: "Rs. 150 / pack",
              imageSrc: "photo://red chilli turmeric cumin powder spices",
              imageAlt: "Pure ground Haldi, Lal Mirch and Zeera dry masalas"
            },
            {
              name: "Pakistani Biscuits & Lays Chips",
              price: "Rs. 50 - 150",
              imageSrc: "photo://lays chips and sooper biscuits packets",
              imageAlt: "Lays chips, Sooper, Prince and Rio biscuits"
            },
            {
              name: "Everyday Cosmetics & Soaps",
              price: "Rs. 120 - 450",
              imageSrc: "photo://beauty soaps shampoos and lotions",
              imageAlt: "Brand soaps, shampoos, skin lotions and toothpaste"
            }
          ]}
          button={{
            text: "Order via Phone / Call",
            href: "#contact-reserve-form"
          }}
        />
      </div>

      <div id="gallery-corner-masks" data-webild-section="GalleryCornerMasks" data-webild-section-id="GalleryCornerMasks-1" data-section="gallery-corner-masks">
        <GalleryCornerMasks
          label="Our Special Rice Collection"
          title="6 Premium Basmati Rice Varieties Available Daily"
          ariaLabel="Sohail General Store 6 Rice Varieties"
          items={[
            {
              imageSrc: "photo://raw white basmati rice long grain",
              imageAlt: "1. Super Kernel Basmati Rice",
              caption: "1. Super Kernel Basmati (Aged & Fragrant)"
            },
            {
              imageSrc: "photo://steam basmati rice 1121 extra long",
              imageAlt: "2. 1121 Steam Basmati Rice",
              caption: "2. 1121 Steam Basmati (Non-sticky, Long Grain)"
            },
            {
              imageSrc: "photo://kainat 1121 basmati rice",
              imageAlt: "3. Kainat 1121 Basmati Rice",
              caption: "3. Kainat 1121 Rice (Export Quality)"
            },
            {
              imageSrc: "photo://golden sella basmati rice",
              imageAlt: "4. Super Sella Basmati Rice",
              caption: "4. Super Sella Basmati (Perfect for Biryani)"
            },
            {
              imageSrc: "photo://broken basmati rice tota",
              imageAlt: "5. Tota / Broken Basmati Rice",
              caption: "5. Tota / Broken Rice (For Kheer & Khichdi)"
            },
            {
              imageSrc: "photo://brown basmati whole grain rice",
              imageAlt: "6. Whole Grain Brown Basmati Rice",
              caption: "6. Whole Grain Brown Rice (Healthy Choice)"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialVideoCoverflow" data-webild-section-id="TestimonialVideoCoverflow-1" data-section="testimonial">
        <TestimonialVideoCoverflow
          label="Neighborhood Reviews"
          title="What Abbas Colony & Jagna Residents Say"
          items={[
            {
              name: "Muhammad Tariq",
              caption: "Resident, Abbas Colony Jagna",
              quote: "Sohail General Store always has the best 1121 Steam Basmati rice and fresh Daalls. Very honest weighing and reasonable prices.",
              imageSrc: "photo://pakistani man smiling in market",
              imageAlt: "Customer Muhammad Tariq in Gujranwala"
            },
            {
              name: "Mrs. Shahid",
              caption: "Homemaker, Main Bazar Jagna",
              quote: "I buy all my kitchen spices, Sufi Ghee, Shan masalas, and daily soaps from Sohail Store. Quick home delivery as well!",
              imageSrc: "photo://pakistani family woman shopping groceries",
              imageAlt: "Customer Mrs. Shahid shopping"
            },
            {
              name: "Rana Usman",
              caption: "Local Resident, Gujranwala",
              quote: "Great variety of Lays, Sooper biscuits for kids and genuine Dalda oil. Highly recommended store in Jagna!",
              imageSrc: "photo://happy customer with grocery bag",
              imageAlt: "Customer Rana Usman"
            },
            {
              name: "Chaudhry Bilal",
              caption: "Abbas Colony Resident",
              quote: "They carry 6 different types of rice so you can pick whatever fits your budget. Excellent service by brother Sohail.",
              imageSrc: "photo://pakistani gentleman smiling customer",
              imageAlt: "Customer Chaudhry Bilal"
            }
          ]}
        />
      </div>

      <div id="faq-slash-list" data-webild-section="FaqSlashList" data-webild-section-id="FaqSlashList-1" data-section="faq-slash-list">
        <FaqSlashList
          label="/ Store FAQ"
          title="Questions Answered for Our Valued Customers"
          description="Everything you need to know about our products, rates, location in Jagna Gujranwala, and home delivery."
          imageSrc="photo://pakistani grocery shop shelves organized"
          imageAlt="Clean organized shelves at Sohail General Store"
          sticker="Jagna Gujranwala"
          items={[
            {
              title: "Where is Sohail General Store located?",
              description: "We are located at Abbas Colony Main Bazar, Jagna, Gujranwala, Punjab, Pakistan. Conveniently accessible for all nearby residents."
            },
            {
              title: "What types of rice do you offer?",
              description: "We stock 6 distinct types: Super Kernel Basmati, 1121 Steam Basmati, Kainat 1121, Super Sella (Biryani Rice), Broken Basmati (Tota for Khichdi/Kheer), and Healthy Brown Rice."
            },
            {
              title: "Do you have all major pulses (Daalls), Ghee, and Masalas?",
              description: "Yes! We stock fresh, clean Daal Chana, Daal Moong, Daal Masoor, Daal Mash, Black Chana, Rajma, Sufi Ghee, Dalda Oil, Habib Ghee, plus Shan & National dry masalas."
            },
            {
              title: "Are snacks, Lays, biscuits, and daily cosmetics available?",
              description: "Absolutely. We carry fresh stocks of Lays chips, Sooper, Prince, Rio biscuits, Nimko, as well as daily cosmetics like Lux, Sufi soaps, Sunsilk shampoos, lotions, and toothpastes."
            },
            {
              title: "Do you offer home delivery in Abbas Colony and Jagna?",
              description: "Yes! Simply call us at  or send your grocery list on WhatsApp to get fast delivery at your doorstep."
            }
          ]}
        />
      </div>

      <div id="contact-reserve-form" data-webild-section="ContactReserveForm" data-webild-section-id="ContactReserveForm-1" data-section="contact-reserve-form">
        <ContactReserveForm
          label="Order Groceries"
          title="Place Your Home Delivery Order"
          description="Contact Sohail General Store today for quick delivery of rice, daalls, ghee, masalas, snacks, and cosmetics in Abbas Colony Main Bazar Jagna, Gujranwala."
          submitText="Submit Grocery Order"
          successText="Thank you! We received your order and will call to confirm."
          sendingText="Submitting..."
          errorText="Could not send. Please call  directly."
          details={[
            "Address: Abbas Colony Main Bazar Jagna, Gujranwala",
            "Call / WhatsApp: ",
            "Timings: 7:00 AM - 11:00 PM (Daily)"
          ]}
          imageSrc="photo://pakistani grocery store counter with spices and rice"
          imageAlt="Sohail General Store front in Abbas Colony Jagna Gujranwala"
          stickerText="Free Delivery"
          labels={{
            name: "Full Name",
            email: "Phone / WhatsApp Number",
            date: "Delivery Date",
            guests: "Total Order Weight / Items",
            note: "Grocery Items List / Address in Abbas Colony"
          }}
        />
      </div>
    </>
  );
}
