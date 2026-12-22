import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const sample = JSON.parse(readFileSync(new URL("fixture.json", import.meta.url), "utf8"));
const check = process.argv[2];
if (check === "expo-config") {
  assert.equal(sample.mode, "simulation");
  assert.equal(sample.name, "parcel-lab");
} else if (check === "native-version") {
  const { version, iosVersion, previousVersion, nativeChanged } = sample;
  assert.ok(Number.isSafeInteger(previousVersion) && previousVersion > 0);
  assert.ok(Number.isSafeInteger(version) && version >= previousVersion);
  assert.equal(iosVersion, version);
  assert.equal(typeof nativeChanged, "boolean");
  if (nativeChanged && process.env.SAME_VERSION_BUILD !== "1") {
    assert.ok(version > previousVersion, "A simulated native change requires a version increase");
  }
} else {
  throw new Error("Choose expo-config or native-version");
}
console.log(`${check} passed`);
