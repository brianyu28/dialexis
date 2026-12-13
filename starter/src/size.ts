import { Spark } from "@brianyu28/dialexis";
import { getSizingFunctions } from "presenter";

export const size = Spark.Size.PRIMARY;
export const { position, scaleX, scaleY } = getSizingFunctions(size);
