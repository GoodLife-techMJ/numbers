// 這一卷書的基本資料：書名、存檔名稱、封面經文、另外兩卷書的入口
export const BOOK = {
  name: '民數記',
  chapterCount: 36,
  saveKey: 'numbers-journey',
  cover: { text: '願耶和華向你仰臉，賜你平安。', ref: '民數記 6:26' }, // 信望愛站 FHL和合本
  closing: '民數記三十六章，到這裡走完了',
  companions: [
    { label: '創世記', url: 'https://goodlife-techmj.github.io/genesis/' },
    { label: '出埃及記', url: 'https://goodlife-techmj.github.io/exodus/' },
  ],
};
