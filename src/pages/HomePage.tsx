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
          "https://img.b2bpic.net/free-photo/top-view-perfect-long-rice-brown-pot-wooden-board-garlics-spike-spoon-gray-background_140725-159451.jpg",
          "https://img.b2bpic.net/free-photo/png-oil-plastic-bottle-sunflowers-isolated-white-background_185193-164224.jpg",
          "https://img.b2bpic.net/free-photo/view-spices-stucco-background_23-2148583700.jpg",
          "https://img.b2bpic.net/free-photo/red-yellow-green-lentils-brown-bowls-black-stone-table-top-view_176474-2113.jpg",
          "https://img.b2bpic.net/free-photo/top-view-mix-cookies-with-muffins-waffles-marshmallows-bread-sticks-black-wooden-background_141793-6726.jpg"
        ]}
        label="/ Sohail General Store"
        caption="/ Abbas Colony Main Bazar Jagna, Gujranwala"
      />

      <div id="hero" data-webild-section="HeroWordmarkWindow" data-webild-section-id="HeroWordmarkWindow-1" data-section="hero" data-scene>
        <HeroWordmarkWindow
          title="Sohail General Store"
          description="Your trusted neighborhood Kiryana & Superstore in Abbas Colony Main Bazar Jagna, Gujranwala. Premium Rice (4-6 types), fresh Daalls, Cooking Oils, Ghee, Kitchen Dry Masalas, Lays, Pakistani Biscuits & Everyday Cosmetics."
          imageSrc="https://img.b2bpic.net/free-photo/customer-waiting-packed-groceries_482257-76166.jpg"
          imageAlt="Customer waiting for packed groceries"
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
            text: "Order Now: 03456541412",
            href: "tel:03456541412"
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
              imageSrc: "https://img.b2bpic.net/free-photo/sack-rice-seed-with-white-rice-small-wooden-spoon-rice-plant_1150-35744.jpg",
              imageAlt: "a sack of rice seed with white rice on small wooden spoon and rice plant",
              caption: "6 Varieties of Pure Basmati Rice",
              sticker: "4-6 Rice Types"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/different-kinds-bean-seeds-lentil-peas-dishes-black_114579-39039.jpg",
              imageAlt: "Different kinds of bean seeds, lentil, peas in dishes on black .",
              caption: "Clean, Stone-Free Daalls & Pulses",
              sticker: "Fresh Stock"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/ghee-clarified-butter-jar-wooden-table-ai-generative_123827-24203.jpg",
              imageAlt: "Ghee or clarified butter in jar on wooden table AI generative",
              caption: "Sufi, Dalda & Habib Oils & Ghee",
              sticker: "Wholesale Rates"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/assorted-spices-kitchen-table_114579-6292.jpg",
              imageAlt: "Assorted spices on kitchen table",
              caption: "Pure Kitchen Spices & Masalas",
              sticker: "Kitchen Essentials"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-crackers-with-cutting-board-brown-wooden-horizontal-4_176474-1260.jpg",
              imageAlt: "Top view crackers with cutting board on brown wooden horizontal 4",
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
              imageSrc: "https://img.b2bpic.net/free-photo/long-grain-rice-piled-wooden-plate-marble-surface_114579-54724.jpg",
              imageAlt: "Long grain rice piled on a wooden plate on marble surface"
            },
            {
              name: "1121 Steam Basmati Rice",
              price: "Rs. 340 / kg",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-raw-rice-with-lemons-oil-dark-surface-raw-food-fruit-color_140725-82566.jpg",
              imageAlt: "Top view raw rice with lemons and oil on a dark surface raw food fruit color"
            },
            {
              name: "Daal Chana & Daal Moong",
              price: "Rs. 260 / kg",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-dried-corn-seeds-bowl-with-wooden-spoon-black-rustic-table_141793-6973.jpg",
              imageAlt: "Side view of dried corn seeds in a bowl with wooden spoon on black rustic table"
            },
            {
              name: "Daal Masoor & Daal Mash",
              price: "Rs. 280 / kg",
              imageSrc: "https://img.b2bpic.net/free-photo/red-yellow-lentils-bowls-with-wooden-cutting-board_176474-2115.jpg",
              imageAlt: "Red and yellow lentils in a bowls with wooden cutting board"
            },
            {
              name: "Sufi & Dalda Banaspati Ghee",
              price: "Rs. 520 / L",
              imageSrc: "https://img.b2bpic.net/free-photo/bottles-olive-oil_1398-5005.jpg",
              imageAlt: "Bottles of olive oil"
            },
            {
              name: "Dry Spices (Haldi, Mirch, Zeera)",
              price: "Rs. 150 / pack",
              imageSrc: "https://img.b2bpic.net/free-photo/bottom-view-bowls-with-spices-turmeric-pepper-powder-salt-black-pepper-table_140725-146069.jpg",
              imageAlt: "Bottom view bowls with spices turmeric pepper powder salt black pepper on table"
            },
            {
              name: "Pakistani Biscuits & Lays Chips",
              price: "Rs. 50 - 150",
              imageSrc: "https://img.b2bpic.net/free-photo/vegetables-arrangement-market_23-2149050775.jpg",
              imageAlt: "Vegetables arrangement in market"
            },
            {
              name: "Everyday Cosmetics & Soaps",
              price: "Rs. 120 - 450",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-natural-cream-concept_23-2148578692.jpg",
              imageAlt: "Front view of natural cream concept"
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
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-tasty-rice-meal-brown-small-pot-wooden-spoon-blue-table_140725-130461.jpg",
              imageAlt: "Side view of tasty rice meal in a brown small pot and wooden spoon on blue table",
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
              title: "Basmati . Adhwaar . And Every Best Quality Rice",
              description: "We stock all top varieties including Super Kernel Basmati, 1121 Steam Basmati, Kainat 1121, Adhwaar Basmati, Super Sella (Biryani Rice), Broken Basmati (Tota for Khichdi/Kheer), and every best quality rice in Gujranwala."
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
              description: "Yes! Simply call us at 03456541412 or send your grocery list on WhatsApp to get fast delivery at your doorstep."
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
          errorText="Could not send. Please call 03456541412 directly."
          details={[
            "Address: Abbas Colony Main Bazar Jagna, Gujranwala",
            "Call / WhatsApp: 03456541412",
            "Timings: 6:30 AM - 10:00 PM (Daily)"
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
