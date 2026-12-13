import { Spark } from "@brianyu28/dialexis";
import { Anchor, Slide } from "presenter";

import { position } from "../size";

const title = Spark.TitleText("{{ projectTitle }}", {
  anchor: Anchor.CENTER,
  fontSize: 150,
  ...position(0.5, 0.5),
});

export const TitleSlide = Slide({
  objects: [title],
});
