export const pair = (th: string, en: string) => ({ th, en });

export function storefrontText(
  text: string,
  values: Record<string, string | number>,
) {
  return text.replace(/\{([A-Za-z]+)\}/g, (token, name: string) =>
    Object.hasOwn(values, name) ? String(values[name]) : token,
  );
}

export const activitiesCopy = {
  cafeOrder: {
    th: "สั่งอาหารหรือเครื่องดื่มขั้นต่ำ 1 ออร์เดอร์ต่อท่าน",
    en: "At least 1 food or drink order per person",
  },
  freeFood: {
    th: "อาหารและเครื่องดื่ม",
    en: "Food and drinks",
  },
  freeGarden: {
    th: "สวนญี่ปุ่น",
    en: "Japanese garden",
  },
  freePond: {
    th: "ชมบ่อปลาคาร์ฟ",
    en: "Visit the koi pond",
  },
  freePondNote: {
    th: "มีอาหารปลาคาร์ฟให้ซื้อเพิ่ม",
    en: "Koi food is available to buy.",
  },
  freeBoat: {
    th: "พายเรือฟรี",
    en: "Free rowing",
  },
  freePets: {
    th: "ชมสัตว์ในคาเฟ่",
    en: "Meet the café animals",
  },
  freeViewing: {
    th: "จุดชมแพะและกระต่าย",
    en: "Goat and rabbit viewing area",
  },
  freeViewingNote: {
    th: "เลือก Outdoor หรือ All Zone Pass เพื่อเข้าบ้านแพะและบ้านกระต่าย",
    en: "Choose Outdoor or All Zone Pass to enter the goat and rabbit houses.",
  },
  indoorIncludes: {
    th: "โซนสัตว์ในร่ม",
    en: "Indoor animal zones",
  },
  indoorSocks: {
    th: "ถุงเท้า",
    en: "Socks",
  },
  outdoorIncludes: {
    th: "โซนสัตว์กลางแจ้ง",
    en: "Outdoor animal zones",
  },
  outdoorEma: {
    th: "ป้ายไม้อธิษฐานเอมะ 1 แผ่น",
    en: "1 ema wooden wish plaque",
  },
  passSummary: {
    th: "One Zone Pass เลือก Indoor หรือ Outdoor อย่างใดอย่างหนึ่ง แพ็กเกจเข้าโซนที่เลือกได้ตลอดช่วงเปิดบริการ",
    en: "With a One Zone Pass, choose either Indoor or Outdoor. Animal-zone passes allow unlimited time in the included zones during opening hours.",
  },
  title: {
    th: "แพ็กเกจและการเข้าชม",
    en: "Passes & admission",
  },
  termsTitle: {
    th: "เงื่อนไขการเข้าชม",
    en: "Admission terms",
  },
  children: {
    th: "เด็กสูงต่ำกว่า {height} ซม. เข้าฟรี",
    en: "Children under {height} cm tall enter free.",
  },
  accompany: {
    th: "เด็กทุกคนต้องมีผู้ใหญ่เข้าร่วมกิจกรรมด้วยอย่างน้อย {adults} คน",
    en: "Every child must be accompanied by at least {adults} adult taking part in the activity.",
  },
  socks: {
    th: "เด็กที่เข้าโซน Indoor ต้องซื้อถุงเท้าใหม่ {price} บาท",
    en: "Children entering Indoor zones must buy new socks for {price} THB.",
  },
  outdoorTime: {
    th: "น้องสัตว์โซน Outdoor เข้าบ้านเวลา {time} น.",
    en: "Outdoor animals return to their houses at {time}.",
  },
  safety: {
    th: "สัตว์อาจข่วนหรือกัดได้ กรุณาดูแลเด็กและทรัพย์สินตลอดเวลา และทำกิจกรรมตามคำแนะนำของพนักงาน",
    en: "Animals may scratch or bite. Supervise children and look after your belongings at all times, and follow staff instructions during activities.",
  },
  basketInclusion: {
    th: "ซื้อ All Zone Pass รับตะกร้าอาหารสัตว์ฟรี 1 ชุด",
    en: "Get 1 animal food basket free with an All Zone Pass.",
  },
  emaInclusion: {
    th: "ซื้อ Outdoor หรือ All Zone Pass รับป้ายเอมะฟรี 1 แผ่น",
    en: "Get 1 ema wish plaque free with an Outdoor or All Zone Pass.",
  },
  seoTitle: {
    th: "กิจกรรม โซนสัตว์ และราคาแพ็กเกจ คลอง 6",
    en: "Activities, animal zones & pass prices · Khlong 6",
  },
  seoDescription: {
    th: "ดูแพ็กเกจ One Zone {oneZone} บาท และ All Zone {allZone} บาทที่ A Cup of Zoo คลอง 6 พร้อมโซนสัตว์ กิจกรรมให้อาหาร ป้อนนมแพะ สวนญี่ปุ่น และเงื่อนไขเด็ก",
    en: "Explore One Zone passes at {oneZone} THB and All Zone passes at {allZone} THB at A Cup of Zoo, Khlong 6. Find animal zones, feeding activities, the Japanese garden and child admission terms.",
  },
  extrasTitle: {
    th: "กิจกรรมซื้อเพิ่ม",
    en: "Optional extras",
  },
  animalFoodTitle: {
    th: "อาหารสัตว์ที่เลือกซื้อเพิ่มได้",
    en: "Extra animal food to buy",
  },
  extrasFootnote: {
    th: "ราคาและสิทธิประโยชน์ตามเมนูร้านที่ตรวจเมื่อ 26 กันยายน 2569 สอบถามพนักงานเรื่องโปรโมชันตะกร้าอาหารสัตว์และกิจกรรมที่พร้อมให้บริการในวันที่มาเที่ยว",
    en: "Prices and benefits follow the shop menu checked on 26 September 2026. Ask staff about the animal food basket promotion and activities available on the day of your visit.",
  },
  visitFamilyTitle: {
    th: "มาคนเดียวหรือมากับครอบครัว",
    en: "Visiting on your own or with family",
  },
  visitFamilyDescription: {
    th: "แวะโซนคาเฟ่ได้ฟรี เพียงสั่งอาหารหรือเครื่องดื่ม ถ้าอยากใกล้ชิดกับเพื่อนสัตว์ เลือกแพ็กเกจเข้าชมได้",
    en: "Stop by the café with no entry fee when you order food or a drink, or choose a package to spend time with the animals.",
  },
};

export const mapCopy = {
  kurama: {
    title: {
      th: "สวนคุรามะ",
      en: "Kurama Garden",
    },
    group: {
      th: "สวนและมุมถ่ายรูป",
      en: "Gardens & photo spots",
    },
    copy: {
      th: "มุมสวนสวย แสงดี ถ่ายรูปมุมไหนก็ปัง",
      en: "A pretty garden with lovely light for photos from every angle.",
    },
    note: {
      th: "เดินชมฟรี",
      en: "Free to explore",
    },
    link: {
      th: "ชมบรรยากาศสวน",
      en: "Explore the garden",
    },
  },
  oracle: {
    title: {
      th: "เซียมซีจิ้งจอกเก้าหาง",
      en: "Nine-Tailed Fox Fortune Sticks",
    },
    group: {
      th: "มุมขอพร",
      en: "Wishing corner",
    },
    copy: {
      th: "เขย่าเซียมซี ทายเทพจิ้งจอกประจำตัว แล้วฝากคำอธิษฐานไว้กับจิ้งจอกเก้าหาง",
      en: "Shake the fortune sticks to discover your guardian fox deity, then leave a wish with the nine-tailed fox.",
    },
    note: {
      th: "เซียมซีแล้ว อย่าลืมเขียนป้ายเอมะขอพร",
      en: "After drawing a fortune, write your wish on a wooden ema plaque",
    },
    link: {
      th: "ดูมุมขอพร",
      en: "Explore the wishing corner",
    },
  },
  "alligator-gar": {
    title: {
      th: "บ่อปลาอัลลิเกเตอร์",
      en: "Alligator Gar Pond",
    },
    group: {
      th: "ริมบ่อ",
      en: "By the pond",
    },
    copy: {
      th: "เปิดประสบการณ์ให้อาหารปลาอัลลิเกเตอร์ตามคำแนะนำของพนักงาน",
      en: "Try feeding the alligator gar with guidance from the café team.",
    },
    note: {
      th: "อาหารปลาเลือกซื้อเพิ่มได้",
      en: "Fish food is available to buy separately",
    },
    link: {
      th: "ดูกิจกรรมและราคา",
      en: "Activities & prices",
    },
  },
  "little-farm": {
    title: {
      th: "ลานเพื่อนตัวจิ๋ว",
      en: "Little Farm Friend",
    },
    group: {
      th: "เพื่อนสัตว์",
      en: "Animal friends",
    },
    copy: {
      th: "มองหาลานเพื่อนตัวจิ๋วตามแผนผัง สอบถามพนักงานเรื่องเพื่อนสัตว์ที่พบได้ในบริเวณนี้",
      en: "Find the Little Farm Friend stop on the map and ask the team which animal friends you can meet here.",
    },
    note: {
      th: "สอบถามเงื่อนไขการเข้าชมและกิจกรรมกับพนักงาน",
      en: "Ask the team about access and available activities",
    },
    link: {
      th: "รู้จักโซนสัตว์",
      en: "Explore the animal zones",
    },
  },
  lotus: {
    title: {
      th: "บัวสี่ทิศ",
      en: "Four-Directional Lotus Zone",
    },
    group: {
      th: "สวนและมุมถ่ายรูป",
      en: "Gardens & photo spots",
    },
    copy: {
      th: "แวะจุดบัวสี่ทิศบริเวณศาลาและทางเดินกลางบ่อ แล้วเดินต่อไปชมสวนรอบ ๆ",
      en: "Stop at the four-direction lotus beside the pavilion and pond walkway, then continue around the garden.",
    },
    note: {
      th: "จุดที่ 8 ตามแผนผังร้าน",
      en: "Stop 8 on the illustrated map",
    },
    link: {
      th: "ชมบรรยากาศสวน",
      en: "Explore the garden",
    },
  },
  "sweet-garden": {
    title: {
      th: "สวนตามใจฉัน",
      en: "Sweet Garden",
    },
    group: {
      th: "สวนและมุมถ่ายรูป",
      en: "Gardens & photo spots",
    },
    copy: {
      th: "มุมสวนทางฝั่งซ้ายของแผนผัง ใกล้บ้านจิ้งจอก แวะเดินเล่นและเก็บภาพบรรยากาศสวน",
      en: "A garden corner on the left of the map near the fox house, with a place to pause and enjoy the view.",
    },
    note: {
      th: "ป้ายในภาพระบุ Sweet Garden",
      en: "Labelled Sweet Garden in the illustration",
    },
    link: {
      th: "ชมบรรยากาศสวน",
      en: "Explore the garden",
    },
  },
  desert: {
    title: {
      th: "สวนทะเลทราย",
      en: "Desert Zone",
    },
    group: {
      th: "สวนและมุมถ่ายรูป",
      en: "Gardens & photo spots",
    },
    copy: {
      th: "มุมสวนทะเลทรายอยู่ใกล้ที่จอดรถและทางเข้าคาเฟ่ แวะชมสวนกระบองเพชรและมุมถ่ายรูป",
      en: "Find the desert garden beside the parking area and café entrance, with cacti and a garden photo spot.",
    },
    note: {
      th: "จุดที่ 16 ตามแผนผังร้าน",
      en: "Stop 16 on the illustrated map",
    },
    link: {
      th: "ชมบรรยากาศสวน",
      en: "Explore the garden",
    },
  },
  turtle: {
    title: {
      th: "บ้านพี่เต่า",
      en: "Turtle Zone",
    },
    group: {
      th: "เพื่อนสัตว์",
      en: "Animal friends",
    },
    copy: {
      th: "บ้านพี่เต่าอยู่ใกล้โซนคาเฟ่ตามแผนผังร้าน",
      en: "The Turtle Zone is near the café on the map.",
    },
    note: {
      th: "สอบถามเงื่อนไขการเข้าชมกับพนักงาน",
      en: "Ask the team about access",
    },
    link: {
      th: "รู้จักเพื่อนสัตว์ของร้าน",
      en: "Meet our animal friends",
    },
  },
  "parking-rear": {
    title: {
      th: "ที่จอดรถฝั่งสะพานแดง",
      en: "Parking near the red bridge",
    },
    group: {
      th: "จุดบริการ",
      en: "Facilities",
    },
    copy: {
      th: "พื้นที่จอดรถอีกจุดอยู่ด้านบนของแผนผัง ใกล้สะพานแดงญี่ปุ่นและบ้านแพะ",
      en: "The second parking area is at the top of the map, near the red Japanese bridge and goat house.",
    },
    note: {
      th: "สอบถามพนักงานเรื่องพื้นที่จอดรถที่เปิดใช้งาน",
      en: "Ask the team which parking areas are available",
    },
    link: {
      th: "ดูเส้นทางมาร้าน",
      en: "Get directions",
    },
  },
  cafe: {
    title: {
      th: "คาเฟ่และร้านอาหาร",
      en: "Café & Restaurant",
    },
    group: {
      th: "คาเฟ่",
      en: "Café",
    },
    copy: {
      th: "มุมที่ชอบ เมนูที่ใช่ เลือกอาหาร เครื่องดื่ม และมุมโปรดของคุณ",
      en: "Find a spot you love and pick something to eat or drink.",
    },
    note: {
      th: "ไม่มีค่าเข้า · ขั้นต่ำ 1 ออร์เดอร์ต่อท่าน",
      en: "No admission fee · Minimum 1 order per person",
    },
    link: {
      th: "ดูเมนูอาหาร",
      en: "Explore the menu",
    },
  },
  indoor: {
    copy: {
      th: "ห้องน้องหมาน้องแมว โซนเมียร์แคทกับแพรรีด็อก และโซนน้องอีเห็น",
      en: "Meet dogs, cats, meerkats, prairie dogs and civets indoors.",
    },
    note: {
      th: "ซื้อ Package เพื่อเข้าโซน · One Zone Pass (Indoor) หรือ All Zone Pass",
      en: "Pass required · Indoor One Zone Pass or All Zone Pass",
    },
    link: {
      th: "รู้จักโซนสัตว์",
      en: "Explore the animal zones",
    },
  },
  garden: {
    title: {
      th: "สวนญี่ปุ่น",
      en: "Japanese Garden Zone",
    },
    group: {
      th: "สวนและมุมถ่ายรูป",
      en: "Gardens & photo spots",
    },
    copy: {
      th: "เดินตามทางไม้ แวะศาลาริมน้ำ แล้วค่อย ๆ มองสวนรอบตัว",
      en: "Follow the wooden walkway to the waterside pavilion and take in the garden.",
    },
    note: {
      th: "แวะชมสวนได้เมื่อมาใช้บริการคาเฟ่",
      en: "Explore the garden during your café visit",
    },
    link: {
      th: "ชมบรรยากาศสวน",
      en: "Explore the garden",
    },
  },
  koi: {
    title: {
      th: "บ่อปลาคาร์ฟ",
      en: "Koi Pool",
    },
    group: {
      th: "ริมบ่อ",
      en: "By the pond",
    },
    copy: {
      th: "ทักทายปลาคาร์ฟและเพื่อนริมบ่อ เลือกให้อาหารตามคำแนะนำของพนักงาน",
      en: "Say hello to the koi and pond companions. Ask the team about feeding them.",
    },
    note: {
      th: "อาหารปลาเลือกซื้อเพิ่มได้",
      en: "Fish food is available to buy separately",
    },
    link: {
      th: "ดูกิจกรรมและราคา",
      en: "Activities & prices",
    },
  },
  fox: {
    title: {
      th: "บ้านจิ้งจอก",
      en: "Fox House Zone",
    },
    copy: {
      th: "รู้จักเรดฟอกซ์ มาร์เบิลฟอกซ์ และอาร์กติกฟอกซ์ เพื่อนขนฟูของร้าน",
      en: "Meet the café's red, marble and Arctic foxes.",
    },
    note: {
      th: "ใช้ One Zone Pass (Outdoor) หรือ All Zone Pass · เข้าบ้าน {time} น.",
      en: "Outdoor One Zone Pass or All Zone Pass required · Animals return home at {time}",
    },
    link: {
      th: "ทำความรู้จักน้องจิ้งจอก",
      en: "Meet the foxes",
    },
  },
  rabbit: {
    title: {
      th: "บ้านกระต่าย",
      en: "Rabbit House",
    },
    copy: {
      th: "แวะบ้านกระต่ายในโซน Outdoor และทำกิจกรรมตามคำแนะนำของพนักงาน",
      en: "Visit the rabbits in the Outdoor zones and follow the team's guidance.",
    },
    note: {
      th: "ใช้ One Zone Pass (Outdoor) หรือ All Zone Pass · เข้าบ้าน {time} น.",
      en: "Outdoor One Zone Pass or All Zone Pass required · Animals return home at {time}",
    },
    link: {
      th: "ดูโซนและแพ็กเกจ",
      en: "Zones & passes",
    },
  },
  goat: {
    title: {
      th: "บ้านแพะแคระมินิปิ๊กมี่",
      en: "Mini Pygmy Goat House",
    },
    copy: {
      th: "พบเพื่อนตัวเล็กที่บ้านแพะ สอบถามพนักงานเรื่องกิจกรรมให้อาหารและป้อนนม",
      en: "Meet the little goats and ask the team about feeding and bottle-feeding activities.",
    },
    note: {
      th: "ใช้ One Zone Pass (Outdoor) หรือ All Zone Pass · อาหารสัตว์ซื้อเพิ่มได้",
      en: "Outdoor One Zone Pass or All Zone Pass required · Animal food sold separately",
    },
    link: {
      th: "ดูกิจกรรมและราคา",
      en: "Activities & prices",
    },
  },
  bridge: {
    title: {
      th: "สะพานแดงญี่ปุ่น",
      en: "Japanese Red Bridge",
    },
    group: {
      th: "สวนและมุมถ่ายรูป",
      en: "Gardens & photo spots",
    },
    copy: {
      th: "อีกจุดแวะในสวนญี่ปุ่น ชมบรรยากาศริมน้ำและเก็บภาพวันสบาย ๆ",
      en: "A garden stop for waterside views and a photo of your afternoon.",
    },
    note: {
      th: "อยู่บริเวณด้านในของสวน",
      en: "Find it towards the back of the garden",
    },
    link: {
      th: "ชมบรรยากาศสวน",
      en: "Explore the garden",
    },
  },
  boats: {
    title: {
      th: "จุดพายเรือชมวิว",
      en: "Boat Pier",
    },
    group: {
      th: "ริมบ่อ",
      en: "By the pond",
    },
    copy: {
      th: "พายเรือฟรีที่ท่าเรือริมบ่อ",
      en: "Row a boat for free from the pier by the pond.",
    },
    note: {
      th: "กิจกรรมใน Free Zone",
      en: "Free Zone activity",
    },
    link: {
      th: "ดูรายการใน Free Zone",
      en: "See what’s in the Free Zone",
    },
  },
  restroom: {
    title: {
      th: "ห้องน้ำ",
      en: "Restrooms",
    },
    group: {
      th: "จุดบริการ",
      en: "Facilities",
    },
    copy: {
      th: "มองหาสัญลักษณ์ห้องน้ำใกล้โซน Indoor ตามแผนผัง สอบถามพนักงานได้เมื่อมาถึง",
      en: "Look for the restroom symbol near the Indoor area on the map, or ask the team when you arrive.",
    },
    note: {
      th: "จุดอ้างอิงตามแผนผังร้าน",
      en: "Location shown on the café's illustrated map",
    },
    link: {
      th: "ข้อมูลก่อนมาเที่ยว",
      en: "Plan your visit",
    },
  },
  parking: {
    title: {
      th: "ที่จอดรถและทางเข้า",
      en: "Parking & entrance",
    },
    group: {
      th: "จุดบริการ",
      en: "Facilities",
    },
    copy: {
      th: "เริ่มต้นที่ทางเข้าข้างคาเฟ่ แผนผังยังแสดงพื้นที่จอดรถอีกจุดใกล้สะพานแดง",
      en: "Start at the entrance beside the café. The map also shows another parking area near the red bridge.",
    },
    note: {
      th: "เปิดเส้นทางมาร้านจากหน้าการเดินทาง",
      en: "Find directions on the visit page",
    },
    link: {
      th: "ดูเส้นทางมาร้าน",
      en: "Get directions",
    },
  },
};

export const eventCopy = {
  title: {
    th: "ทัศนศึกษา จัดงาน และร่วมงานกับเรา",
    en: "School visits, events & brand collaborations",
  },
  seoDescription: {
    th: "สอบถามทัศนศึกษาและการเยี่ยมชมเป็นกลุ่ม หรือติดต่อร่วมงานโฆษณาและจัดอีเวนต์กับ A Cup of Zoo คาเฟ่สัตว์คลอง 6 ปทุมธานี",
    en: "Enquire about school trips, group visits, brand campaigns and events at A Cup of Zoo, an animal café in Khlong 6, Pathum Thani.",
  },
  heroDescription: {
    th: "พาคณะมาเจอเพื่อนสัตว์ หรือชวน A Cup of Zoo ร่วมแคมเปญและจัดงานที่คลอง 6 ปทุมธานี",
    en: "Bring your group to meet our animal friends, or work with us on a campaign or event in Khlong 6, Pathum Thani.",
  },
  heroPhotoAlt: {
    th: "นักเรียนและครูเดินชมสวนของร้าน",
    en: "Students and teachers walking through the café garden",
  },
  groupAction: {
    th: "ทัศนศึกษาและเยี่ยมชมเป็นกลุ่ม",
    en: "School & group visits",
  },
  collaborationAction: {
    th: "ร่วมงานกับแบรนด์",
    en: "Brand collaborations",
  },
  groupTitle: {
    th: "ทัศนศึกษาและเยี่ยมชมเป็นกลุ่ม",
    en: "School trips & group visits",
  },
  groupDescription: {
    th: "พาเด็ก ๆ มารู้จักเพื่อนสัตว์ที่คลอง 6 เดินชมสวนและเลือกกิจกรรมในร้านให้เหมาะกับช่วงวัย เราต้อนรับทั้งคณะโรงเรียน กลุ่มเพื่อน และทีมที่อยากมาเที่ยวด้วยกัน",
    en: "Bring your class to meet our animals in Khlong 6, explore the garden, and choose activities that suit their age. Groups of friends and teams are welcome too.",
  },
  groupExplore: {
    th: "ดูโซนสัตว์และกิจกรรมในร้าน",
    en: "Explore animal zones & activities",
  },
  groupEnquiryTitle: {
    th: "สอบถามทัศนศึกษา",
    en: "Enquire about a group visit",
  },
  groupEnquiryDescription: {
    th: "แจ้งวันที่อยากมา ช่วงอายุ จำนวนเด็กและผู้ดูแล หรือจำนวนคนในกลุ่ม พร้อมกิจกรรมที่สนใจ ทีมร้านจะช่วยเช็กวันว่างและคุยรายละเอียดกับคุณ",
    en: "Share your preferred date, age range, number of children and accompanying adults or total group size, and any activities you have in mind. We’ll check availability and discuss the details.",
  },
  groupDirections: {
    th: "ข้อมูลร้านและเส้นทาง",
    en: "Café details & directions",
  },
  schoolPhotoAlt: {
    th: "คณะนักเรียนมาทัศนศึกษาที่ A Cup of Zoo",
    en: "A school group visiting A Cup of Zoo",
  },
  outdoorPhotoAlt: {
    th: "เด็ก ๆ เดินชมโซนสัตว์ในสวน",
    en: "Children visiting the outdoor animal area",
  },
  groupPhotoAlt: {
    th: "คณะถ่ายภาพร่วมกันในห้องกิจกรรมของร้าน",
    en: "A group posing for a photo inside the café",
  },
  collaborationTitle: {
    th: "ร่วมงานกับแบรนด์",
    en: "Work with A Cup of Zoo",
  },
  collaborationDescription: {
    th: "อยากชวนเพื่อนสัตว์ของเราไปอยู่ในแคมเปญ หรือมาจัดอีเวนต์ที่ร้าน? คุยกับทีมเราได้เรื่องงานโฆษณา ถ่ายภาพ รีวิว พรีเซ็นเตอร์ และกิจกรรมของแบรนด์",
    en: "Interested in featuring one of our animal friends in a campaign or hosting an event at the café? Talk to us about advertising, photography, reviews, ambassador work or brand events.",
  },
  briefTitle: {
    th: "ส่งบรีฟให้ทีมร้าน",
    en: "Share your brief",
  },
  briefDescription: {
    th: "บอกชื่อแบรนด์ ประเภทงาน วันที่สนใจ และสิ่งที่อยากให้ทีมร้านหรือเพื่อนสัตว์ช่วยในโปรเจกต์",
    en: "Tell us the brand, type of project, preferred date, and how you’d like the café team or animals to be involved.",
  },
  facebookAction: {
    th: "ติดต่อทาง Facebook",
    en: "Contact us on Facebook",
  },
  yagiDescription: {
    th: "แคมเปญอาหารเสริมสัตว์เลี้ยงที่มีน้องบันนี่และน้องออรินจิร่วมถ่ายโฆษณา",
    en: "A pet supplement campaign featuring Bunny, our dog, and Orenji, our cat.",
  },
  yagiDogAlt: {
    th: "โปสเตอร์ Yagi Milk Probiotic ฉบับน้องบันนี่",
    en: "Yagi Milk Probiotic ad featuring Bunny the dog",
  },
  yagiCatAlt: {
    th: "โปสเตอร์ Yagi Milk Probiotic ฉบับน้องออรินจิ",
    en: "Yagi Milk Probiotic ad featuring Orenji the cat",
  },
  suzukiDescription: {
    th: "ภาพบรรยากาศงาน Suzuki Demo Day ที่ A Cup of Zoo",
    en: "Scenes from Suzuki Demo Day at A Cup of Zoo.",
  },
  yagiTitle: {
    th: "Yagi Milk Probiotic",
    en: "Yagi Milk Probiotic",
  },
  suzukiTitle: {
    th: "Suzuki Demo Day",
    en: "Suzuki Demo Day",
  },
  homeTitle: {
    th: "ทัวร์กลุ่ม & ร่วมงาน",
    en: "Group visits & collaborations",
  },
  homeDescription: {
    th: "พาคณะมาเจอเพื่อนสัตว์ ชวนเราร่วมแคมเปญ หรือมาจัดอีเวนต์ที่ร้าน",
    en: "Bring your group to meet our animals, involve us in your next campaign, or host an event at the café.",
  },
  visitGroupTitle: {
    th: "มาเป็นหมู่คณะ",
    en: "Visiting as a group",
  },
  visitGroupDescription: {
    th: "สำหรับทัศนศึกษาและการเยี่ยมชมเป็นหมู่คณะ ติดต่อร้านล่วงหน้าเพื่อคุยเรื่องวัน จำนวนคน และกิจกรรม",
    en: "For school trips and group visits, get in touch ahead of time to discuss dates, group size and activities.",
  },
};

export const clubCopy = {
  title: {
    th: "Zoo Clubs สมาชิกและสิทธิพิเศษ",
    en: "Zoo Clubs membership & benefits",
  },
  seoDescription: {
    th: "สมัคร Zoo Clubs ฟรีผ่าน LINE @acupofzoo สะสม {bahtPerPoint} บาทต่อ 1 แต้ม ดูสมาชิกทั้ง 5 ระดับ ของแลกแต้ม และพาร์ตเนอร์ของ A Cup of Zoo",
    en: "Join Zoo Clubs free through LINE @acupofzoo. Earn 1 point per {bahtPerPoint} THB and explore five membership tiers, rewards and A Cup of Zoo partners.",
  },
  heroEyebrow: {
    th: "มาเป็นเพื่อนกัน",
    en: "A little closer, every visit",
  },
  heroTitle: {
    th: "ยิ่งมาบ่อย ยิ่งสนิทกับน้อง ๆ",
    en: "More visits. More time with your favourites.",
  },
  heroDescription: {
    th: "สมัครฟรีผ่าน LINE สะสมแต้มทุกบิล แล้วขยับจาก Friend ไปเป็น Family ของน้อง ๆ",
    en: "Join free on LINE, collect points with each bill and work your way from Friend to Family.",
  },
  joinAction: {
    th: "สมัคร Zoo Clubs ฟรี",
    en: "Join Zoo Clubs free",
  },
  joinInstructions: {
    th: "เพิ่มเพื่อน LINE @acupofzoo แล้วกด “สมัครสมาชิก” เพื่อสมัครและดูข้อมูลสมาชิก",
    en: "Add LINE @acupofzoo, then select “สมัครสมาชิก” (Join membership) to sign up and view your membership.",
  },
  firstTier: {
    th: "เริ่มต้นที่ Friend",
    en: "Start as a Friend",
  },
  welcome: {
    th: "{welcomePoints} แต้ม",
    en: "{welcomePoints} points",
  },
  welcomeDescription: {
    th: "รับทันทีเมื่อสมัครสมาชิกฟรี",
    en: "Yours when you join for free",
  },
  pointRate: {
    th: "{bahtPerPoint} บาท = 1 แต้ม",
    en: "{bahtPerPoint} THB = 1 point",
  },
  pointRateDescription: {
    th: "สะสมได้ทุกบิล รวมแพ็กเกจ",
    en: "Earn on every bill, including passes",
  },
  accumulation: {
    th: "ยอดสะสม {yearTitle}",
    en: "{yearTitle} of spending",
  },
  accumulationDescription: {
    th: "ถึงเกณฑ์ ขยับระดับอัตโนมัติ",
    en: "Reach the threshold to move up a tier",
  },
  tiersTitle: {
    th: "5 ระดับความสนิท",
    en: "Five levels of friendship",
  },
  tierGuide: {
    th: "ขยับระดับตามยอดใช้จ่ายสะสม {years} แถบสีพร้อมป้าย “เพิ่มสิทธิ์” ช่วยให้เห็นสิทธิ์ที่เพิ่มจากระดับก่อน",
    en: "Move up with {years} of accumulated spending. Coloured rows marked “Added benefit” show what improves from the previous level.",
  },
  discountTitle: {
    th: "ส่วนลดอาหารและเครื่องดื่ม",
    en: "Food & drink discount",
  },
  guestTitle: {
    th: "พาเพื่อนมาฟรี*",
    en: "Bring a friend free*",
  },
  couponsTitle: {
    th: "คูปองรายปี",
    en: "Annual coupons",
  },
  birthdayTitle: {
    th: "เดือนเกิด",
    en: "Birthday month",
  },
  birthdayBenefit: {
    th: "HBD Cake + แต้ม x2",
    en: "HBD cake + double points",
  },
  souvenir: {
    th: "+ ของที่ระลึก",
    en: "+ souvenir",
  },
  rewardsTitle: {
    th: "แต้มแลกอะไรได้บ้าง",
    en: "What can your points get you?",
  },
  termsTitle: {
    th: "ก่อนใช้สิทธิ",
    en: "Before using your benefits",
  },
  tierTerms: {
    th: "ระดับคิดจากยอดใช้จ่ายสะสม {years} ส่วนลดใช้กับอาหารและเครื่องดื่มเท่านั้น",
    en: "Tiers are based on {years} of accumulated spending. Discounts apply to food and drinks only.",
  },
  guestTerms: {
    th: "พาเพื่อนฟรีเฉพาะวันธรรมดา รายชื่อเพื่อนต้องไม่ซ้ำกัน เพื่อนต้องสมัครสมาชิกใหม่ และใช้สิทธิ์เข้าโซนเดียวกับสมาชิก",
    en: "Free friend visits are on weekdays only. Each friend must be different, join as a new member and enter the same zone as the member.",
  },
  birthdayTerms: {
    th: "HBD Cake เมื่อใช้จ่ายครบ {spend} บาทในเดือนเกิด จำกัด 1 สิทธิ์",
    en: "The HBD cake requires spending of {spend} THB during your birthday month, limited to one redemption.",
  },
  couponTerms: {
    th: "คูปองรายปีให้ทุกปีที่ยังอยู่ในระดับนั้น เงื่อนไขเป็นไปตามที่ร้านกำหนดและอาจเปลี่ยนแปลงได้ สอบถามทีมร้านก่อนใช้สิทธิ",
    en: "Annual coupons are provided for each year you remain in that tier. Café terms apply and may change; check with the team before redeeming.",
  },
  partnersTitle: {
    th: "เพื่อนของ A Cup of Zoo",
    en: "Friends of A Cup of Zoo",
  },
  homeTitle: {
    th: "ยิ่งมา ยิ่งสนิท",
    en: "Make yourself a regular",
  },
  homeDescription: {
    th: "สมัครสมาชิกฟรีผ่าน LINE สะสมแต้มทุกบิล แล้วค่อย ๆ ขยับจาก Friend ไปเป็น Family ของน้อง ๆ",
    en: "Join free on LINE, collect points with every bill and grow from Friend to Family.",
  },
  homeWelcome: {
    th: "รับ {welcomePoints} แต้ม",
    en: "{welcomePoints} welcome points",
  },
  homeWelcomeDescription: {
    th: "เมื่อสมัครสมาชิก",
    en: "When you join",
  },
  homePointRate: {
    th: "{bahtPerPoint} บาท = 1 แต้ม",
    en: "{bahtPerPoint} THB = 1 point",
  },
  homePointRateDescription: {
    th: "ทุกบิล รวมแพ็กเกจ",
    en: "Every bill, including passes",
  },
  homeAction: {
    th: "รู้จัก Zoo Clubs และสมัครฟรี",
    en: "Explore Zoo Clubs & join free",
  },
};
