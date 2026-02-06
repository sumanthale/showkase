import { useEffect, useState } from "react";
import Masonry from "./ui/Masonry";

// const categories = ["All", "Events", "Campaigns", "Celebrity", "Launches"];

const items = [
  {
    id: "52",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1770360561/dc-Cover-297njbe7r002agss1mch6b7vi0-20230622020724.Medi_-720x448_mbpu7j.webp",
    height: 400,
    description: "Organised An Telangana govt event Karimnagar Kalotshavalu",

    isAll: true,
    category: "Launches",
  },

    {
    id: "33",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502884/maxresdefault-3_fwpxpv.jpg",
    height: 400,
    description: "Endorsement and Ad film with Superstar Mahesh babu for maangalya shopping mall",

    isAll: true,
    category: "Events",
  },

  {
    id: "53",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502881/Actor-Naga-Chaitanya-Actress-faria-abdullah-Showkasehouse-celebrity-management-hyderabad-india-celebrities-actress-2024-2_psvnxx.jpg",
    height: 400,
    description: "Actor Naga CHaitanya and actress faria abdullah launched Mugdha art studio",

    isAll: true,
    category: "Events",
  },

   {
    id: "46",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502882/Hero-Vnkatesh-Showkasehouse-celebrity-management-hyderabad-india-celebrities-actress-2024-2_cwwqon.jpg",
    height: 400,
    description: "Hero Venkatesh Ad shoot with Hyderabad Top Real estate Company - Vasavi Group",

    isAll: true,
    category: "Campaigns",
  },
      {
    id: "48",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502882/actress-rasmikha-mandanna-mahesh-babu-cute-showkase-top-event-company-hyderabad-4-e1604298430789_zjigiy.jpg",
    height: 400,
    description: "Rasmika Mandanna at celebrity event in Hyderabad",

    isAll: true,
    category: "Launches",
  },
    {
    id: "50",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502881/Actress-anupama-parameshswaran-Showkase-top-event-management-in-hyderabad-celebrity-management-india-celebrities-actress-2-scaled_ggt8bn.jpg",
    height: 400,
    description: "Endorsement and ad shoot with anupama parameshwaran for gowri silks",

    isAll: true,
    category: "Campaigns",
  },

  {
    id: "4",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502922/top-advertising-agency-event-management-agency-hyderabad-digital-marketing-graphic-designing-2019-1-21-actress-showkase-house-ambati-shiva_pi0xjd.jpg",
    height: 400,
    description: "Endorsement and AD Shoot With Actress Samantha For XXX Soap with Gravity Films",

    isAll: true,
    category: "Launches",
  },
    {
    id: "10",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1770361002/Superstar-Mahesh-BabuShowkasehouse-celebrity-management-hyderabad-india-celebrities-actress-20242-1024x683_dz4qbl.webp",
    height: 400,
    description: "Superstar Mahesh babu launched Aqua Diamonds by gowri signatures",

    isAll: true,
    category: "Campaigns",
  },
  {
    id: "54",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502881/hd_kzdbps.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: true,
    category: "Events",
  },
  {
    id: "1232",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1770359525/showkase-house-showcase-house-hyderabad-top-event-managemnt-company-celebrities-top-advertising-company-thamanna-samantha-bahubali-rakul-pubg-what-digital-marketing-18_lvrkrd.webp",
    height: 400,
    description: "tamanna Launched Natural Home",

    isAll: true,
    category: "Events",
  },
  {
    id: "332",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1770359326/A37I7249-1536x1024_njqsl9.webp",
    height: 400,
    description: "Endorsement and ad shoot with actress sneha for Hearing solutions",

    isAll: true,
    category: "Events",
  },
  {
    id: "24",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502885/showkase-71thamana-actress-tamanna-bahubali-bollywood-telugu-gorgeous-beautiful_bukfjy.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: true,
    category: "Launches",
  },
  {
    id: "41",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502882/arjun-reddy-vijay-devarkonda-rowdy-hero-showkase-house-top-event-management-company-in-hyderabad-6_zdwkwq.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: true,
    category: "Events",
  },
  {
    id: "42",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502882/Actress-raashii-khanna-Showkase-top-event-management-in-hyderabad-celebrity-management-india-celebrities-actress-3-scaled_kkpp8h.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: true,
    category: "Campaigns",
  },
  {
    id: "43",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502882/Actress-Sneha-Showkasehouse-celebrity-management-hyderabad-india-celebrities-actress-2024-scaled_q8jkrz.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: true,
    category: "Celebrity",
  },

  {
    id: "27",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502885/maxresdefault-6_o0yna4.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: true,
    category: "Celebrity",
  },
  {
    id: "28",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502885/showkase-2-akhil-akkeneni_jvnpvm.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: true,
    category: "Launches",
  },
  {
    id: "29",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502885/rapper-badshah-concert-Showkasehouse-celebrity-management-hyderabad-india-celebrities-actress-2024-4-2_oexgre.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: true,
    category: "Events",
  },
  {
    id: "30",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502884/maxres2-1_rzbaj5.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: true,
    category: "Campaigns",
  },
  {
    id: "32",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502884/maxresdefault-5_bpkjsb.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: true,
    category: "Launches",
  },
  {
    id: "5432",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502881/Actress-Keerthi-Suresh-Showkasehouse-celebrity-management-hyderabad-india-celebrities-actress-2024-5_uth6jc.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: true,
    category: "Launches",
  },
  {
    id: "34",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502883/jonitha_gandi_concert_zggwwc.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: true,
    category: "Campaigns",
  },
  {
    id: "36",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502883/beach-festival-andhra-pradesh-ap-ys-jagan-perupalem-beach-festival-showkase-top-event-management-cimpany-in-hyderabad-2020-2021-5_mo1xq2.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: true,
    category: "Launches",
  },
  {
    id: "38",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502883/IMG-20240109-WA0066_su8hbq.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: true,
    category: "Campaigns",
  },
  {
    id: "323",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1770359326/maxres2-720x480_db09nw.webp",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: true,
    category: "Events",
  },
  {
    id: "45",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502882/flip-7_cccxqm.png",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: true,
    category: "Events",
  },
 
  {
    id: "47",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502882/hq720_apor2l.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: true,
    category: "Celebrity",
  },
  

  {
    id: "49",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502882/Actress-Neha-shetty-Showkase-top-event-management-in-hyderabad-celebrity-management-india-celebrities-actress-1-1_lktfan.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: true,
    category: "Events",
  },


  {
    id: "9",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502921/showkase-media-house-Hyderabad-top-advertsing-agency-top-influencer-marketing-company-india-digital-marketing-actress-hot-karisma-kapoor-bollywood-4-scaled_ybes85.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: true,
    category: "Events",
  },

  {
    id: "2",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502922/top-advertising-agency-event-management-agency-hyderabad-digital-marketing-graphic-designing-2019-1-25-actress-showkase-house-ambati-shiva-launch_ide2si.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Campaigns",
  },
  {
    id: "3",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502922/top-advertising-agency-event-management-agency-hyderabad-digital-marketing-graphic-designing-2019-1-23-actress-showkase-house-ambati-shiva-launch_zihotp.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Celebrity",
  },
  {
    id: "5",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502922/top-advertising-agency-event-management-agency-hyderabad-digital-marketing-graphic-designing-2019-1-20-actress-showkase-house-ambati-shiva-launch_a2gwyd.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Events",
  },
  {
    id: "7",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502921/top-advertising-agency-event-management-agency-hyderabad-digital-marketing-graphic-designing-2019-1-20-actress-showkase-house-ambati-shiva-2_zggg6k.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Celebrity",
  },
  {
    id: "8",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502921/top-advertising-agency-event-management-agency-hyderabad-digital-marketing-graphic-designing-2019-1-17-actress-showkase-house-ambati-shiva_yhyp0k.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Launches",
  },
  {
    id: "11",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502888/showkase-house-showcase-house-hyderabad-top-event-managemnt-company-celebrities-top-advertising-company-thamanna-samantha-bahubali-rakul-pubg-what-digital-marketing-26_f4vbq6.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Celebrity",
  },
  {
    id: "12",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502887/showkase-house-showcase-house-hyderabad-top-event-managemnt-company-celebrities-top-advertising-company-thamanna-samantha-bahubali-rakul-pubg-what-digital-marketing-23_kqt2kp.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Launches",
  },
  {
    id: "13",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502887/showkase-house-showcase-house-hyderabad-top-event-managemnt-company-celebrities-top-advertising-company-thamanna-samantha-bahubali-rakul-pubg-what-digital-marketing-12_ei5boq.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Events",
  },
  {
    id: "14",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502887/showkase-house-showcase-house-hyderabad-top-event-managemnt-company-celebrities-top-advertising-company-thamanna-samantha-bahubali-rakul-pubg-what-digital-marketing-10_hg0t2w.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Campaigns",
  },
  {
    id: "15",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502887/showkase-house-showcase-house-hyderabad-top-event-managemnt-company-celebrities-top-advertising-company-thamanna-samantha-bahubali-rakul-pubg-what-digital-marketing-3_uewqlw.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Celebrity",
  },
  {
    id: "16",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502887/showkase-house-showcase-house-hyderabad-top-event-managemnt-company-celebrities-top-advertising-company-thamanna-samantha-bahibali-rakul-10_el3c0o.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Launches",
  },
  {
    id: "17",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502886/showkase-house-showcase-house-hyderabad-top-event-managemnt-company-celebrities-top-advertising-company-tammanna-actress-pubg-youtube-digital-marketing-7_w6ujhl.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Events",
  },
  {
    id: "18",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502886/showkase-house-showcase-house-hyderabad-top-event-managemnt-company-celebrities-top-advertising-company-tammanna-actress-pubg-youtube-digital-marketing-4_wfkmiw.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Campaigns",
  },
  {
    id: "19",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502886/showkase-house-showcase-house-hyderabad-top-event-managemnt-company-celebrities-top-advertising-company-tammanna-actress-pubg-youtube-digital-marketing-6_ggugsi.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Celebrity",
  },
  {
    id: "20",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502886/showkase-house-showcase-house-hyderabad-top-event-managemnt-company-celebrities-top-advertising-company-35_ehzc0a.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Launches",
  },
  {
    id: "21",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502886/showkase-house-showcase-house-hyderabad-top-event-managemnt-company-celebrities-top-advertising-company-30_jla4hn.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Events",
  },
  {
    id: "22",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502885/showkase-house-showcase-house-hyderabad-top-event-managemnt-company-celebrities-top-advertising-company-17-rock-band-music-threeory_swwnbk.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Campaigns",
  },
  {
    id: "23",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502885/showkase-142_sid0ar.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Celebrity",
  },

  {
    id: "35",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502883/dc-Cover-297njbe7r002agss1mch6b7vi0-20230622020724.Medi__g67xjo.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Celebrity",
  },
  {
    id: "31",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502884/ktr-karimnagar_z0wvnh.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Celebrity",
  },
  {
    id: "37",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502883/corporate-event-hyderabad-top-eventmanagemnet-stage-setup-led-screen-hyderabad-4_oumybw.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Events",
  },
  {
    id: "39",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502883/IMG-20240109-WA0065_chukh8.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Celebrity",
  },
  {
    id: "40",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502882/arman_malik_concert_wouagd.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Launches",
  },

  {
    id: "44",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502882/arjun-reddy-vijay-devarkonda-rowdy-hero-showkase-house-top-event-management-company-in-hyderabad-2_nibeh8.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Launches",
  },

  {
    id: "51",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502881/Flamingo-Festival-Showkasehouse-celebrity-management-hyderabad-india-celebrities-actress-2024-2_evtlh0.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Celebrity",
  },

  {
    id: "1",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502922/top-advertising-agency-event-management-agency-hyderabad-digital-marketing-graphic-designing-2019-1-23-actress-showkase-house-ambati-shiva_qdgdr9.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Events",
  },
  {
    id: "25",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502885/sbi-bank-event-showkase-house-theme-decor-fire-theme-hyderabad-top-event-managemnet-company-actress-smantha-rashmikha-1_dn8eoe.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Events",
  },
  {
    id: "26",
    img: "https://res.cloudinary.com/defswxqkw/image/upload/v1769502885/sbi-bank-event-showkase-house-theme-decor-fire-theme-hyderabad-top-event-managemnet-company-actress-smantha-rashmikha-2_wujy8q.jpg",
    height: 400,
    description: "Celebrity Launch Endorsement with Showkase",

    isAll: false,
    category: "Campaigns",
  },
];

export default function Gallery() {
  // const [activeCategory, setActiveCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  /* --------------------------------------------
   * Detect mobile / desktop
   * -------------------------------------------- */
  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  /* --------------------------------------------
   * Filter items by category
   * -------------------------------------------- */
  // const filteredItems =
  //   activeCategory === "All"
  //     ? items
  //     : items.filter((item) => item.category === activeCategory);

  /* --------------------------------------------
   * Initial visible count
   * -------------------------------------------- */
  const INITIAL_LIMIT = isMobile ? 10 : 16;

  const visibleItems = showAll ? items : items.slice(0, INITIAL_LIMIT);

  /* --------------------------------------------
   * Handlers
   * -------------------------------------------- */
  // const handleCategoryChange = (category: string) => {
  //   setActiveCategory(category);
  //   setShowAll(false); // reset on category change
  // };

  return (
    <section id="work" className="py-24 max-w-7xl mx-auto px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-block px-4 py-2 rounded-full bg-gray-100 text-gray-700 text-sm font-medium mb-4">
          Portfolio
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Work That Speaks
        </h2>
        <p className="text-lg text-gray-100 max-w-2xl mx-auto">
          Explore our latest projects and see how we bring brands to life
        </p>
      </div>

      {/* Categories
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryChange(category)}
            className={`px-6 py-2.5 rounded-full font-medium transition-all duration-400 
              description: "Celebrity Launch Endorsement with Showkase",
${
  activeCategory === category
    ? "bg-gray-900 text-white"
    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
}`}
          >
            {category}
          </button>
        ))}
      </div> */}

      {/* Masonry Grid */}
      <Masonry
        items={visibleItems}
        ease="power3.out"
        duration={0.6}
        stagger={0.05}
        animateFrom="bottom"
        scaleOnHover
        hoverScale={0.95}
        blurToFocus
        colorShiftOnHover={false}
      />

      {/* Show All / Show Less Toggle */}
      {items.length > INITIAL_LIMIT && (
        <div className="flex justify-center mt-12">
          <button
            onClick={() => setShowAll((prev) => !prev)}
            className="px-8 py-3 bg-gray-900 text-white rounded-full font-medium hover:bg-gray-800 transition-all duration-400"
          >
            {showAll ? "Show Less" : "Show All"}
          </button>
        </div>
      )}
    </section>
  );
}
