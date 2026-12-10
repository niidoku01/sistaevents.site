// Import all static images
// Lights
import light1 from "@/assets/lights/light 1.jpg?responsive";
import light2 from "@/assets/lights/light 2.jpg?responsive";
import light3 from "@/assets/lights/light 3.jpg?responsive";
import light4 from "@/assets/lights/light 4.jpg?responsive";
import light5 from "@/assets/lights/light 5.jpg?responsive";

// Chairs
import chair1 from "@/assets/chairs/chair 1.jpg?responsive";
import chair2 from "@/assets/chairs/chair 2.jpg?responsive";
import chair3 from "@/assets/chairs/chair 3.jpg?responsive";
import chair4 from "@/assets/chairs/chair 4.jpg?responsive";
import chair5 from "@/assets/chairs/chair 5.jpg?responsive";
import chair6 from "@/assets/chairs/chair 6.jpg?responsive";

// Tables
import table2 from "@/assets/Table/table 2.jpg?responsive";
import table3 from "@/assets/Table/table 3.jpg?responsive";

// Tents
import tent1 from "@/assets/tents/tent 1.jpg?responsive";
import tent2 from "@/assets/tents/tent 2.jpg?responsive";
import tent3 from "@/assets/tents/tent 3.jpg?responsive";
import tent4 from "@/assets/tents/tent 4.jpg?responsive";

// Flatware (only 2, 4, 5 exist; 1 and 3 are missing)
import flatware2 from "@/assets/flatware/flatware 2.jpg?responsive";
import flatware4 from "@/assets/flatware/flatware 4.jpg?responsive";
import flatware5 from "@/assets/flatware/flatware 5.jpg?responsive";

// Others (missing: 2)
import other1 from "@/assets/others/other 1.jpg?responsive";
import other3 from "@/assets/others/other 3.jpg?responsive";
import other4 from "@/assets/others/other 4.jpg?responsive";
import other5 from "@/assets/others/other 5.jpg?responsive";
import other6 from "@/assets/others/other 6.jpg?responsive";
import other7 from "@/assets/others/other 7.jpg?responsive";
import other8 from "@/assets/others/others 8.jpg?responsive";
import other9 from "@/assets/others/other 9.jpg?responsive";

// Flowers
import flower1 from "@/assets/flowers/flower 1.jpg?responsive";
import flower2 from "@/assets/flowers/flower 2.jpg?responsive";
import flower3 from "@/assets/flowers/flower 3.jpg?responsive";
import flower4 from "@/assets/flowers/flower 4.jpg?responsive";
import flower5 from "@/assets/flowers/flower 5.jpg?responsive";

// Hero/About images
import sistaEvents from "@/assets/sista-events.jpeg?responsive";
import sabout from "@/assets/sabout.jpeg?responsive";
import sistalogo from "@/assets/sistalogo.svg";
import decSistaLogoSvg from "@/assets/dec.sista logo.svg";
// Pre-rendered from @/assets/dec.sista logo.svg for sharp high-DPI rendering & fast splash load
import decSistaLogo128 from "@/assets/dec-sista-logo-128.webp";
import decSistaLogo256 from "@/assets/dec-sista-logo-256.webp";
import decSistaLogo512 from "@/assets/dec-sista-logo-512.webp";

const decSistaLogoSrcSet = `${decSistaLogo128} 128w, ${decSistaLogo256} 256w, ${decSistaLogo512} 512w`;

export const images = {
  lights: { light1, light2, light3, light4, light5 },
  chairs: { chair1, chair2, chair3, chair4, chair5, chair6 },
  tables: { table2, table3 },
  tents: { tent1, tent2, tent3, tent4 },
  flatware: { flatware2, flatware4, flatware5 },
  others: { other1, other3, other4, other5, other6, other7, other8, other9 },
  flowers: { flower1, flower2, flower3, flower4, flower5 },
  misc: {
    sistaEvents,
    sabout,
    sistalogo,
    decSistaLogoSvg,
    decSistaLogo: decSistaLogo256,
    decSistaLogoSrcSet,
  },
};
