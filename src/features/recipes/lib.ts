import type { RecipeIngredient, RecipeIngredientRequest } from "@/shared/api/types";

const NUMBER = "[\\d¼-¾⅐-⅞][\\d¼-¾⅐-⅞.,/⁄–-]*";
const UNIT =
  "(?:cups?|tbsps?|tablespoons?|tsps?|teaspoons?|kg|g|grams?|ml|l|litres?|liters?|oz|ounces?|lbs?|pounds?|pinch|cloves?|cans?|sticks?)\\b\\.?";
const AMOUNT_AND_NAME = new RegExp(
  `^(${NUMBER}(?:\\s+(?:to\\s+)?${NUMBER})*(?:\\s*${UNIT})?)\\s+(.+)$`,
  "i",
);
/** Longest amount the API stores. */
const MAX_AMOUNT = 50;

/** Splits "2 cups flour" so that the same ingredient has one name across recipes. */
export function parseIngredient(line: string): RecipeIngredientRequest {
  const [, quantity, ingredientName] = AMOUNT_AND_NAME.exec(line) ?? [];
  return ingredientName && quantity.length <= MAX_AMOUNT
    ? { quantity, ingredientName }
    : { ingredientName: line };
}

export function ingredientAmount({ quantity, unit }: RecipeIngredient) {
  return [quantity, unit].filter(Boolean).join(" ");
}

export function splitLines(text: string) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export function formatMinutes(total: number) {
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  return [hours && `${hours} hr`, (minutes || !hours) && `${minutes} min`]
    .filter(Boolean)
    .join(" ");
}
