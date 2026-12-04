/* ==========================================================================
   神話と聖書の書庫 — 人物辞典・クロス比較・入門ガイド・慣用句・クイズ
   ========================================================================== */

window.MYTH_FIGURES = [
  /* 旧約聖書 */
  {
    name: 'アダムとイブ',
    alias: 'Adam & Eve',
    category: 'old-testament',
    role: '最初の人類',
    symbol: '善悪の知識の木・エデンの園',
    desc: '土の塵から創られた最初の男アダムと、その肋骨から創られた最初の女イブ。蛇の誘惑で禁断の果実を食べ、楽園を追放された。',
    stories: ['ot-creation']
  },
  {
    name: 'ノア',
    alias: 'Noah',
    category: 'old-testament',
    role: '大洪水の方舟を築いた義人',
    symbol: '方舟・オリーブの葉・虹',
    desc: '堕落した世界でただ一人神に忠実だった人物。巨大な方舟で家族と動物たちを大洪水から救い、虹の契約を受け取った。',
    stories: ['ot-noah-babel']
  },
  {
    name: 'アブラハム',
    alias: 'Abraham（旧名アブラム）',
    category: 'old-testament',
    role: '信仰の父・三大一神教の始祖',
    symbol: '満天の星・祭壇',
    desc: '神の約束を信じて故郷ウルを旅立ち、一人息子イサクを捧げる試練すら乗り越えたユダヤ教・キリスト教・イスラム教共通の始祖。',
    stories: ['ot-patriarchs']
  },
  {
    name: 'ヨセフ',
    alias: 'Joseph',
    category: 'old-testament',
    role: '夢を解くエジプトの宰相',
    symbol: '彩り豊かな長衣・7本の麦穂',
    desc: '兄たちに奴隷として売られながらも誠実さと夢占いの知恵でエジプトの宰相に上り詰め、飢饉から家族を救って赦した。',
    stories: ['ot-patriarchs']
  },
  {
    name: 'モーセ',
    alias: 'Moses',
    category: 'old-testament',
    role: '出エジプトの指導者・最大の預言者',
    symbol: '杖・十戒の石板・燃える柴',
    desc: 'エジプト王女に拾われ育ったヘブライ人。神の力で紅海を割り奴隷だった民を解放し、シナイ山で「十戒」を授かった。',
    stories: ['ot-exodus']
  },
  {
    name: 'ダビデ',
    alias: 'King David',
    category: 'old-testament',
    role: 'イスラエル統一王・詩人',
    symbol: '投石器・竪琴・ダビデの星',
    desc: '羊飼いの少年時代に巨人ゴリアテを倒し、エルサレムを都とするイスラエル王国を築いた名王。弱さと悔い改めも率直に描かれる。',
    stories: ['ot-kings']
  },
  {
    name: 'ソロモン',
    alias: 'King Solomon',
    category: 'old-testament',
    role: '知恵の王・エルサレム神殿建立者',
    symbol: '神殿・知恵の書・ソロモンの印章',
    desc: 'ダビデの子。神に富ではなく「知恵」を求め、赤子をめぐる名裁判と壮麗な神殿建築で王国に黄金時代をもたらした。',
    stories: ['ot-kings']
  },
  {
    name: 'ヨブ',
    alias: 'Job',
    category: 'old-testament',
    role: '不条理な試練に耐えた義人',
    symbol: '灰の上の忍耐',
    desc: '罪もないのに家族・財産・健康をすべて奪われながら、安易な因果応報論を退けて神と向き合い続けた『ヨブ記』の主人公。',
    stories: ['ot-job-jonah']
  },
  {
    name: 'ヨナ',
    alias: 'Jonah',
    category: 'old-testament',
    role: '大魚に呑まれた預言者',
    symbol: '巨大な魚（クジラ）',
    desc: '敵国ニネベへの説教命令から逃亡して海に投げ出され、大魚の腹で3日間を過ごしたのち神の広い慈悲を学んだ預言者。',
    stories: ['ot-job-jonah']
  },

  /* 新約聖書 */
  {
    name: 'イエス・キリスト',
    alias: 'Jesus Christ（ナザレのイエス）',
    category: 'new-testament',
    role: '救世主（メシア）・キリスト教の中心',
    symbol: '十字架・パンと葡萄酒・小羊',
    desc: 'ガリラヤで「隣人愛」と「赦し」を説き、たとえ話と奇跡で人々を導いた。十字架で処刑された三日後に復活したと伝えられる。',
    stories: ['nt-nativity-ministry', 'nt-parables', 'nt-passion', 'nt-revelation']
  },
  {
    name: '聖母マリア',
    alias: 'Virgin Mary',
    category: 'new-testament',
    role: 'イエスの母',
    symbol: '白百合・青いマント',
    desc: '大天使ガブリエルの受胎告知を受け入れ、ベツレヘムでイエスを出産した女性。十字架の足元まで息子を見守り続けた。',
    stories: ['nt-nativity-ministry']
  },
  {
    name: '洗礼者ヨハネ',
    alias: 'John the Baptist',
    category: 'new-testament',
    role: 'イエスの先駆者・荒野の預言者',
    symbol: 'ヨルダン川・葦の十字架',
    desc: 'らくだの毛衣を纏いヨルダン川で悔い改めの洗礼を授けていた預言者。イエスに洗礼を授け、のちにヘロデ王に斬首された。',
    stories: ['nt-nativity-ministry']
  },
  {
    name: '聖ペトロ',
    alias: 'Saint Peter（シモン）',
    category: 'new-testament',
    role: '十二使徒の筆頭・初代ローマ教皇とされる',
    symbol: '天国の鍵・逆さ十字',
    desc: 'ガリラヤ湖の漁師出身の熱い一番弟子。受難の夜に3度イエスを否認する弱さを見せたが、復活後に初期教会の柱となった。',
    stories: ['nt-passion', 'nt-acts-paul']
  },
  {
    name: 'マグダラのマリア',
    alias: 'Mary Magdalene',
    category: 'new-testament',
    role: '復活の最初の証人',
    symbol: '香油の壺',
    desc: 'イエスに従った忠実な女性弟子。十字架刑を見届け、三日目の早朝に墓を訪れて復活したイエスに最初に出会った。',
    stories: ['nt-passion']
  },
  {
    name: 'イスカリオテのユダ',
    alias: 'Judas Iscariot',
    category: 'new-testament',
    role: 'イエスを引き渡した十二使徒の一人',
    symbol: '銀貨30枚・接吻',
    desc: '十二使徒の会計係だったが、銀貨30枚で祭司長たちにイエスの居場所を密告し、ゲツセマネで接吻によって引き渡した。',
    stories: ['nt-passion']
  },
  {
    name: '使徒パウロ',
    alias: 'Paul the Apostle（旧名サウロ）',
    category: 'new-testament',
    role: '異邦人の使徒・最大級の伝道者',
    symbol: '剣・書簡',
    desc: '熱心な迫害者からダマスコ途上で劇的に回心（「目から鱗」）。地中海世界を旅し、キリスト教を世界宗教へと押し広げた。',
    stories: ['nt-acts-paul']
  },
  {
    name: '大天使ミカエル',
    alias: 'Archangel Michael',
    category: 'new-testament',
    role: '天使軍の総司令官',
    symbol: '炎の剣・天秤・竜',
    desc: '名は「神に似たる者は誰か」の意。『ヨハネの黙示録』では天の軍勢を率い、紅の竜（サタン）と戦って地上へ撃退する。',
    stories: ['nt-revelation']
  },

  /* ギリシャ神話 */
  {
    name: 'ゼウス',
    alias: 'Zeus ／ ローマ名：ユピテル（Jupiter）',
    category: 'greek',
    role: 'オリュンポス主神・天空と雷の神',
    symbol: '雷霆（稲妻）・鷲・樫の木',
    desc: '父クロノスを倒して神々の王となった天空神。正義と秩序の守護者である一方、数多くの恋からヘラクレスら英雄をもうけた。',
    stories: ['gr-cosmogony', 'gr-olympians', 'gr-heracles']
  },
  {
    name: 'ヘラ',
    alias: 'Hera ／ ローマ名：ユノ（Juno）',
    category: 'greek',
    role: '神々の女王・結婚と出産の女神',
    symbol: '孔雀・ザクロ・王冠',
    desc: 'ゼウスの正妻にして姉。家庭と婚姻の秩序を守る威厳ある女神だが、夫の浮気相手やその子（ヘラクレス等）には苛烈な嫉妬を見せる。',
    stories: ['gr-olympians', 'gr-heracles']
  },
  {
    name: 'ポセイドン',
    alias: 'Poseidon ／ ローマ名：ネプトゥヌス（Neptune）',
    category: 'greek',
    role: '海と地震と馬の神',
    symbol: '三叉の矛（トライデント）・馬・イルカ',
    desc: 'ゼウスの兄で広大な海の支配者。三叉の矛で嵐や地震を起こし、息子の目を潰したオデュッセウスの帰郷を10年間妨害した。',
    stories: ['gr-cosmogony', 'gr-trojan-odyssey']
  },
  {
    name: 'ハデス',
    alias: 'Hades ／ ローマ名：プルート（Pluto）',
    category: 'greek',
    role: '冥界の王・地下の富の神',
    symbol: '二股の槍・姿隠しの兜・ケルベロス',
    desc: 'ゼウスの長兄。暗黒の冥界を冷徹かつ公正に統べる王で、邪悪な神ではない。妃ペルセポネを深く愛し、一途に守り続けた。',
    stories: ['gr-cosmogony', 'gr-underworld-love']
  },
  {
    name: 'アテナ',
    alias: 'Athena ／ ローマ名：ミネルヴァ（Minerva）',
    category: 'greek',
    role: '知恵・戦略・工芸の処女神',
    symbol: 'フクロウ・オリーブ・盾アイギス',
    desc: 'ゼウスの額から武装して生まれた知略の女神。アテネの守護神であり、ペルセウスやオデュッセウスら知性ある英雄を導いた。',
    stories: ['gr-olympians', 'gr-metamorphoses', 'gr-heroes', 'gr-trojan-odyssey']
  },
  {
    name: 'アポロン',
    alias: 'Apollo ／ ローマ名：アポロ',
    category: 'greek',
    role: '太陽・音楽・予言・医術の神',
    symbol: '黄金の竪琴・月桂樹・弓矢',
    desc: 'ゼウスとレトの子でアルテミスの双子の兄。理性と芸術を司る輝かしい神だが、ダフネへの恋など報われない悲恋も多い。',
    stories: ['gr-olympians', 'gr-metamorphoses']
  },
  {
    name: 'ヘルメス',
    alias: 'Hermes ／ ローマ名：メルクリウス（Mercury）',
    category: 'greek',
    role: '伝令・旅人・商業・盗賊の神',
    symbol: '翼の靴・ケーリュケイオンの杖',
    desc: '機知に富み脚の速い神々の使者。死者の魂を冥界へ案内する役目も担い、ペルセウスら多くの英雄に道具を貸して助けた。',
    stories: ['gr-olympians', 'gr-heroes']
  },
  {
    name: 'プロメテウス',
    alias: 'Prometheus',
    category: 'greek',
    role: '人類の恩人・先見のティタン神',
    symbol: '盗まれた火・鎖と鷲',
    desc: '人類に文明の「火」を与えた罪で岩山に縛られ、永遠の苦痛を受けた反逆の英雄神。名は「先に考える者」を意味する。',
    stories: ['gr-olympians', 'gr-heracles']
  },
  {
    name: 'ペルセポネ',
    alias: 'Persephone ／ ローマ名：プロセルピナ',
    category: 'greek',
    role: '春と豊穣の乙女・冥界の女王',
    symbol: 'ザクロ・水仙・麦の穂',
    desc: 'デメテルの娘。ハデスに攫われて冥界のザクロを食べたことから、地上と冥界を行き来し世界に四季をもたらす存在となった。',
    stories: ['gr-underworld-love']
  },
  {
    name: 'ヘラクレス',
    alias: 'Heracles ／ ローマ名：ヘルクレス（Hercules）',
    category: 'greek',
    role: 'ギリシャ神話最大の半神英雄',
    symbol: '獅子の毛皮・棍棒',
    desc: '並外れた怪力と不屈の精神で「12の功業」をすべて達成し、苦難の果てに人間からオリュンポスの神へと昇華した大英雄。',
    stories: ['gr-heracles']
  },
  {
    name: 'アキレウス',
    alias: 'Achilles',
    category: 'greek',
    role: 'トロイア戦争最強の戦士',
    symbol: '槍・盾・踵（アキレス腱）',
    desc: '短くとも輝かしい栄光の人生を選んだ『イリアス』の主人公。唯一の弱点である踵を矢で射抜かれ、落城を待たず散った。',
    stories: ['gr-trojan-odyssey']
  },
  {
    name: 'オデュッセウス',
    alias: 'Odysseus ／ ローマ名：ユリシーズ',
    category: 'greek',
    role: '知略の王・『オデュッセイア』主人公',
    symbol: 'トロイの木馬・大弓・帆船',
    desc: '「トロイの木馬」を考案して戦争を終結させたイタカ王。あらゆる怪物と試練を機転でくぐり抜け、10年かけて家族のもとへ帰還した。',
    stories: ['gr-trojan-odyssey']
  },

  /* 北欧神話 */
  {
    name: 'オーディン',
    alias: 'Odin ／ Woden（水曜日の語源）',
    category: 'norse',
    role: 'アース神族の主神・知恵と戦と魔術の神',
    symbol: '槍グングニル・2羽の烏・八本脚の馬スレイプニル',
    desc: '滅びの運命に備えるため片目を差し出し、ルーン文字を会得した隻眼の探求神。ラグナロクでは巨狼フェンリルに挑む。',
    stories: ['no-yggdrasil', 'no-odin-thor', 'no-baldr', 'no-ragnarok']
  },
  {
    name: 'トール',
    alias: 'Thor（木曜日の語源）',
    category: 'norse',
    role: '雷と嵐と農耕の守護神',
    symbol: '雷槌ミョルニル・山羊の戦車',
    desc: '豪快で真っ直ぐな最強の戦士神。神々と人間界を巨人から守り続け、ラグナロクでは宿敵の大蛇ヨルムンガンドと相打ちになる。',
    stories: ['no-odin-thor', 'no-ragnarok']
  },
  {
    name: 'ロキ',
    alias: 'Loki',
    category: 'norse',
    role: '変幻自在のトリックスター',
    symbol: '炎・変身・ヤドリギ',
    desc: '巨人の血を引くオーディンの義兄弟。悪知恵で神々の危機を救うことも多いが、バルドル殺害を境に決定的な敵となり終末を導く。',
    stories: ['no-odin-thor', 'no-baldr', 'no-ragnarok']
  },
  {
    name: 'バルドル',
    alias: 'Baldr',
    category: 'norse',
    role: '光と美と純潔の神',
    symbol: '光輪・ヤドリギ',
    desc: 'すべての神々に愛された麗しき神。ロキの陰謀でヤドリギの矢に倒れ、世界をラグナロクへと向かわせるが、新世界で再び蘇る。',
    stories: ['no-baldr', 'no-ragnarok']
  },
  {
    name: 'フレイヤ',
    alias: 'Freyja（金曜日の語源の一説）',
    category: 'norse',
    role: '愛・美・豊穣・魔術（セイズ）の女神',
    symbol: '首飾りブリーシンガメン・猫の戦車',
    desc: 'ヴァン神族出身の華麗なる女神。愛と戦の両面を持ち、戦死者の半分をオーディンと分け合って自らの館フォールクヴァングへ迎える。',
    stories: ['no-odin-thor']
  },

  /* エジプト神話 */
  {
    name: '太陽神ラー',
    alias: 'Ra（アトゥム／アメン＝ラー）',
    category: 'egypt',
    role: '最高神・天空と太陽の創造主',
    symbol: '太陽円盤・隼の頭・太陽の舟',
    desc: '昼は空を舟で巡り、夜は冥界ドゥアトで大蛇アペプを退けて毎朝再生する、エジプト神話の生命と秩序の根源。',
    stories: ['eg-heliopolis', 'eg-duat-judgment']
  },
  {
    name: 'オシリス',
    alias: 'Osiris',
    category: 'egypt',
    role: '冥界の王・農耕と再生の神',
    symbol: '王笏と殻竿・緑色の肌・ミイラ包帯',
    desc: '弟セトに殺害されながら妻イシスの愛で蘇った復活の神。死後の世界で魂を裁き、正しき者に永遠の命を与える。',
    stories: ['eg-heliopolis', 'eg-osiris-isis', 'eg-duat-judgment']
  },
  {
    name: 'イシス',
    alias: 'Isis',
    category: 'egypt',
    role: '愛と魔術と母性の女神',
    symbol: '玉座の冠・トビの翼・アンク',
    desc: 'バラバラにされた夫オシリスを探し出し蘇らせた献身と知略の女神。その信仰はのちに古代ローマ帝国全土へも広がった。',
    stories: ['eg-heliopolis', 'eg-osiris-isis']
  },
  {
    name: 'ホルス',
    alias: 'Horus',
    category: 'egypt',
    role: '天空と王権の鷹頭神',
    symbol: 'ホルスの目（ウジャト）・上下エジプト王冠',
    desc: 'オシリスとイシスの遺児。叔父セトとの80年闘争を制して王位を奪還し、歴代ファラオの守護神かつ化身とされた。',
    stories: ['eg-osiris-isis']
  },
  {
    name: 'アヌビス',
    alias: 'Anubis',
    category: 'egypt',
    role: 'ミイラ作りと死者の審判の守護神',
    symbol: '黒いジャッカルの頭・天秤',
    desc: 'オシリスを最初のミイラにした葬祭の神。冥界の法廷では死者の心臓とマアトの羽根を天秤にかけて公正に計量する。',
    stories: ['eg-osiris-isis', 'eg-duat-judgment']
  },

  /* メソポタミア・ケルト・日本 */
  {
    name: 'ギルガメシュ',
    alias: 'Gilgamesh',
    category: 'world',
    role: 'ウルクの半神英雄王（メソポタミア）',
    symbol: 'ウルクの城壁・粘土板',
    desc: '人類最古の叙事詩の主人公。親友エンキドゥの死を契機に不死を求めて世界の果てを旅し、人間の限りある生の尊さに辿り着く。',
    stories: ['wd-gilgamesh']
  },
  {
    name: 'イナンナ／イシュタル',
    alias: 'Inanna / Ishtar',
    category: 'world',
    role: '愛と豊穣と戦争の女神（メソポタミア）',
    symbol: '八芒星（金星）・ライオン',
    desc: 'シュメール・バビロニア最大の女神。圧倒的な美と激しい気性を併せ持ち、冥界へ挑んで死と再生を遂げた神話で知られる。',
    stories: ['wd-gilgamesh', 'wd-inanna-marduk']
  },
  {
    name: 'クー・フーリン',
    alias: 'Cú Chulainn',
    category: 'world',
    role: 'アルスターの光の英雄（ケルト神話）',
    symbol: '魔槍ゲイ・ボルグ・猟犬',
    desc: '光の神ルーの血を引くアイルランド随一の戦士。禁忌と誇りを貫き、国を単身で守り抜いて巨石に縛られたまま絶命した。',
    stories: ['wd-celtic-arthur']
  },
  {
    name: 'アーサー王',
    alias: 'King Arthur',
    category: 'world',
    role: 'ブリテンの伝説王・円卓の主',
    symbol: '聖剣エクスカリバー・円卓・アヴァロン',
    desc: '岩の剣を抜いて王となり、円卓の騎士とともに理想の王国キャメロットを築いた英雄。霧の島アヴァロンで再臨を待つと伝えられる。',
    stories: ['wd-celtic-arthur']
  },
  {
    name: 'アマテラス',
    alias: '天照大御神（日本神話）',
    category: 'world',
    role: '高天原を治める太陽の女神',
    symbol: '八咫鏡・太陽',
    desc: 'イザナギの左目から生まれた最高神。天岩戸隠れでは世界から光が失われ、神々の機転と舞いによって再び世界を照らした。',
    stories: ['wd-kojiki-creation', 'wd-amaterasu-orochi']
  },
  {
    name: 'スサノオ',
    alias: '須佐之男命（日本神話）',
    category: 'world',
    role: '嵐と海原の英雄神',
    symbol: '草薙剣（天叢雲剣）・八塩折の酒',
    desc: '高天原では荒ぶる問題児として追放されたが、出雲でヤマタノオロチを退治してクシナダヒメを救い、英雄かつ文化神へ成長した。',
    stories: ['wd-kojiki-creation', 'wd-amaterasu-orochi']
  },
  /* 追加の重要登場神・英雄（すべての記事タグと完全リンク） */
  {
    name: 'クロノス',
    alias: 'Cronus ／ ローマ名：サトゥルヌス（Saturn）',
    category: 'greek',
    role: 'ティタン神族の王・ゼウスの父',
    symbol: '鋼の大鎌・砂時計',
    desc: '父ウラノスを討って世界を支配したが、子に王位を奪われる予言を恐れて我が子を次々丸呑みし、末子ゼウスに敗れた。',
    stories: ['gr-cosmogony']
  },
  {
    name: 'パンドラ',
    alias: 'Pandora',
    category: 'greek',
    role: '神々に創られた最初の女性',
    symbol: '禁断の壺（パンドラの箱）・希望',
    desc: '神々からあらゆる美質と好奇心を授けられた女性。禁じられた壺を開けて世に災厄を放つが、底に「希望」だけを残した。',
    stories: ['gr-olympians']
  },
  {
    name: 'デメテル',
    alias: 'Demeter ／ ローマ名：ケレス（Ceres）',
    category: 'greek',
    role: '農耕と豊穣の母なる女神',
    symbol: '麦の穂・松明・豊穣の角',
    desc: 'オリュンポス十二神の一柱。愛娘ペルセポネがハデスに連れ去られた悲しみから大地の実りを止め、四季の巡りを生んだ。',
    stories: ['gr-underworld-love']
  },
  {
    name: 'オルフェウス',
    alias: 'Orpheus',
    category: 'greek',
    role: '神々をも魅了した天才楽士',
    symbol: '黄金の竪琴（リラ）',
    desc: '亡き妻エウリュディケを取り戻すため冥界へ下り、竪琴の音色でハデスを泣かせたが、地上直前で振り返る禁忌を破ってしまう。',
    stories: ['gr-underworld-love']
  },
  {
    name: 'イカロス',
    alias: 'Icarus',
    category: 'greek',
    role: '蝋の翼で空を飛んだ少年',
    symbol: '鳥の羽と蝋の翼・太陽',
    desc: '名工ダイダロスの息子。クレタ島の塔から脱出する際、父の忠告を忘れ太陽に近づきすぎて蝋が溶け、エーゲ海へ墜落した。',
    stories: ['gr-metamorphoses']
  },
  {
    name: 'ナルキッソス',
    alias: 'Narcissus',
    category: 'greek',
    role: '水面の自分に恋した美少年',
    symbol: '水仙の花・泉の水面',
    desc: '妖精エコーらの愛を冷たく拒んだ報いとして泉に映る自分自身に恋焦がれ、衰弱の末に美しい水仙の花へ姿を変えた。',
    stories: ['gr-metamorphoses']
  },
  {
    name: 'ペルセウス',
    alias: 'Perseus',
    category: 'greek',
    role: 'メドゥーサを討った大英雄',
    symbol: '鏡の盾・翼の靴・ハルペーの鎌',
    desc: 'アテナとヘルメスの加護を受け、鏡越しに見て怪物メドゥーサの首を刎ねた英雄。帰路で海怪からアンドロメダ姫を救った。',
    stories: ['gr-heroes']
  },
  {
    name: 'テセウス',
    alias: 'Theseus',
    category: 'greek',
    role: 'アテネの英雄王・迷宮踏破者',
    symbol: 'アリアドネの糸・剣',
    desc: 'クレタ王女アリアドネの糸を頼りに大迷宮ラビリンスへ挑み、怪物ミノタウロスを倒して生還したアテネ建国の英雄。',
    stories: ['gr-heroes']
  },
  {
    name: 'ヘレネ',
    alias: 'Helen of Troy',
    category: 'greek',
    role: '世界一の美女・スパルタ王妃',
    symbol: '黄金のリンゴ・トロイア城壁',
    desc: 'ゼウスとレダの娘。パリスの審判によってトロイアへ連れ去られたことがきっかけとなり、10年に及ぶトロイア戦争が勃発した。',
    stories: ['gr-trojan-odyssey']
  },
  {
    name: 'ユミル',
    alias: 'Ymir（アウルゲルミル）',
    category: 'norse',
    role: '原初の霜の巨人',
    symbol: '氷と炎・大地と空の素材',
    desc: '氷の国と炎の国の狭間から最初に生まれた巨人。オーディン三兄弟に倒され、その巨大な肉体から大地・海・山・天空が造られた。',
    stories: ['no-yggdrasil']
  },
  {
    name: 'トト',
    alias: 'Thoth',
    category: 'egypt',
    role: '知恵・文字・暦・魔術のトキ頭神',
    symbol: 'トキの頭・パピルスと筆・月',
    desc: 'ヒエログリフと365日の暦を生んだ博識の神。冥界の心臓計量では厳粛な書記官を務め、ホルスの傷ついた目も癒やした。',
    stories: ['eg-heliopolis', 'eg-duat-judgment']
  },
  {
    name: 'セト',
    alias: 'Set / Seth',
    category: 'egypt',
    role: '砂漠・嵐・混沌と戦いの神',
    symbol: 'セト獣の頭・ウアス杖',
    desc: '兄オシリスを殺害しホルスと王位を争った宿敵として知られる一方、夜の冥界では太陽神ラーの舟を大蛇アペプから守る武神でもある。',
    stories: ['eg-osiris-isis']
  },
  {
    name: 'エンキドゥ',
    alias: 'Enkidu',
    category: 'world',
    role: 'ギルガメシュ無二の親友（メソポタミア）',
    symbol: '荒野の獣・粘土',
    desc: '暴君ギルガメシュを諌めるため神々が粘土から創った野人。互角の戦いの末に熱い友情を結び、彼の死が英雄王の運命を変えた。',
    stories: ['wd-gilgamesh']
  },
  {
    name: 'マルドゥク',
    alias: 'Marduk',
    category: 'world',
    role: 'バビロンの最高神・竜殺しの英雄神',
    symbol: '四方の風・聖竜ムシュフシュ',
    desc: '『エヌマ・エリシュ』で混沌の母竜ティアマトを討伐し、その身体を割いて天地を創造した古代バビロニアの守護神。',
    stories: ['wd-inanna-marduk']
  },
  {
    name: 'マーリン',
    alias: 'Merlin',
    category: 'world',
    role: 'アーサー王を導いた伝説の大魔術師',
    symbol: '魔術の杖・予言の書',
    desc: 'ブリテン伝承の予言者・助言者。若きアーサーの即位からキャメロット建国までを支え、後世の魔法使い像の原型となった。',
    stories: ['wd-celtic-arthur']
  },
  {
    name: 'イザナギ・イザナミ',
    alias: '伊邪那岐命・伊邪那美命（日本神話）',
    category: 'world',
    role: '日本列島と神々を生んだ創世夫婦神',
    symbol: '天沼矛・千引の岩',
    desc: '混沌の海をかき混ぜて国産みを行った夫婦神。黄泉の国での悲劇的な離別を経て、イザナギの禊からアマテラスら三貴子が生まれた。',
    stories: ['wd-kojiki-creation']
  }
];

/* 神話クロス比較マトリクス */
window.MYTH_MOTIFS = [
  {
    id: 'creation',
    label: '天地創造のパターン',
    title: '世界はどう始まったか？ — 6つの創世ビジョン比較',
    intro: '世界各地の神話は大きく「言葉による創造」「混沌の怪物からの解体」「神々の夫婦による出産」の3類型に分かれます。並べてみると各文明の自然観がくっきり浮かび上がります。',
    entries: [
      {
        realm: '旧約聖書',
        title: '言葉による無からの創造',
        text: '唯一神が「光あれ」と発語するだけで6日間に秩序ある世界を創出。神と被造物が明確に区別される最も抽象度の高い創世観。',
        storyId: 'ot-creation'
      },
      {
        realm: 'ギリシャ神話',
        title: 'カオスからの世代交代と権力闘争',
        text: '虚空カオスから大地ガイアが生じ、ウラノス→クロノス→ゼウスと親子三代の覇権争いを経て宇宙の秩序が完成する。',
        storyId: 'gr-cosmogony'
      },
      {
        realm: '北欧神話',
        title: '氷と炎の交わり＆巨人の解体',
        text: '極寒と灼熱の狭間から生まれた霜の巨人ユミルを神々が倒し、その肉・血・骨・頭蓋骨から大地・海・山・空を造り上げた。',
        storyId: 'no-yggdrasil'
      },
      {
        realm: 'エジプト神話',
        title: '原初の海から隆起する最初の丘',
        text: 'ナイル川の氾濫と引水のように、暗黒の海ヌンから陸地が浮かび、太陽神ラーが自己誕生して大気シュウが天と地を引き離す。',
        storyId: 'eg-heliopolis'
      },
      {
        realm: 'メソポタミア神話',
        title: '混沌の母竜ティアマトの討伐',
        text: '英雄神マルドゥクが原初の塩水竜ティアマトを倒し、その巨体を二つに割いて天と地を創る（北欧神話の巨人解体と同型）。',
        storyId: 'wd-inanna-marduk'
      },
      {
        realm: '日本神話（古事記）',
        title: '海のかき混ぜと夫婦神の「国産み」',
        text: 'イザナギ・イザナミが天沼矛で混沌の海をかき混ぜて最初の島を固め、婚姻によって日本列島と自然の神々を次々と「生み出す」。',
        storyId: 'wd-kojiki-creation'
      }
    ]
  },
  {
    id: 'flood',
    label: '大洪水と方舟',
    title: '世界を飲み込む「大洪水」 — 驚くべき共通点',
    intro: '古代オリエントから地中海にかけて、神が人類の堕落や騒がしさに怒って大洪水を起こし、選ばれた一組だけが舟で生き延びる神話が驚くほど似た細部で共有されています。',
    entries: [
      {
        realm: '旧約聖書',
        title: 'ノアの方舟と虹の契約',
        text: '倫理的堕落への審判として40日の豪雨が降る。ノアは鳩を放ってオリーブの葉で乾いた陸を確認し、神と「虹の契約」を結ぶ。',
        storyId: 'ot-noah-babel'
      },
      {
        realm: 'メソポタミア神話',
        title: 'ウトナピシュティムの方舟（最古の原型）',
        text: '『ギルガメシュ叙事詩』に登場。知恵の神エアの警告で箱舟を造り、洪水後に鳩・ツバメ・烏を順に放って陸を探す描写までノアと一致する。',
        storyId: 'wd-gilgamesh'
      },
      {
        realm: 'ギリシャ神話',
        title: 'デウカリオンとピュラの大洪水',
        text: '青銅の時代の人類の驕りに怒ったゼウスが大洪水を起こす。プロメテウスの息子デウカリオン夫婦が箱舟で生き残り、肩越しに石を投げて人類を再生させた。',
        storyId: 'gr-olympians'
      },
      {
        realm: '北欧神話',
        title: 'ユミルの血の洪水',
        text: '雨ではなく、原初の巨人ユミルが倒された時に噴き出した膨大な血の奔流が、箱舟に乗ったベルゲルミル夫婦を除くすべての霜の巨人を溺れさせた。',
        storyId: 'no-yggdrasil'
      }
    ]
  },
  {
    id: 'underworld',
    label: '冥界下りと禁忌',
    title: '死者の国へ行く物語 —「食べるな」「見るな」の普遍ルール',
    intro: '愛する者を追って冥界へ下る神話には、地域を超えて「冥界の食べ物を口にすると戻れない」「振り返ってはならない」という不思議なほど共通の禁忌が現れます。',
    entries: [
      {
        realm: 'ギリシャ神話',
        title: 'ペルセポネのザクロ ＆ オルフェウスの振り返り',
        text: 'ザクロの種を食べたペルセポネは年の三分の一を冥界で過ごすことになり、オルフェウスは地上直前で後ろを振り返ったため妻を永遠に失う。',
        storyId: 'gr-underworld-love'
      },
      {
        realm: '日本神話（古事記）',
        title: 'イザナギの黄泉の国訪問',
        text: '妻イザナミはすでに「黄泉の竈の食べ物」を口にしており、「見るな」という約束を破って火を灯したイザナギは恐ろしい姿を目にして逃げ帰る。',
        storyId: 'wd-kojiki-creation'
      },
      {
        realm: 'メソポタミア神話',
        title: 'イナンナの冥界下りと7つの門',
        text: '世界最古の冥界下り。7つの門で衣と宝を剥がされて死んだ女神は蘇生するものの、「身代わりなしでは出られない」掟で夫ドゥムジが半年を冥界で過ごす。',
        storyId: 'wd-inanna-marduk'
      },
      {
        realm: 'エジプト神話',
        title: 'ドゥアトの12時間と心臓計量',
        text: '死者の国は恐ろしいだけでなく再生の場。『死者の書』の呪文で難関を越え、心臓がマアトの羽根と釣り合えば永遠の楽園アアルへ招かれる。',
        storyId: 'eg-duat-judgment'
      }
    ]
  },
  {
    id: 'forbidden-wisdom',
    label: '禁断の知恵と代償',
    title: '知恵・火・秘密を手に入れるための「代償」',
    intro: '人類や神が「知恵」や「文明の火」を手に入れる瞬間、神話は必ず重い代償や楽園の喪失をセットで語ります。知ることの栄光と苦悩のドラマです。',
    entries: [
      {
        realm: '旧約聖書',
        title: '善悪の知識の木の実',
        text: '禁断の果実を食べたアダムとイブは「善悪を知る目」が開く代償として、無垢な永遠の楽園を失い、労働と死を背負う人間となった。',
        storyId: 'ot-creation'
      },
      {
        realm: 'ギリシャ神話',
        title: 'プロメテウスの火とパンドラの箱',
        text: '天から火を盗んで人類に文明を与えたプロメテウスは永遠の拷問を受け、人類には災厄が詰まったパンドラの壺が送り込まれた。',
        storyId: 'gr-olympians'
      },
      {
        realm: '北欧神話',
        title: 'オーディンの片目と9日間の吊るし刑',
        text: '主神オーディン自身でさえ、究極の知恵とルーン文字を得るためには自らの右目を泉に差し出し、世界樹に槍で貫かれ9日間耐えねばならなかった。',
        storyId: 'no-odin-thor'
      },
      {
        realm: '新約聖書',
        title: 'ダマスコの失明と「目から鱗」',
        text: '既存の律法の知識に誇りを持っていたパウロは、天の光に打たれて3日間盲目となる挫折を経て初めて、本当の真理へと目を開かれた。',
        storyId: 'nt-acts-paul'
      }
    ]
  },
  {
    id: 'apocalypse',
    label: '終末と世界の再生',
    title: '世界の終わり、そしてその先にある「再生」',
    intro: '終末を描く神話は、単なる絶望や破滅の物語ではありません。古い秩序が一度焼き尽くされた後に訪れる「新しい世界」への希望が共通して描かれています。',
    entries: [
      {
        realm: '新約聖書',
        title: 'ヨハネの黙示録 — 新天新地',
        text: '四騎士・獣・ハルマゲドンの戦いの末に悪が滅び、死も涙もない「新しいエルサレム」が降臨して、創世記の「命の木」が再び実る。',
        storyId: 'nt-revelation'
      },
      {
        realm: '北欧神話',
        title: 'ラグナロク — 炎の後の緑の大地',
        text: '神々と怪物がことごとく相打ちとなり世界は炎と海に沈むが、その後みずみずしい緑の大地が海から浮上し、蘇ったバルドルと新たな人類が時代を継ぐ。',
        storyId: 'no-ragnarok'
      },
      {
        realm: 'エジプト神話',
        title: '毎晩繰り返される小さな終末と朝の再生',
        text: '歴史の終わりに一度だけ起こるのではなく、毎晩太陽神ラーが混沌の大蛇アペプを撃退し続けることで、宇宙の崩壊を防ぎ毎朝再生し続ける。',
        storyId: 'eg-duat-judgment'
      },
      {
        realm: 'ケルト・アーサー王',
        title: 'キャメロットの崩壊とアヴァロンからの再臨',
        text: '理想王国は内紛で崩れ去るが、アーサー王は死なず霧の島アヴァロンへ運ばれ、国が最大の危機に陥った時に必ず帰還すると語り継がれた。',
        storyId: 'wd-celtic-arthur'
      }
    ]
  }
];

/* 初心者向け：まず読むべきおすすめ5篇 */
window.MYTH_STARTER_GUIDE = [
  {
    storyId: 'ot-creation',
    reason: '西洋の倫理観・絵画・文学の出発点。「禁断の果実」から「1週間＝7日」まで教養の基礎が一気に掴めます。'
  },
  {
    storyId: 'gr-olympians',
    reason: 'ギリシャ神話の魅力が凝縮。人間臭い十二神と「パンドラの箱」「プロメテウスの火」の全体像が3分で分かります。'
  },
  {
    storyId: 'nt-passion',
    reason: '世界最大の宗教・キリスト教の核心。最後の晩餐から復活までの流れを知ると、西洋美術や歴史の解像度が劇的に上がります。'
  },
  {
    storyId: 'no-ragnarok',
    reason: '現代のゲーム・映画・ファンタジー用語（ラグナロク、フェンリル、ヴァルハラ等）の元ネタがすべて繋がります。'
  },
  {
    storyId: 'wd-gilgamesh',
    reason: '聖書より1000年以上古い人類最古の物語。ノアの方舟の原型と「死を恐れる英雄」の感動的な結末に驚かされます。'
  }
];

/* ざっくり全体タイムライン */
window.MYTH_TIMELINES = {
  bible: [
    {
      era: '旧約① 創世の時代',
      heading: '天地創造 → アダムとイブ → ノアの方舟 → バベルの塔',
      desc: '宇宙と人類の誕生、そして大洪水と言語分裂までを描く『創世記』前半。'
    },
    {
      era: '旧約② 族長と出エジプト',
      heading: 'アブラハム → ヤコブ → ヨセフ → モーセの十戒',
      desc: 'イスラエル民族の始まり、エジプトでの奴隷生活からの脱出と神との契約。'
    },
    {
      era: '旧約③ 王国と預言の時代',
      heading: 'ダビデ → ソロモン → 王国分裂・バビロン捕囚',
      desc: '統一王国の栄華の後、南北分裂と滅亡を経験し「救世主（メシア）」の到来を待つ時代へ。'
    },
    {
      era: '新約① 福音書の時代',
      heading: 'イエス降誕 → 山上の垂訓 → 最後の晩餐・十字架・復活',
      desc: '約400年の空白を経てイエスが登場。隣人愛を説き、死と復活を通じて新しい契約（新約）が開かれる。'
    },
    {
      era: '新約② 教会拡大と終末',
      heading: 'ペンテコステ → パウロの地中海伝道 → ヨハネの黙示録',
      desc: '教えはローマ帝国全土へ広がり、巻末の『黙示録』が新天新地の希望で聖書を閉じる。'
    }
  ],
  greek: [
    {
      era: '第1期：創世の時代',
      heading: 'カオス → ガイア → ウラノス → クロノス → ゼウス',
      desc: '神々同士の激しい世代交代戦「ティタノマキア」を制し、オリュンポス十二神の体制が確立。'
    },
    {
      era: '第2期：神々と人間の交わり',
      heading: 'プロメテウスの火・パンドラの箱・神々の恋と変身',
      desc: '神々が人間界へ頻繁に降り、四季の起源や花・星座・自然物の由来となる物語が生まれた時代。'
    },
    {
      era: '第3期：大英雄の時代',
      heading: 'ペルセウス・テセウス・ヘラクレス・アルゴナウタイ',
      desc: '神と人間の血を引く半神の英雄たちが各地の怪物（メドゥーサ、ミノタウロス等）を退治して名を馳せる。'
    },
    {
      era: '第4期：トロイア戦争と神話の終焉',
      heading: 'パリスの審判 → トロイア陥落 → オデュッセイア',
      desc: '神々も敵味方に分かれて介入した最後の大戦争。この戦いを境に英雄の時代は幕を閉じ、人間の歴史が始まる。'
    }
  ]
};

/* 現代に残る神話・聖書由来の言葉 */
window.MYTH_IDIOMS = [
  { word: 'パンドラの箱', origin: 'ギリシャ神話', meaning: '開けると災いが噴き出す禁忌の物事。底には「希望」だけが残った。', storyId: 'gr-olympians' },
  { word: 'アキレス腱', origin: 'ギリシャ神話', meaning: '強者が抱えるたった一つの致命的な弱点。英雄アキレウスの踵から。', storyId: 'gr-trojan-odyssey' },
  { word: 'トロイの木馬', origin: 'ギリシャ神話', meaning: '有益な贈り物に見せかけて内部から陥落させる計略・マルウェアの名称。', storyId: 'gr-trojan-odyssey' },
  { word: '目から鱗が落ちる', origin: '新約聖書（使徒言行録）', meaning: 'あるきっかけで急に迷いが晴れ、物事の真相が見えること。パウロの回心より。', storyId: 'nt-acts-paul' },
  { word: '豚に真珠', origin: '新約聖書（マタイ福音書）', meaning: '価値の分からない者に尊いものを与えても無駄であること。「山上の垂訓」より。', storyId: 'nt-nativity-ministry' },
  { word: 'ダビデとゴリアテ', origin: '旧約聖書（サムエル記）', meaning: '圧倒的な格上の強者に対して、弱者が知恵と勇気で挑み勝つ構図。', storyId: 'ot-kings' },
  { word: 'アリアドネの糸', origin: 'ギリシャ神話', meaning: '入り組んだ難題や迷宮から抜け出すための決定的な手がかり。', storyId: 'gr-heroes' },
  { word: '水曜日・木曜日（Wed / Thu）', origin: '北欧神話', meaning: '英語のWednesdayはオーディン（Woden）、Thursdayは雷神トール（Thor）の日。', storyId: 'no-odin-thor' },
  { word: 'ハルマゲドン / ラグナロク', origin: '新約聖書 / 北欧神話', meaning: '世界の命運を懸けた最終決戦や終末を指す象徴的な言葉。', storyId: 'nt-revelation' }
];

/* 教養チェックミニクイズ（8問） */
window.MYTH_QUIZ = [
  {
    question: '「目から鱗が落ちる」という慣用句の元になった、新約聖書の登場人物は誰？',
    options: ['使徒パウロ', 'モーセ', 'ノア', 'イスカリオテのユダ'],
    answer: 0,
    explanation: 'キリスト教を迫害していたサウロ（後のパウロ）が、ダマスコへの途上で天の光に打たれて失明し、回復した際に「目から鱗のようなものが落ちた」場面が語源です。'
  },
  {
    question: 'ギリシャ神話で、冥界の王ハデスの妃となり「四季の起源」となった女神は誰？',
    options: ['アテナ', 'ペルセポネ', 'アプロディテ', 'ヘラ'],
    answer: 1,
    explanation: '豊穣の女神デメテルの娘ペルセポネは、冥界のザクロの種を口にしたため年の三分の一を冥界（冬）、残りを地上（春夏秋）で過ごすことになりました。'
  },
  {
    question: '英語の「Thursday（木曜日）」の語源になっている北欧神話の神は誰？',
    options: ['オーディン', 'ロキ', 'トール', 'バルドル'],
    answer: 2,
    explanation: 'Thursdayは雷神トール（Thor）の日に由来します。ちなみにWednesdayはオーディン（Woden）、Fridayはフリッグ／フレイヤに由来します。'
  },
  {
    question: '旧約聖書「ノアの方舟」より1000年以上前に書かれ、酷似した大洪水譚を含む人類最古の叙事詩は？',
    options: ['イリアス', '古エッダ', 'ギルガメシュ叙事詩', '死者の書'],
    answer: 2,
    explanation: 'メソポタミアの『ギルガメシュ叙事詩』に登場する賢者ウトナピシュティムの大洪水物語には、箱舟を造り鳥を放って陸地を探す展開まで驚くほど似た描写があります。'
  },
  {
    question: 'エジプト神話の冥界の審判で、アヌビスが天秤にかけて「死者の心臓」と重さを比べるものは何？',
    options: ['黄金のリンゴ', 'マアトの羽根', '太陽の円盤', 'パピルスの巻物'],
    answer: 1,
    explanation: '真実と秩序の女神マアトのダチョウの羽根と死者の心臓を量り、釣り合えば永遠の楽園アアルへ、重ければ怪物アメミットに喰われてしまいます。'
  },
  {
    question: 'ギリシャ神話の英雄テセウスが、クレタ島の迷宮から生還するために王女アリアドネからもらったものは？',
    options: ['鏡の盾', '翼のある靴', '糸玉', '蝋で固めた翼'],
    answer: 2,
    explanation: '入口に結んでほどきながら進み、怪物ミノタウロスを倒した後に辿って帰った「アリアドネの糸」は、難題を解く手がかりの比喩として今も使われます。'
  },
  {
    question: '北欧神話で、あらゆる物から「傷つけない誓い」を得て不死身だった光の神バルドルを倒した唯一の植物は？',
    options: ['オリーブ', '月桂樹', 'ザクロ', 'ヤドリギ'],
    answer: 3,
    explanation: '母フリッグが小さすぎて見逃した「ヤドリギ」の秘密をロキが聞き出し、盲目の神ヘズに投げさせてバルドルを殺害しました。これがラグナロクの引き金になります。'
  },
  {
    question: 'ギリシャの「オルフェウス」と日本神話『古事記』の「イザナギ」の冥界訪問に共通する展開は？',
    options: ['大蛇を酒で酔わせて倒した', '禁忌を破って妻を見て（振り返って）永遠に失った', '天から火を盗んで鎖に縛られた', '箱舟で40日間の洪水を生き延びた'],
    answer: 1,
    explanation: 'オルフェウスは「地上に出るまで振り返るな」、イザナギは「中を見るな」という禁忌をそれぞれ破ってしまい、愛する妻を冥界から連れ戻すことに失敗します。'
  }
];
