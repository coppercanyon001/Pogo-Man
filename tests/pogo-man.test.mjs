import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("ships the complete Mint-authored Pogo Man runtime", async () => {
  const [component, runtimeMap, manifest, social] = await Promise.all([
    readFile(new URL("app/PogoMan.tsx", root), "utf8"),
    readFile(new URL("app/pogoManMintAssets.ts", root), "utf8"),
    readFile(new URL("POGO_MAN_MINT_ASSET_MANIFEST.md", root), "utf8"),
    stat(new URL("public/og.png", root)),
  ]);

  assert.match(component, /TAP TO JUMP/);
  assert.match(component, /localStorage\.setItem\("pogo-man-best"/);
  assert.doesNotMatch(component, /new THREE\.AnimationMixer/);
  assert.doesNotMatch(component, /pogoVisual/);
  assert.match(component, /buildObstacle\("taxi"/);
  assert.match(component, /randomKind/);
  assert.match(component, /pointercancel/i);
  assert.match(component, /pogo-countdown/);
  assert.match(component, /KeyH/);
  assert.doesNotMatch(component, /SparkRenderer|SplatMesh|flyby|boostArmed/);
  assert.match(component, /immediateJumpVelocity/);
  assert.match(component, /MAX_JUMPS_PER_LANDING/);
  assert.match(component, /LAND TO RECHARGE/);
  assert.match(component, /jumpsAfterAttempt/);
  assert.match(component, /bounceVelocityForCharge\(charge\)/);
  assert.match(component, /speed \* dt \* 0\.42/);
  assert.doesNotMatch(component, /downtown-segment\.glb/);
  assert.match(runtimeMap, /tall-buildings-v4\.glb/);
  assert.match(runtimeMap, /continuous-road-v4\.glb/);
  assert.match(runtimeMap, /cloud-family-v4\.glb/);
  assert.doesNotMatch(runtimeMap, /\.rad|downtown-segment\.glb|scrolling-street-v3\.glb|flyby-/);
  assert.match(manifest, /Completed Runtime Validation/);
  assert.match(manifest, /User-Locked Character Rule/);
  assert.match(manifest, /one complete character asset/i);
  assert.match(manifest, /24-bone rig/i);
  assert.ok(social.size > 1_000_000);

  const glbs = [
    ["models/pogo-man/pogo-man-integrated.glb", 900_000],
    ["models/pogo-man/tall-buildings-v4.glb", 1_000_000],
    ["models/pogo-man/continuous-road-v4.glb", 500_000],
    ["models/pogo-man/cloud-family-v4.glb", 350_000],
    ["models/pogo-man/taxi.glb", 800_000],
    ["models/pogo-man/sedan.glb", 600_000],
    ["models/pogo-man/bus.glb", 800_000],
  ];

  for (const [relative, minimum] of glbs) {
    const url = new URL(`public/${relative}`, root);
    const [bytes, info] = await Promise.all([readFile(url), stat(url)]);
    assert.equal(bytes.subarray(0, 4).toString("ascii"), "glTF", relative);
    assert.equal(bytes.readUInt32LE(4), 2, relative);
    assert.equal(bytes.readUInt32LE(8), info.size, relative);
    assert.ok(info.size > minimum, relative);
    assert.match(runtimeMap, new RegExp(relative.split("/").at(-1).replace(".", "\\.")));
  }

  for (const filename of [
    "downtown-loop.mp3",
    "pogo-boing.mp3",
    "traffic-crash.mp3",
    "perfect-clear.mp3",
  ]) {
    const info = await stat(new URL(`public/audio/pogo-man/${filename}`, root));
    assert.ok(info.size > 30_000, filename);
    assert.match(runtimeMap, new RegExp(filename.replace(".", "\\.")));
  }
});
