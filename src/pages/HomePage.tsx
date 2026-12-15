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
          "https://img.b2bpic.net/free-photo/bottles-milk-arrangement-still-life_23-2150642901.jpg",
          "https://img.b2bpic.net/free-photo/herd-cows-lying-grazing-grassy-pasture-farm_181624-30769.jpg",
          "https://img.b2bpic.net/free-photo/bottles-milk-arrangement-still-life_23-2150642900.jpg",
          "https://img.b2bpic.net/free-photo/fresh-cottage-cheese-blue-tablecloth-background_123827-20470.jpg",
          "https://img.b2bpic.net/free-photo/ortrait-young-redhead-woman-holding-bottle-with-milk_171337-15672.jpg"
        ]}
        label="/ Fresh morning milking"
        caption="/ 100% pure organic dairy"
      />

      <div id="hero" data-webild-section="HeroWordmarkWindow" data-webild-section-id="HeroWordmarkWindow-1" data-section="hero" data-scene>
        <HeroWordmarkWindow
          title="Goraya Dairy"
          description="Pure organic milk and dairy delivered fresh from our farm to your home daily."
          imageSrc="https://img.b2bpic.net/free-photo/bottles-milk-arrangement-still-life_23-2150642901.jpg?_wi=1"
          imageAlt="milk bottles in wooden crate"
          leftLabel="/Since 1998"
          rightLabel="/Scroll down"
          marquee={[
            "100% Pure Raw Milk",
            "Farm Fresh Daily",
            "Doorstep Delivery"
          ]}
          introDelay={3}
          handoff
        />
      </div>

      <div id="about" data-webild-section="AboutScatteredPolaroids" data-webild-section-id="AboutScatteredPolaroids-1" data-section="about">
        <AboutScatteredPolaroids
          label="Pure & Fresh Daily"
          title="Our Commitment to Pure Dairy"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/herd-cows-grazing-pasture-daytime_181624-24132.jpg",
              imageAlt: "cows grazing on green pasture",
              caption: "Grazing on open green fields",
              sticker: "100% pure milk"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/herd-cows-lying-grazing-grassy-pasture-farm_181624-30769.jpg",
              imageAlt: "herd of cows in pasture",
              caption: "Glass bottles delivered fresh"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/farmer-taking-care-pigs-sty_23-2148200848.jpg",
              imageAlt: "Farmer taking care of pigs in a sty",
              caption: "Nourished with organic fodder",
              sticker: "farm fresh"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/brown-white-cows-beautiful-green-alpine-meadow-austria-mountains-background_661209-187.jpg",
              imageAlt: "cows on green alpine meadow",
              caption: "Fresh handmade cottage cheese"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/breakfast-with-raspberries-dairy-products_23-2148211460.jpg",
              imageAlt: "raspberries and dairy products",
              caption: "Pure milk without additives"
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="ProductBestsellerTrack" data-webild-section-id="ProductBestsellerTrack-1" data-section="product" data-scene>
        <ProductBestsellerTrack
          label="/Our Produce"
          title="Fresh & Nutritious Dairy Collection"
          items={[
            {
              name: "Whole Milk",
              price: "260 per kg",
              imageSrc: "https://img.b2bpic.net/free-photo/bottles-milk-arrangement-still-life_23-2150642896.jpg",
              imageAlt: "glass milk bottles and jug"
            },
            {
              name: "Farm Yogurt",
              price: "$4.00",
              imageSrc: "https://img.b2bpic.net/free-photo/yogurt-with-berries-muesli-breakfast-bowl-isolated-white-background_123827-22944.jpg",
              imageAlt: "Yogurt with berries and muesli for breakfast in bowl isolated on white background"
            },
            {
              name: "Cottage Cheese",
              price: "700 per kg",
              imageSrc: "https://img.b2bpic.net/free-photo/dairy-products-arrangement-top-view_23-2148601729.jpg",
              imageAlt: "assortment of dairy products"
            },
            {
              name: "Fresh Cream",
              price: "1400 per kg",
              imageSrc: "https://img.b2bpic.net/free-photo/metallic-bucket-full-healthy-chocolate-pads-corn-flakes-with-glass-jug-milk_114579-68558.jpg",
              imageAlt: "cereal and milk for breakfast"
            },
            {
              name: "Desi Eggs",
              price: "35.00 each",
              imageSrc: "https://img.b2bpic.net/free-photo/metal-basket-raw-chicken-eggs-marble-surface_114579-43877.jpg",
              imageAlt: "Metal basket of raw chicken eggs on marble surface."
            },
            {
              name: "Fresh Butter",
              price: "600 per kg",
              imageSrc: "https://img.b2bpic.net/free-photo/cheese-appetizer_23-2148145230.jpg",
              imageAlt: "cheese appetizer on a wooden table"
            },
            {
              name: "Special Milk",
              price: "260 per kg ",
              imageSrc: "https://img.b2bpic.net/free-photo/bottles-milk-arrangement-still-life_23-2150642900.jpg",
              imageAlt: "milk bottles and metal bucket"
            }
          ]}
          button={{
            text: "Call to Order",
            href: "#contact-reserve-form"
          }}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialVideoCoverflow" data-webild-section-id="TestimonialVideoCoverflow-1" data-section="testimonial">
        <TestimonialVideoCoverflow
          label="Happy Customers"
          title="What Our Families Say"
          items={[
            {
              name: "Sonia S.",
              caption: "Homemaker & Daily Customer",
              quote: "The milk is incredibly fresh and pure, just as promised.",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-beautiful-woman-bathrobe-eating-cereals-breakfast-leans-kitchen-worktop_1258-193214.jpg",
              imageAlt: "Portrait of young beautiful woman in bathrobe eating cereals for breakfast leans on kitchen worktop"
            },
            {
              name: "Rahul V.",
              caption: "Customer since 2022",
              quote: "Reliable quality and great customer support from Goraya Dairy.",
              imageSrc: "https://img.b2bpic.net/free-photo/milk-cereals_23-2147987777.jpg",
              imageAlt: "Milk and cereals"
            },
            {
              name: "Anita G.",
              caption: "Parent of two",
              quote: "My kids love the milk! It's the freshest we've found.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-supermarket-with-vegetables-fruits-buying-groceries_169016-19326.jpg",
              imageAlt: "mother and child with milk"
            },
            {
              name: "Vikram S.",
              caption: "Working Professional",
              quote: "Professional delivery and authentic taste. Highly recommended.",
              imageSrc: "https://img.b2bpic.net/free-photo/senior-man-drinking-goat-milk_23-2148673069.jpg",
              imageAlt: "senior man drinking a glass of milk"
            },
            {
              name: "Meera K.",
              caption: "Loyal Customer",
              quote: "I have been a regular customer for years. Absolutely pure.",
              imageSrc: "https://img.b2bpic.net/free-photo/smiley-girl-holding-glass-milk-with-copy-space_23-2148399091.jpg",
              imageAlt: "young woman holding glass of milk"
            }
          ]}
        />
      </div>

      <div id="gallery-corner-masks" data-webild-section="GalleryCornerMasks" data-webild-section-id="GalleryCornerMasks-1" data-section="gallery-corner-masks">
        <GalleryCornerMasks
          label="Community Partners"
          title="Trusted by Local Families & Partners"
          ariaLabel="Goraya Dairy Farm community gallery"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-shot-cows-grazing-farm-grassland_181624-59078.jpg",
              imageAlt: "Beautiful shot of cows grazing in a farm grassland",
              caption: "Our Pure Pasture Cows"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/bottles-milk-arrangement-still-life_23-2150642889.jpg",
              imageAlt: "Bottles of milk arrangement still life",
              caption: "Fresh Daily Milk Delivery"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/bottle-with-glass-milk-butter-cake-white-wooden-table_1150-6103.jpg",
              imageAlt: "Bottle with glass of milk and butter cake on white wooden table."
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/fresh-cottage-cheese-blue-tablecloth-background_123827-20470.jpg",
              imageAlt: "cottage cheese on a wooden spoon",
              caption: "Organic Farm Cottage Cheese"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-cheese-composition-black-background_23-2148432605.jpg",
              imageAlt: "Top view cheese composition on black background"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/happy-ethnic-curly-woman-drinks-lactose-free-beverage-holds-bottle-almond-coconut-milk-looks-upwards-smiles-positively-isolated-blue-wall-copy-space-your-information_273609-38305.jpg",
              imageAlt: "Happy ethnic curly woman drinks lactose free beverage, holds bottle of almond or coconut milk, looks upwards, smiles positively, isolated over blue wall, copy space for your information",
              caption: "Trusted by Local Families"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/vertical-shot-white-calves-farm_181624-18195.jpg",
              imageAlt: "Vertical shot of white calves in the farm"
            }
          ]}
        />
      </div>

      <div id="faq-slash-list" data-webild-section="FaqSlashList" data-webild-section-id="FaqSlashList-1" data-section="faq-slash-list">
        <FaqSlashList
          label="/FAQ"
          title="Common Questions"
          description="Everything you need to know about our daily organic milk delivery and farm freshness."
          sticker="pure & fresh"
          items={[
            {
              title: "Where is Goraya Dairy Farm located?",
              description: "Our farm is situated in the clean countryside nearby, where our cattle graze on natural green pastures daily."
            },
            {
              title: "Do you offer early morning daily delivery?",
              description: "Yes, we deliver farm-fresh milk directly to your doorstep every morning within 24 hours of milking."
            },
            {
              title: "Are your dairy products 100% organic?",
              description: "All our milk and dairy items are completely pure, organic, and unadulterated with no added chemicals."
            },
            {
              title: "How do I start a milk subscription?",
              description: "Simply call us at +91 98765 43210 to arrange your daily morning delivery schedule with our team."
            }
          ]}
        />
      </div>

      <div id="contact-reserve-form" data-webild-section="ContactReserveForm" data-webild-section-id="ContactReserveForm-1" data-section="contact-reserve-form">
        <ContactReserveForm
          label="Get Started"
          title="Order Fresh Dairy Delivery"
          description="Contact Goraya Dairy Farm today for daily doorstep delivery of pure, organic milk and fresh dairy products."
          submitText="Submit Request"
          successText="Thank you, we will call you shortly."
          sendingText="Sending..."
          errorText="Could not send, please try again."
          details={[
            "Call: 03474215130",
            "Daily Delivery: 5 AM - 11 AM"
          ]}
          imageAlt="Fresh glass milk bottles in wooden crate"
          stickerText="100% Pure Milk"
          labels={{
            name: "Full Name",
            email: "Phone Number",
            date: "Delivery Date",
            guests: "Quantity (Liters)",
            note: "Delivery Instructions"
          }}
        />
      </div>
    </>
  );
}
