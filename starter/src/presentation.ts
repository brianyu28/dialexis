import { Spark } from "@brianyu28/dialexis";

import { size } from "./size";
import { TitleSlide } from "./slides/TitleSlide";

export const presentation = Spark.Presentation({
  title: "{{ projectTitle }}",
  size,
  slides: [TitleSlide],
});
