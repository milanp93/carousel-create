import { loadFont as loadBebas } from "@remotion/google-fonts/BebasNeue";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadOpenSans } from "@remotion/google-fonts/OpenSans";

// Load once at module import — Remotion handles render-time font readiness.
loadBebas("normal", { weights: ["400"] });
loadMontserrat("normal", { weights: ["700", "800"] });
loadOpenSans("normal", { weights: ["400", "600"] });
