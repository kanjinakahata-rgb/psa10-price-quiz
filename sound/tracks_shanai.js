// 社内版（GAS版・オフライン版）で使う音。公開サイトの tracks.js とは別（公開サイトのクイズには曲を入れていない）
// tracks：ファイル名（.mp3 を除く）と、その曲の大きさ（無音を除いた平均の音量 dB）。音量を揃えるのに使う
// base：音のファイルを置いている場所＝このファイルと同じフォルダ（オフライン版は手元、GAS版は公開サイト）
window.SOUND_SET = {
  base: document.currentScript && document.currentScript.src ? new URL('./', document.currentScript.src).href : '',
  tracks: {
    bgm_shizuku_waltz: -14.2,   // BGMer「雫のワルツ」（ロング版 約11分・96kbps に軽くした）
    bgm_sonna_bakana: -12.8,    // BGMer「そんなバカな！」（ロング版 約10分・96kbps に軽くした）
  },
  town: 'bgm_shizuku_waltz',          // ゲーム中以外（ログイン・モード選択・ランキングなど）
  battles: ['bgm_sonna_bakana'],      // ゲーム中
  big: 'bgm_shizuku_waltz', bigStart: 0,   // 結果発表（10問以上正解）
  victory: 'bgm_shizuku_waltz',       // 結果発表（10問未満）
  click: 'click', clickDb: -24.4,     // ボタン音：効果音ラボ「決定ボタンを押す12」
  credit: '効果音：効果音ラボ ／ BGM：BGMer',
};
