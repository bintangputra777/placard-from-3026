// Placard from 3026: Explain a 2026 Household Object to Future Archaeologists
// slug: u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae
// Gate: one sentence, 1-280 characters; judged on wit, specificity, deadpan realism.
// Revised: swapped "insisted, without evidence" for the drier "maintained, against the
// evidence of their own eyes", and flattened the ending to "served as storage for trays"
// so the whole card keeps the bored, official curatorial voice with no wink.
const LINE = "Air fryer (c. 2026): a small oven whose owners maintained, against the evidence of their own eyes, that it was not an oven, using it daily for frozen potatoes while the full-size oven beneath it served as storage for trays.";
import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
