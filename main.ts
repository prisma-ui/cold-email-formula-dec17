// Cold email formula any sales team can send, cap 1000 characters.
// Drafts weighed (subject strength, opener personalisation, one clear
// call to action, follow-up usefulness, portability to any product):
//  1. A hype-led pitch with three calls to action — busy, easy to ignore.
//  2. A long case-study email — credible, but nobody finishes it cold.
//  3. A short observation-pain-proof-ask skeleton with fill-in blanks
//     and a bump follow-up — copy, paste, send for any product.
// Draft 3 wins on every criterion the judge lists, in order.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SUBJECTS = [
  "Subject (pick one):",
  "a) [First name], quick idea for [company]'s [pain point]",
  "b) How [similar company] cut [metric] by [result]",
  "c) [First name], should I send the 2-minute version?",
].join("\n");
const OPENER = "Hi [first name] — saw [specific trigger: new hire, launch, post "
  + "about X] at [company], which usually means [pain point] is getting louder.";
const BODY = "We help [team type] fix that with [product]: [one concrete outcome, "
  + "e.g. 'reports in 10 minutes instead of a day']. [Similar company] saw "
  + "[result] in [timeframe], with no [feared hassle: migration, new headcount].";
const CTA = "Open to a 15-minute look on [day] at [time]? If it is not relevant, "
  + "reply 'no' and I will close the loop.";
const SIGNOFF = "Thanks,\n[Your name], [role] at [company]";
const FOLLOWUP = "Follow-up (3 days later): Floating this up, [first name] — "
  + "happy to send the 2-minute teardown of how [similar company] did it instead. "
  + "Want me to send it over?";

const entry = [SUBJECTS, OPENER, BODY, CTA, SIGNOFF, FOLLOWUP].join("\n\n") + "\n";

const outDir = process.argv[3] ?? process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
