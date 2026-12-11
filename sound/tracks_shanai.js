// 社内版（GAS版・オフライン版）で使う音。公開サイトの tracks.js とは別（公開サイトのクイズには曲を入れていない）
// tracks：ファイル名（拡張子を除く）と、その曲の大きさ（平均の音量 dB）。音量を揃えるのに使う
// base：音のファイルを置いている場所＝このファイルと同じフォルダ（オフライン版は手元、GAS版は公開サイト）
// packed：12/11 からの新しい曲（OpenTracks のゲームボーイ風の曲）。.dat は、そのままでは開けない形にした mp3（画面が読みこんでから元に戻す）
//   OpenTracks の規約で、ゲームに入れた音源は「かんたんに取り出せないようにする」ことになっているため
//   古い画面（12/11 より前）は packed を見ないので、下の tracks（前の曲）のまま動く。全員が 12/11 以降になったら前の曲は消してよい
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
  packed: {
    tracks: {
      bgm_bouken_jitensha: -18.2,   // じゅんいちろう「冒険は自転車で」（OpenTracks。前後の無音を切ってループしやすく・128kbps）
      bgm_match_up: -16.6,          // マイマイシ「MATCH UP!!」（OpenTracks。最後のフェードを切ってループしやすく・128kbps）
      bgm_round_round: -16.0,       // shimtone「Round Round」（OpenTracks。ループ用・128kbps）。RUSH 中なので少しだけ大きめ
    },
    town: 'bgm_bouken_jitensha',
    battles: ['bgm_match_up'],        // ゲーム中（ふつう）
    rush: 'bgm_round_round',          // ゲーム中・5問連続（EX RUSH）から。連続が止まったら battles に戻る
    big: 'bgm_bouken_jitensha', bigStart: 0,
    victory: 'bgm_bouken_jitensha',
    credit: '効果音：効果音ラボ ／ BGM：OpenTracks（じゅんいちろう「冒険は自転車で」・マイマイシ「MATCH UP!!」・shimtone「Round Round」）／ 曲や効果音のファイルを取り出して、このクイズ以外で使うことは禁止です',
  },
};
