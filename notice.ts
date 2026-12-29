// 移転の案内。旧サービスの画像の一番上の空いている帯(y: 0-30)に描く
// 移転したことと、旧 URL がいずれ使えなくなることを1行で伝える。
// Deno Deploy の終了日は未公表なので、日付は書かない
const MOVED_NOTICE = "Moved to terminal-image.swfz.dev. terminal-image.swfz.deno.net will stop working soon";

// 配色の指定によらず目立つよう、赤地に白で固定する
const NOTICE_BACKGROUND = "#cf222e";
const NOTICE_TEXT = "#ffffff";
const NOTICE_FONT = "16pt notosans";
// TopStatusLine が y=30 から始まるので、重ならない高さにする
const NOTICE_HEIGHT = 30;

interface NoticeContext {
  font: string;
  fillStyle: string;
  fillRect(x: number, y: number, width: number, height: number): void;
  fillText(text: string, x: number, y: number): void;
}

const renderNotice = (ctx: NoticeContext, notice: string, width: number) => {
  const font = ctx.font;

  ctx.fillStyle = NOTICE_BACKGROUND;
  ctx.fillRect(0, 0, width, NOTICE_HEIGHT);
  ctx.font = NOTICE_FONT;
  ctx.fillStyle = NOTICE_TEXT;
  ctx.fillText(notice, 10, 22);

  ctx.font = font;
};

export { MOVED_NOTICE, NOTICE_BACKGROUND, NOTICE_FONT, NOTICE_HEIGHT, NOTICE_TEXT, renderNotice };
