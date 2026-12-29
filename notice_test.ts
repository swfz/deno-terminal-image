import { assertEquals } from "@std/testing/asserts";
import { MOVED_NOTICE, NOTICE_BACKGROUND, NOTICE_FONT, NOTICE_HEIGHT, NOTICE_TEXT, renderNotice } from "./notice.ts";

const makeFakeCtx = () => {
  const ops: unknown[] = [];
  const ctx = {
    font: "50pt notosans",
    fillStyle: "",
    fillRect(x: number, y: number, w: number, h: number) {
      ops.push({ kind: "rect", fillStyle: ctx.fillStyle, x, y, w, h });
    },
    fillText(text: string, x: number, y: number) {
      ops.push({ kind: "text", fillStyle: ctx.fillStyle, font: ctx.font, text, x, y });
    },
  };
  return { ops, ctx };
};

Deno.test("MOVED_NOTICE tells the new host and that the old host will stop", () => {
  assertEquals(
    MOVED_NOTICE,
    "Moved to terminal-image.swfz.dev. terminal-image.swfz.deno.net will stop working soon",
  );
});

Deno.test("renderNotice draws white text on a red band across the top", () => {
  const { ops, ctx } = makeFakeCtx();
  renderNotice(ctx, "Moved", 1200);

  assertEquals(ops, [
    { kind: "rect", fillStyle: NOTICE_BACKGROUND, x: 0, y: 0, w: 1200, h: NOTICE_HEIGHT },
    { kind: "text", fillStyle: NOTICE_TEXT, font: NOTICE_FONT, text: "Moved", x: 10, y: 22 },
  ]);
});

Deno.test("renderNotice keeps the band above the top status line, which starts at y=30", () => {
  assertEquals(NOTICE_HEIGHT <= 30, true);
});

Deno.test("renderNotice restores the font", () => {
  const { ctx } = makeFakeCtx();
  renderNotice(ctx, "Moved", 1200);

  assertEquals(ctx.font, "50pt notosans");
});
