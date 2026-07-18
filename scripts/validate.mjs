import { readFileSync } from "node:fs";
import Ajv from "ajv";
import addFormats from "ajv-formats";

const schema = JSON.parse(readFileSync(new URL("../schema/crosswalk.schema.json", import.meta.url), "utf8"));
const data = JSON.parse(readFileSync(new URL("../data/crosswalk.json", import.meta.url), "utf8"));

const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);

const validate = ajv.compile(schema);
if (validate(data)) {
  console.log("data/crosswalk.json valid");
} else {
  console.error("data/crosswalk.json INVALID");
  for (const err of validate.errors) console.error(`  ${err.instancePath || "/"} ${err.message}`);
  process.exit(1);
}
