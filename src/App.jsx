import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Single-file one-page React app for a local tour agency
// Drop this into App.jsx (or App.jsx -> replace contents). Assumes Tailwind CSS is set up
// and framer-motion is installed: `npm i framer-motion`.

const tours = [
  {
    id: "santorini",
    title: "Santorini Cliffside Sunsets",
    desc:
      "Whitewashed villages, blue domes, and sunsets that make you forget notifications. Romantic escapes & sunset cruises.",
    img: "https://visitsantorini.travel/wp-content/uploads/2025/04/akrotiri-sunset-1536x1024.webp",
  },
  {
    id: "morocco",
    title: "Marrakech Market Adventures",
    desc:
      "Spice-scented alleys, handwoven textiles, and bargaining like your grandma taught you — culture-heavy day trips.",
    img: "https://eu-central.storage.cloudconvert.com/tasks/e98ac178-8c08-4e8c-a5e2-c733db10a9ea/5f4b6374fc39a19dee2802baba65536e.webp?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=cloudconvert-production%2F20251029%2Ffra%2Fs3%2Faws4_request&X-Amz-Date=20251029T164538Z&X-Amz-Expires=86400&X-Amz-Signature=0cdc5b5d3c1a25334a0618d38f67bdbd7ee7e354566ff4ea53e23707525cffcc&X-Amz-SignedHeaders=host&response-content-disposition=inline%3B%20filename%3D%225f4b6374fc39a19dee2802baba65536e.webp%22&response-content-type=image%2Fwebp&x-id=GetObject",
  },
  {
    id: "bali",
    title: "Bali Rice Terrace Retreats",
    desc:
      "Lush green terraces, surf lessons at dawn, and temples that silence your brain — wellness + exploration.",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=3",
  },
  {
    id: "iceland",
    title: "Icelandic Road Trip: Waterfalls & Glaciers",
    desc:
      "Drive the Ring Road, chase waterfalls, and pretend you like cold weather until you actually do.",
    img: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=4",
  },
  {
    id: "ethiopia",
    title: "Ethiopian Highlands & Cultural Tours",
    desc:
      "Local guides, coffee ceremonies, and landscapes older than your playlist. Authentic experiences for curious travellers.",
    img: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=5",
  },
  {
  id: "kenya-safari",
  title: "Kenya Safari Experience",
  desc: "Witness the Big Five across endless savannahs, guided by locals who know every roar and footprint.",
  img: "https://images.unsplash.com/photo-1508672019048-805c876b67e2?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=11",
},
{
  id: "maldives",
  title: "Maldives Ocean Paradise",
  desc: "Crystal waters, coral gardens, and quiet beaches that reset your mind and your phone notifications.",
  img: "https://media.istockphoto.com/id/1388367837/photo/woman-lying-on-crystal-water-over-reef-in-ocean.webp?a=1&b=1&s=612x612&w=0&k=20&c=pUsXHkdKcagLI8ftRwA2bGz3tP9mgs2NwhObLrTv0DQ=",
},
{
  id: "japan-cherry",
  title: "Cherry Blossoms of Kyoto",
  desc: "Walk through pink-lined streets, ancient temples, and tea houses that never rush your thoughts.",
  img: "https://images.unsplash.com/photo-1494884020746-bd961a27fdc6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fENoZXJyeSUyMEJsb3Nzb21zJTIwb2YlMjBLeW90b3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
},
{
  id: "peru-machu",
  title: "Machu Picchu Sunrise",
  desc: "Climb through ancient Incan trails and watch the sun ignite the lost city in golden light.",
  img: "https://media.istockphoto.com/id/1008478334/photo/sunrise-over-machu-picchu-mountain.webp?a=1&b=1&s=612x612&w=0&k=20&c=qB8HdJTi6c9DcBAHLIDPDWF6-_fCCu9awP4Fv0UBh-4=",
},
{
  id: "swiss-alps",
  title: "Swiss Alps Adventure",
  desc: "Ride trains through snow-capped peaks and villages that feel like they belong in a dream.",
  img: "https://images.unsplash.com/photo-1528827281426-e8e628634623?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3dpc3MlMjBhbHB8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500",
},
{
  id: "egypt-nile",
  title: "Cruise the Nile River",
  desc: "Sail past timeless temples and desert sunsets while learning stories older than any textbook.",
  img: "https://images.unsplash.com/photo-1716639154156-db53b75a22ad?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Q3J1aXNlJTIwdGhlJTIwTmlsZSUyMFJpdmV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500",
},
{
  id: "norway-fjords",
  title: "Norwegian Fjord Exploration",
  desc: "Cruise between towering cliffs, waterfalls, and quiet fishing towns that feel untouched by time.",
  img: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=17",
},
{
  id: "india-kerala",
  title: "Kerala Backwater Escape",
  desc: "Float through palm-lined canals, sip chai on a houseboat, and fall asleep to the sound of water.",
  img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=18",
},
{
  id: "paris-romance",
  title: "Paris City of Light",
  desc: "From sunrise croissants to night walks by the Seine, Paris is every love story waiting to happen.",
  img: "https://images.unsplash.com/photo-1740843184995-54fb8a4eec09?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fFBhcmlzJTIwQ2l0eSUyMG9mJTIwTGlnaHR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500",
},
{
  id: "thailand-islands",
  title: "Thailand Island Getaway",
  desc: "Snorkel turquoise lagoons, explore hidden caves, and unwind in beach huts kissed by ocean breeze.",
  img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=20",
},
{
  id: "italy-tuscany",
  title: "Tuscany Countryside Retreat",
  desc: "Vineyards, olive groves, and rolling hills that beg for slow mornings and long dinners.",
  img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=21",
},
{
  id: "newzealand",
  title: "New Zealand Wilderness Trails",
  desc: "Hike across dramatic peaks, turquoise lakes, and meadows that could be movie sets.",
  img: "https://images.unsplash.com/photo-1502786129293-79981df4e689?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=22",
},
{
  id: "brazil-rio",
  title: "Rio Carnival and Beaches",
  desc: "Colorful parades, samba energy, and beach sunsets that redefine the word celebration.",
  img: "https://images.unsplash.com/photo-1628004550522-02dc9cb7456e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fFJpbyUyMENhcm5pdmFsJTIwYW5kJTIwQmVhY2hlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
},
{
  id: "usa-grandcanyon",
  title: "Grand Canyon Hiking Tour",
  desc: "Feel the raw scale of nature as you trace trails carved by time and wind.",
  img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=24",
},
{
  id: "canada-banff",
  title: "Banff Mountain Lakes",
  desc: "Turquoise waters and pine forests set the scene for breathtaking hikes and calm reflection.",
  img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=25",
},
{
  id: "greece-athens",
  title: "Ancient Athens Discovery",
  desc: "Walk among marble pillars and myths that shaped western civilization.",
  img: "https://plus.unsplash.com/premium_photo-1661963222829-cf9572881843?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8QW5jaWVudCUyMEF0aGVucyUyMERpc2NvdmVyeXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
},
{
  id: "indonesia-komodo",
  title: "Komodo Island Expedition",
  desc: "Adventure through raw islands, pink beaches, and rare wildlife that sparks awe.",
  img: "https://plus.unsplash.com/premium_photo-1668883189361-9c754861dbd6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8S29tb2RvJTIwSXNsYW5kJTIwRXhwZWRpdGlvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
},
{
  id: "australia-sydney",
  title: "Sydney Coastal Adventures",
  desc: "From Bondi surf mornings to sunset ferries, Sydney brings life in vibrant color.",
  img: "https://media.istockphoto.com/id/2197892736/photo/sunset-sydney.webp?a=1&b=1&s=612x612&w=0&k=20&c=HwgslA_C6Y2wJmdZDPy97YVgq1bRygLEzcX3aY1Tk8Q=",
},
{
  id: "southafrica-cape",
  title: "Cape Town and Table Mountain",
  desc: "A city between mountain and ocean filled with energy, cuisine, and scenic wonders.",
  img: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=29",
},
{
  id: "morocco-desert",
  title: "Sahara Desert Camp",
  desc: "Ride camels through golden dunes and sleep under skies so full of stars it feels unreal.",
  img: "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=30",
}

];

const inspirations = [
  {
    id: 'island-hike',
    title: 'Hidden Island Hikes',
    img: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=11',
    blurb: 'A short hike to a hidden beach — perfect for sunrise photography and quiet thoughts.'
  },
  {
    id: 'desert-camp',
    title: 'Desert Nights & Stargazing',
    img: 'https://triumphadventure.es/wp-content/uploads/2023/04/parker-hilton-VtGLcivTXtk-unsplash-min-1536x1024.jpg',
    blurb: 'Camp under an unpolluted sky, learn local stories by the fire.'
  },
  {
    id: 'city-food',
    title: 'Street Food Crawl',
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=13',
    blurb: 'Taste the city — short tours, big flavors. Great conversion for food-loving travelers.'
  }
];

export default function App() {
  // index 0 is the active hero
  const [stack, setStack] = useState(tours);

  // when a card is clicked we bring it to front (index 0)
  function promoteToFront(id) {
    setStack((prev) => {
      const idx = prev.findIndex((p) => p.id === id);
      if (idx === 0) return prev; // already front
      const item = prev[idx];
      const rest = prev.filter((p) => p.id !== id);
      return [item, ...rest];
    });
  }

  const active = stack[0];

  return (
    <div className="min-h-screen font-sans text-gray-900 antialiased leading-relaxed">
      {/* HERO */}
      <header
        className="relative h-screen max-h-[980px] overflow-hidden"
        aria-label="Hero - featured tours"
      >
        {/* background image */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 bg-cover bg-center filter brightness-90"
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.24), rgba(0,0,0,0.24)), url(${active.img})`,
            }}
          />
        </AnimatePresence>

        {/* overlay content */}
        <div className="relative z-10 container mx-auto h-full px-6 flex items-center">
          {/* left text */}
          <motion.div
            initial={{ x: -80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.8 }}
            className="w-1/2 max-w-2xl text-white"
            style={{ textShadow: '0 6px 20px rgba(0,0,0,0.6)' }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
              {active.title}
            </h1>
            <p className="text-lg md:text-xl opacity-95">{active.desc}</p>

            <div className="mt-8 flex gap-4">
              <a
                href="#book"
                className="inline-block bg-white text-gray-900 font-semibold px-6 py-3 rounded-2xl shadow-lg hover:scale-[1.02] transform transition"
              >
                Book a tour
              </a>
              <a
                href="#packages"
                className="inline-block text-white border border-white/40 px-5 py-3 rounded-2xl hover:bg-white/10 transition"
              >
                View packages
              </a>
            </div>
          </motion.div>

          {/* right stacked cards */}
          <div className="ml-auto w-1/3 max-w-sm hidden md:block">
            <div className="relative h-96">
              {stack.map((card, i) => {
                const offset = Math.min(i, 3); // how much to offset each card
                const scale = 1 - offset * 0.04;
                const y = offset * 18;
                const rotate = offset * -3;
                const isActive = i === 0;
                return (
                  <motion.button
                    key={card.id}
                    onClick={() => promoteToFront(card.id)}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: y }}
                    whileHover={{ scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className={`absolute right-0 w-80 rounded-2xl overflow-hidden shadow-2xl cursor-pointer focus:outline-none transform ${
                      isActive ? "ring-4 ring-white/30" : ""
                    }`}
                    style={{
                      top: `${10 + offset * 8}%`,
                      zIndex: 50 - i,
                      transform: `translateY(${y}px) rotate(${rotate}deg) scale(${scale})`,
                    }}
                    aria-label={`Show ${card.title}`}
                  >
                    <div className="relative h-48 bg-gray-200">
                      <img
                        src={card.img}
                        alt={card.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4 bg-white">
                      <h4 className="font-bold text-gray-900 truncate">{card.title}</h4>
                      <p className="text-sm text-gray-600 mt-1 line-clamp-2">{card.desc}</p>
                    </div>
                  </motion.button>
                );
              })}

              {/* small hint */}
              <div className="absolute bottom-0 right-0 mr-2 mb-2 text-white/80 text-xs">
                Click any card to preview in hero
              </div>
            </div>
          </div>
        </div>

        {/* subtle bottom curve */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 80"
            className="w-full block"
            preserveAspectRatio="none"
          >
            <path
              d="M0,0 C200,80 1200,0 1440,60 L1440,80 L0,80 Z"
              fill="white"
            />
          </svg>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="bg-white -mt-2 pt-12">
        <section id="packages" className="container mx-auto px-6 py-12">
          <h2 className="text-3xl font-extrabold mb-6">Popular Packages</h2>
          <p className="text-gray-600 max-w-2xl">
            Hand-picked experiences that sell well locally — clear pricing, excellent photos,
            and short testimonials help you convert visitors into customers.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {stack.slice(0, 3).map((p) => (
              <motion.article
                key={p.id}
                whileHover={{ y: -6 }}
                className="rounded-2xl overflow-hidden border shadow-sm"
              >
                <img src={p.img} alt={p.title} className="w-full h-44 object-cover" />
                <div className="p-6">
                  <h3 className="font-bold text-xl">{p.title}</h3>
                  <p className="mt-2 text-sm text-gray-600 line-clamp-3">{p.desc}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-500">From</div>
                      <div className="font-semibold">$299</div>
                    </div>
                    <button className="bg-indigo-600 text-white px-4 py-2 rounded-2xl shadow-sm">
                      Book
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* New: Trip Inspirations - long, visual, converting */}
        <section id="inspire" className="container mx-auto px-6 py-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-extrabold">Trip Inspirations</h2>
              <p className="text-gray-600 max-w-xl">Short, irresistible ideas to turn daydreamers into bookers.</p>
            </div>
            <a href="#packages" className="text-indigo-600 font-semibold">See packages →</a>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {inspirations.map((card, idx) => (
              <motion.div key={card.id} className="rounded-2xl overflow-hidden shadow-lg bg-white" whileHover={{ y: -6 }} transition={{ duration: 0.2 }}>
                <div className="h-56 overflow-hidden">
                  <img src={card.img} alt={card.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl">{card.title}</h3>
                  <p className="text-gray-600 mt-2">{card.blurb}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-sm text-gray-500">From</div>
                    <div className="font-semibold">$89</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* New: Customer Stories (converts via social proof) */}
        <section id="stories" className="bg-gradient-to-tr from-indigo-50 to-white py-12">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-extrabold mb-6">Customer Stories</h2>
            <p className="text-gray-600 max-w-2xl">Real people. Short quotes. Photos. Trust builds bookings.</p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.blockquote className="p-6 bg-white rounded-2xl shadow-sm">
                <div className="flex items-center gap-4">
                  <img src="https://images.unsplash.com/photo-1502323777036-f29e3972d82f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870" alt="customer" className="w-14 h-14 rounded-full object-cover" />
                  <div>
                    <div className="font-bold">Liya, Addis Ababa</div>
                    <div className="text-sm text-gray-500">"I booked a cultural tour and it changed how I see home."</div>
                  </div>
                </div>
                <p className="mt-4 text-gray-600">Our guide arranged a coffee ceremony and explained everything. Great value and authentic.</p>
              </motion.blockquote>

              <motion.blockquote className="p-6 bg-white rounded-2xl shadow-sm">
                <div className="flex items-center gap-4">
                  <img src="https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bWFsZSUyMHByb2ZpbGV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500" alt="customer2" className="w-14 h-14 rounded-full object-cover" />
                  <div>
                    <div className="font-bold">David, UK</div>
                    <div className="text-sm text-gray-500">"Perfect mix of adventure & comfort."</div>
                  </div>
                </div>
                <p className="mt-4 text-gray-600">They customised the road trip for our family and handled everything zero stress.</p>
              </motion.blockquote>

              <motion.blockquote className="p-6 bg-white rounded-2xl shadow-sm">
                <div className="flex items-center gap-4">
                  <img src="https://www.finetoshine.com/wp-content/uploads/facebook-profile-picture-for-girl-and-profile-pic-fb-female-1-rotated.jpg" alt="customer3" className="w-14 h-14 rounded-full object-cover" />
                  <div>
                    <div className="font-bold">Sara, USA</div>
                    <div className="text-sm text-gray-500">"Highlights of our honeymoon."</div>
                  </div>
                </div>
                <p className="mt-4 text-gray-600">They made small thoughtful touches, tea on arrival, helpful tips, flawless pickup.</p>
              </motion.blockquote>
            </div>
          </div>
        </section>

        {/* New: Travel Tips (authority + SEO content) */}
        <section id="tips" className="container mx-auto px-6 py-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-extrabold">Travel Smart: Quick Tips</h2>
              <p className="text-gray-600 max-w-xl">Short, shareable tips that improve conversion and SEO.</p>
            </div>
            <a href="#book" className="text-indigo-600 font-semibold">Reserve now →</a>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-white rounded-2xl shadow-sm">
              <h4 className="font-bold">Pack for the Day</h4>
              <p className="text-gray-600 mt-2">Bring a light jacket — weather can flip quickly in highlands.</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-sm">
              <h4 className="font-bold">Book Local Guides</h4>
              <p className="text-gray-600 mt-2">Local guides add cultural context and safety — worth the small fee.</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-sm">
              <h4 className="font-bold">Respect Local Customs</h4>
              <p className="text-gray-600 mt-2">A little research goes a long way — ask before photographing ceremonies.</p>
            </div>
          </div>
        </section>

        {/* EXISTING gallery */}
        <section id="gallery" className="container mx-auto px-6 py-12">
          <h2 className="text-3xl font-extrabold mb-6">Gallery & Transitions</h2>
          <p className="text-gray-600 max-w-2xl">
            Eye-catching images with smooth transitions help visitors imagine themselves there.
            We use soft motion and staggered reveals to keep attention.
          </p>

          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            {tours.map((g, idx) => (
              <motion.div
                key={g.id}
                className="rounded-xl overflow-hidden h-44 relative"
                initial={{ scale: 0.96, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
              >
                <img src={g.img} alt={g.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 hover:opacity-100 transition flex items-end">
                  <div className="p-4 text-white">
                    <div className="font-bold">{g.title}</div>
                    <div className="text-xs">{g.desc}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="why" className="bg-gray-50 py-12">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-extrabold mb-6">Why a website sells tours</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 bg-white rounded-2xl shadow-sm">
                <h4 className="font-bold">Clear Pricing & Packages</h4>
                <p className="text-gray-600 mt-2">
                  Visitors convert when they see straightforward pricing and obvious next steps.
                </p>
              </div>
              <div className="p-6 bg-white rounded-2xl shadow-sm">
                <h4 className="font-bold">High-quality Photos</h4>
                <p className="text-gray-600 mt-2">Photos do the heavy lifting, invest in a few great shots.</p>
              </div>
              <div className="p-6 bg-white rounded-2xl shadow-sm">
                <h4 className="font-bold">Local SEO & Reviews</h4>
                <p className="text-gray-600 mt-2">Make sure people can find you and trust you, show recent reviews.</p>
              </div>
            </div>
          </div>
        </section>

        {/* New: Special Offers strip (converts) */}
        <section id="offers" className="py-8">
          <div className="container mx-auto px-6">
            <div className="rounded-2xl overflow-hidden relative bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-8 md:flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-extrabold">Limited Time: 15% off Group Bookings</h3>
                <p className="mt-2 opacity-90 max-w-xl">Groups of 4+ get a discount. Promote group sales to increase AOV and stable bookings.</p>
              </div>
              <div className="mt-6 md:mt-0">
                <a href="#book" className="bg-white text-orange-500 px-6 py-3 rounded-2xl font-semibold">Reserve for group</a>
              </div>
            </div>
          </div>
        </section>

        {/* New: FAQ for objections */}
        <section id="faq" className="container mx-auto px-6 py-12">
          <h2 className="text-3xl font-extrabold mb-6">Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <details className="p-6 bg-white rounded-2xl shadow-sm">
              <summary className="font-semibold cursor-pointer">Are tours safe for solo travelers?</summary>
              <p className="mt-3 text-gray-600">Yes, we offer small-group and private options and work with certified local guides.</p>
            </details>
            <details className="p-6 bg-white rounded-2xl shadow-sm">
              <summary className="font-semibold cursor-pointer">Do you handle transport?</summary>
              <p className="mt-3 text-gray-600">We handle pick-up/drop-off for most packages. See each package for details.</p>
            </details>
            <details className="p-6 bg-white rounded-2xl shadow-sm">
              <summary className="font-semibold cursor-pointer">What payment methods do you accept?</summary>
              <p className="mt-3 text-gray-600">Card, mobile money, or cash on arrival for some packages, contact us for custom invoices.</p>
            </details>
            <details className="p-6 bg-white rounded-2xl shadow-sm">
              <summary className="font-semibold cursor-pointer">Can I change my booking?</summary>
              <p className="mt-3 text-gray-600">Flexible change policies for most bookings; check cancellation rules at checkout.</p>
            </details>
          </div>
        </section>

        {/* EXISTING Book section (kept unchanged as requested) */}
        <section id="book" className="container mx-auto px-6 py-12">
          <h2 className="text-3xl font-extrabold mb-6">Book a Tour</h2>
          <p className="text-gray-600 mb-6">Quick booking form reduce steps and phone calls.</p>

          <div className="grid md:grid-cols-2 gap-8">
            <form className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="grid grid-cols-1 gap-4">
                <label className="text-sm text-gray-600">Full name</label>
                <input className="border px-4 py-3 rounded-lg w-full" placeholder="Your name" />
                <label className="text-sm text-gray-600">Email</label>
                <input className="border px-4 py-3 rounded-lg w-full" placeholder="you@example.com" />
                <label className="text-sm text-gray-600">Package</label>
                <select className="border px-4 py-3 rounded-lg w-full">
                  {stack.slice(0, 4).map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
                <button className="mt-4 bg-green-600 text-white px-6 py-3 rounded-2xl font-semibold">Reserve</button>
              </div>
            </form>

            <div className="p-8 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-2">Need help planning?</h3>
              <p className="opacity-90">Call us or send a message with local insights included.</p>
              <div className="mt-6">
                <div className="font-mono">+1234567890</div>
                <div className="text-sm mt-2">Open Mon — Sat, 8:00 — 18:00</div>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t py-8 mt-12">
          <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <div className="font-bold">Local Tours Inc.</div>
              <div className="text-sm text-gray-600">We design unforgettable local experiences.</div>
            </div>
            <div className="text-sm text-gray-600">© {new Date().getFullYear()} Local Tours. All rights reserved.</div>
          </div>
        </footer>
      </main>
    </div>
  );
}
