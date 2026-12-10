import golden from "../../../../milestones/avatar-rework/avatar-fixtures.json";
import {
  AVATAR_OPTIONS,
  type AvatarRender,
  type AvatarSpec,
  avatarSpec,
  type FxPixel,
  randomAvatar,
  renderAvatar,
} from "../../../src/features/dancers/avatar";
import { seededAvatar } from "../../../src/features/dancers/avatarSeed";

type Fixture = AvatarRender & { name: string; spec: Partial<AvatarSpec> };

const fixtures = golden.fixtures as Fixture[];

/** Each pixel's effect layers in drawing order: the order between pixels changes nothing. */
function byPixel(fx: FxPixel[]) {
  const layers: Record<string, string[]> = {};
  for (const [x, y, kind] of fx) (layers[`${x},${y}`] ??= []).push(kind);
  return layers;
}

describe("pixel avatar renderer", () => {
  it("has the reference generator's 44 golden avatars to match", () => {
    expect(fixtures).toHaveLength(44);
  });

  it.each(fixtures.map((fixture) => [fixture.name, fixture] as const))(
    "draws %s pixel for pixel",
    (_, { spec, sprite, fx, background, ring, rim }) => {
      const drawn = renderAvatar(avatarSpec(spec));
      expect(drawn.sprite).toEqual(sprite);
      expect(byPixel(drawn.fx)).toEqual(byPixel(fx));
      expect([drawn.background, drawn.ring, drawn.rim]).toEqual([
        background,
        ring,
        rim,
      ]);
    },
  );
});

describe("randomAvatar", () => {
  it("draws a valid avatar every time", () => {
    const slots = Object.keys(seededAvatar("seed")).sort();
    const options: Record<string, readonly string[]> = AVATAR_OPTIONS;
    for (let n = 0; n < 200; n++) {
      const avatar = randomAvatar();
      expect(Object.keys(avatar).sort()).toEqual(slots);
      for (const [slot, value] of Object.entries(avatar)) {
        if (slot in options) expect(options[slot]).toContain(value);
        else expect(typeof value).toBe("boolean");
      }
    }
  });
});
