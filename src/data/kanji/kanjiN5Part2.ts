import { KanjiItem } from '../../types';

export const KANJI_N5_PART2: KanjiItem[] = [
  {
    id: 'k-n5-51', kanji: '今', level: 'N5', meaningId: 'Sekarang, Saat ini',
    onyomi: ['コン', 'キン'], kunyomi: ['いま'], primaryReading: 'いま',
    cleanOnyomi: 'コン、キン', cleanKunyomi: 'いま',
    strokeCount: 4, radical: '人', radicalName: 'Hito (Orang)',
    strokeOrderGuide: ['1. Sapuan miring kiri dari puncak', '2. Sapuan kanan membentuk atap', '3. Titik horizontal pendek di tengah', '4. Garis siku turun di bawah'],
    examples: [
      { word: '今', reading: 'いま (Ima)', meaningId: 'Sekarang' },
      { word: '今日', reading: 'きょう (Kyou)', meaningId: 'Hari ini' },
      { word: '今週', reading: 'こんしゅう (Konshuu)', meaningId: 'Minggu ini' }
    ],
    sentences: [{ japanese: '今、日本語を勉強しています。', furigana: 'いま、にほんご を べんきょう して います。', romaji: 'Ima, nihongo o benkyou shite imasu.', indonesian: 'Sekarang saya sedang belajar bahasa Jepang.' }],
    relatedKanji: ['日', '週', '年']
  },
  {
    id: 'k-n5-52', kanji: '時', level: 'N5', meaningId: 'Waktu, Jam, Saat',
    onyomi: ['ジ'], kunyomi: ['とき'], primaryReading: 'とき',
    cleanOnyomi: 'ジ', cleanKunyomi: 'とき',
    strokeCount: 10, radical: '日', radicalName: 'Hi (Matahari)',
    strokeOrderGuide: ['1-4. Komponen matahari (日) di kiri', '5-10. Kuil (寺) di kanan'],
    examples: [
      { word: '時間', reading: 'じかん (Jikan)', meaningId: 'Waktu / Durasi' },
      { word: '一時', reading: 'いちじ (Ichiji)', meaningId: 'Pukul satu' },
      { word: '時々', reading: 'ときどき (Tokidoki)', meaningId: 'Kadang-kadang' }
    ],
    sentences: [{ japanese: '毎朝七時に起きます。', furigana: 'まいあさ しちじ に おきます。', romaji: 'Maiasa shichiji ni okimasu.', indonesian: 'Setiap pagi saya bangun pukul tujuh.' }],
    relatedKanji: ['日', '分', '間']
  },
  {
    id: 'k-n5-53', kanji: '分', level: 'N5', meaningId: 'Menit, Membagi, Mengerti',
    onyomi: ['ブン', 'フン', 'ブ'], kunyomi: ['わ・ける', 'わ・かる'], primaryReading: 'ふん',
    cleanOnyomi: 'ブン、フン、ブ', cleanKunyomi: 'わける、わかる',
    strokeCount: 4, radical: '刀', radicalName: 'Katana (Pedang)',
    strokeOrderGuide: ['1. Sapuan kiri atas', '2. Sapuan kanan atas (八)', '3. Garis siku berkait (刀)', '4. Sapuan miring kiri dalam'],
    examples: [
      { word: '五分', reading: 'ごふん (Gofun)', meaningId: 'Lima menit' },
      { word: '分かる', reading: 'わかる (Wakaru)', meaningId: 'Mengerti / Paham' },
      { word: '自分', reading: 'じぶん (Jibun)', meaningId: 'Diri sendiri' }
    ],
    sentences: [{ japanese: '駅まで歩いて十分かかります。', furigana: 'えき まで あるいて じゅっぷん かかります。', romaji: 'Eki made aruite juppun kakarimasu.', indonesian: 'Berjalan kaki ke stasiun memakan waktu sepuluh menit.' }],
    relatedKanji: ['時', '半', '刀']
  },
  {
    id: 'k-n5-54', kanji: '半', level: 'N5', meaningId: 'Setengah, Separuh',
    onyomi: ['ハン'], kunyomi: ['なか・ば'], primaryReading: 'はん',
    cleanOnyomi: 'ハン', cleanKunyomi: 'なかば',
    strokeCount: 5, radical: '十', radicalName: 'Juu (Sepuluh)',
    strokeOrderGuide: ['1. Titik kiri atas', '2. Sapuan kanan atas', '3. Garis horizontal atas', '4. Garis horizontal panjang bawah', '5. Garis vertikal tengah menembus'],
    examples: [
      { word: '半分', reading: 'はんぶん (Hanbun)', meaningId: 'Setengah bagian' },
      { word: '三時半', reading: 'さんじはん (Sanjihan)', meaningId: 'Pukul setengah empat (03.30)' },
      { word: '半年', reading: 'はんとし (Hantoshi)', meaningId: 'Setengah tahun' }
    ],
    sentences: [{ japanese: '会議は一時半から始まります。', furigana: 'かいぎ は いちじはん から はじまります。', romaji: 'Kaigi wa ichijihan kara hajimarimasu.', indonesian: 'Rapat dimulai dari pukul setengah dua.' }],
    relatedKanji: ['分', '時', '年']
  },
  {
    id: 'k-n5-55', kanji: '午', level: 'N5', meaningId: 'Tengah hari, Siang',
    onyomi: ['ゴ'], kunyomi: ['うま'], primaryReading: 'ご',
    cleanOnyomi: 'ゴ', cleanKunyomi: 'うま',
    strokeCount: 4, radical: '十', radicalName: 'Juu (Sepuluh)',
    strokeOrderGuide: ['1. Sapuan miring kiri atas', '2. Horizontal atas', '3. Horizontal panjang tengah', '4. Vertikal tegak lurus di tengah'],
    examples: [
      { word: '午前', reading: 'ごぜん (Gozen)', meaningId: 'Pagi / AM (Sebelum tengah hari)' },
      { word: '午後', reading: 'ごご (Gogo)', meaningId: 'Siang-Sore / PM' },
      { word: '正午', reading: 'しょうご (Shougo)', meaningId: 'Tepat tengah hari (12.00)' }
    ],
    sentences: [{ japanese: '午後は図書館で宿題をします。', furigana: 'ごご は としょかん で しゅくだい を します。', romaji: 'Gogo wa toshokan de shukudai o shimasu.', indonesian: 'Siang nanti saya mengerjakan PR di perpustakaan.' }],
    relatedKanji: ['前', '後', '正']
  },
  {
    id: 'k-n5-56', kanji: '前', level: 'N5', meaningId: 'Depan, Sebelum',
    onyomi: ['ゼン'], kunyomi: ['まえ'], primaryReading: 'まえ',
    cleanOnyomi: 'ゼン', cleanKunyomi: 'まえ',
    strokeCount: 9, radical: '刀', radicalName: 'Rittou (Pisau)',
    strokeOrderGuide: ['1-2. Dua titik atas', '3. Horizontal panjang', '4-7. Komponen bulan (月) di kiri bawah', '8-9. Radikal pisau (刂) di kanan'],
    examples: [
      { word: '前', reading: 'まえ (Mae)', meaningId: 'Depan / Sebelum' },
      { word: '名前', reading: 'なまえ (Namae)', meaningId: 'Nama' },
      { word: '午前', reading: 'ごぜん (Gozen)', meaningId: 'Pagi (AM)' }
    ],
    sentences: [{ japanese: '駅の前で友達を待っています。', furigana: 'えき の まえ で ともだち を まって います。', romaji: 'Eki no mae de tomodachi o matte imasu.', indonesian: 'Saya sedang menunggu teman di depan stasiun.' }],
    relatedKanji: ['後', '名', '午']
  },
  {
    id: 'k-n5-57', kanji: '後', level: 'N5', meaningId: 'Belakang, Sesudah, Nanti',
    onyomi: ['ゴ', 'コウ'], kunyomi: ['のち', 'うし・ろ', 'あと'], primaryReading: 'あと',
    cleanOnyomi: 'ゴ、コウ', cleanKunyomi: 'のち、うしろ、あと',
    strokeCount: 9, radical: '彳', radicalName: 'Gyou-ninben (Langkah)',
    strokeOrderGuide: ['1-3. Radikal langkah kaki (彳) di kiri', '4-6. Gulungan benang kecil (幺)', '7-9. Langkah lambat (夂) di kanan bawah'],
    examples: [
      { word: '後ろ', reading: 'うしろ (Ushiro)', meaningId: 'Belakang' },
      { word: '後で', reading: 'あとで (Atode)', meaningId: 'Nanti / Setelah ini' },
      { word: '午後', reading: 'ごご (Gogo)', meaningId: 'Siang-malam (PM)' }
    ],
    sentences: [{ japanese: '仕事の後でスーパーへ行きます。', furigana: 'しごと の あと で スーパー へ いきます。', romaji: 'Shigoto no ato de suupaa e ikimasu.', indonesian: 'Setelah bekerja saya pergi ke supermarket.' }],
    relatedKanji: ['前', '午', '行']
  },
  {
    id: 'k-n5-58', kanji: '毎', level: 'N5', meaningId: 'Setiap',
    onyomi: ['マイ'], kunyomi: ['ごと'], primaryReading: 'まい',
    cleanOnyomi: 'マイ', cleanKunyomi: 'ごと',
    strokeCount: 6, radical: '毋', radicalName: 'Nakare (Ibu/Jangan)',
    strokeOrderGuide: ['1. Sapuan miring kiri atas', '2. Horizontal atas', '3-4. Kotak badan (母)', '5-6. Titik dalam dan garis horizontal tembus'],
    examples: [
      { word: '毎日', reading: 'まいにち (Mainichi)', meaningId: 'Setiap hari' },
      { word: '毎週', reading: 'まいしゅう (Maishuu)', meaningId: 'Setiap minggu' },
      { word: '毎年', reading: 'まいとし (Maitoshi)', meaningId: 'Setiap tahun' }
    ],
    sentences: [{ japanese: '毎日三十分漢字を練習します。', furigana: 'まいにち さんじゅっぷん かんじ を れんしゅう します。', romaji: 'Mainichi sanjuppun kanji o renshuu shimasu.', indonesian: 'Setiap hari saya berlatih kanji tiga puluh menit.' }],
    relatedKanji: ['日', '週', '母']
  },
  {
    id: 'k-n5-59', kanji: '週', level: 'N5', meaningId: 'Minggu, Pekan',
    onyomi: ['シュウ'], kunyomi: [], primaryReading: 'しゅう',
    cleanOnyomi: 'シュウ', cleanKunyomi: '',
    strokeCount: 11, radical: '⻌', radicalName: 'Shinnyou (Jalan)',
    strokeOrderGuide: ['1-8. Komponen keliling (周) di kanan atas', '9-11. Radikal jalan (⻌) di kiri bawah'],
    examples: [
      { word: '今週', reading: 'こんしゅう (Konshuu)', meaningId: 'Minggu ini' },
      { word: '来週', reading: 'らいしゅう (Raishuu)', meaningId: 'Minggu depan' },
      { word: '週末', reading: 'しゅうまつ (Shuumatsu)', meaningId: 'Akhir pekan' }
    ],
    sentences: [{ japanese: '先週の日曜日に京都へ行きました。', furigana: 'せんしゅう の にちようび に きょうと へ いきました。', romaji: 'Senshuu no nichiyoubi ni Kyouto e ikimashita.', indonesian: 'Hari Minggu minggu lalu saya pergi ke Kyoto.' }],
    relatedKanji: ['今', '毎', '曜']
  },
  {
    id: 'k-n5-60', kanji: '朝', level: 'N5', meaningId: 'Pagi hari',
    onyomi: ['チョウ'], kunyomi: ['あさ'], primaryReading: 'あさ',
    cleanOnyomi: 'チョウ', cleanKunyomi: 'あさ',
    strokeCount: 12, radical: '月', radicalName: 'Tsuki (Bulan)',
    strokeOrderGuide: ['1-8. Komponen matahari terbit di padang rumput (𠦝) di kiri', '9-12. Bulan (月) di kanan'],
    examples: [
      { word: '朝', reading: 'あさ (Asa)', meaningId: 'Pagi' },
      { word: '毎朝', reading: 'まいあさ (Maiasa)', meaningId: 'Setiap pagi' },
      { word: '朝ご飯', reading: 'あさごはん (Asagohan)', meaningId: 'Sarapan pagi' }
    ],
    sentences: [{ japanese: '今朝は六時に起きて朝ご飯を食べました。', furigana: 'けさ は ろくじ に おきて あさごはん を たべました。', romaji: 'Kesa wa rokuji ni okite asagohan o tabemashita.', indonesian: 'Tadi pagi saya bangun pukul enam lalu makan sarapan.' }],
    relatedKanji: ['昼', '夜', '晩']
  },
  {
    id: 'k-n5-61', kanji: '昼', level: 'N5', meaningId: 'Siang hari',
    onyomi: ['チュウ'], kunyomi: ['ひる'], primaryReading: 'ひる',
    cleanOnyomi: 'チュウ', cleanKunyomi: 'ひる',
    strokeCount: 9, radical: '日', radicalName: 'Hi (Matahari)',
    strokeOrderGuide: ['1-3. Atap bengkok (尺) bagian atas', '4-7. Matahari (日) di tengah', '8-9. Garis alas bawah'],
    examples: [
      { word: '昼', reading: 'ひる (Hiru)', meaningId: 'Siang' },
      { word: '昼休み', reading: 'ひるやすみ (Hiruyasumi)', meaningId: 'Istirahat siang' },
      { word: '昼ご飯', reading: 'ひるごはん (Hirugohan)', meaningId: 'Makan siang' }
    ],
    sentences: [{ japanese: '十二時から昼休みになります。', furigana: 'じゅうにじ から ひるやすみ に なります。', romaji: 'Juuniji kara hiruyasumi ni narimasu.', indonesian: 'Mulai pukul dua belas menjadi waktu istirahat siang.' }],
    relatedKanji: ['朝', '夜', '休']
  },
  {
    id: 'k-n5-62', kanji: '夜', level: 'N5', meaningId: 'Malam hari',
    onyomi: ['ヤ'], kunyomi: ['よ', 'よる'], primaryReading: 'よる',
    cleanOnyomi: 'ヤ', cleanKunyomi: 'よ、よる',
    strokeCount: 8, radical: '夕', radicalName: 'Yuube (Sore/Malam)',
    strokeOrderGuide: ['1-2. Atap tutup (亠)', '3-4. Orang (亻) di kiri', '5-7. Bulan sore (夕) di kanan', '8. Sapuan kanan bawah'],
    examples: [
      { word: '夜', reading: 'よる (Yoru)', meaningId: 'Malam hari' },
      { word: '今夜', reading: 'こんや (Kon-ya)', meaningId: 'Malam ini' },
      { word: '夜中', reading: 'よなか (Yonaka)', meaningId: 'Tengah malam' }
    ],
    sentences: [{ japanese: '夜は涼しくてとても過ごしやすいです。', furigana: 'よる は すずしくて とても すごしやすい です。', romaji: 'Yoru wa suzushikute totemo sugoshiyasui desu.', indonesian: 'Malam hari terasa sejuk dan sangat nyaman.' }],
    relatedKanji: ['朝', '昼', '晩']
  },
  {
    id: 'k-n5-63', kanji: '夕', level: 'N5', meaningId: 'Petang, Senja',
    onyomi: ['セキ'], kunyomi: ['ゆう'], primaryReading: 'ゆう',
    cleanOnyomi: 'セキ', cleanKunyomi: 'ゆう',
    strokeCount: 3, radical: '夕', radicalName: 'Yuube (Petang)',
    strokeOrderGuide: ['1. Sapuan miring ke kiri bawah', '2. Horizontal lalu melengkung miring kiri', '3. Titik pendek di dalam'],
    examples: [
      { word: '夕方', reading: 'ゆうがた (Yuugata)', meaningId: 'Sore hari / Menjelang petang' },
      { word: '夕食', reading: 'ゆうしょく (Yuushoku)', meaningId: 'Makan malam' },
      { word: '七夕', reading: 'たなばた (Tanabata)', meaningId: 'Festival bintang Tanabata' }
    ],
    sentences: [{ japanese: '夕方の五時に会社を出ます。', furigana: 'ゆうがた の ごじ に かいしゃ を でます。', romaji: 'Yuugata no goji ni kaisha o demasu.', indonesian: 'Saya pulang meninggalkan kantor pukul lima sore.' }],
    relatedKanji: ['夜', '多', '名']
  },
  {
    id: 'k-n5-64', kanji: '晩', level: 'N5', meaningId: 'Malam',
    onyomi: ['バン'], kunyomi: [], primaryReading: 'ばん',
    cleanOnyomi: 'バン', cleanKunyomi: '',
    strokeCount: 12, radical: '日', radicalName: 'Hi (Matahari)',
    strokeOrderGuide: ['1-4. Matahari (日) di kiri', '5-12. Komponen kelinci/menghindar (免) di kanan'],
    examples: [
      { word: '今晩', reading: 'こんばん (Konban)', meaningId: 'Malam ini' },
      { word: '毎晩', reading: 'まいばん (Maiban)', meaningId: 'Setiap malam' },
      { word: '晩ご飯', reading: 'ばんごはん (Bangohan)', meaningId: 'Makan malam' }
    ],
    sentences: [{ japanese: '毎晩寝る前に歯を磨きます。', furigana: 'まいばん ねる まえ に は を みがきます。', romaji: 'Maiban neru mae ni ha o migakimasu.', indonesian: 'Setiap malam sebelum tidur saya menggosok gigi.' }],
    relatedKanji: ['夜', '朝', '今']
  },
  {
    id: 'k-n5-65', kanji: '春', level: 'N5', meaningId: 'Musim semi',
    onyomi: ['シュン'], kunyomi: ['はる'], primaryReading: 'はる',
    cleanOnyomi: 'シュン', cleanKunyomi: 'はる',
    strokeCount: 9, radical: '日', radicalName: 'Hi (Matahari)',
    strokeOrderGuide: ['1-3. Tiga garis horizontal atas', '4-5. Orang melebar (人) menembus', '6-9. Matahari (日) di bagian bawah'],
    examples: [
      { word: '春', reading: 'はる (Haru)', meaningId: 'Musim semi' },
      { word: '春休み', reading: 'はるやすみ (Haruyasumi)', meaningId: 'Libur musim semi' },
      { word: '青春', reading: 'せいしゅん (Seishun)', meaningId: 'Masa muda' }
    ],
    sentences: [{ japanese: '日本の春には桜がたくさん咲きます。', furigana: 'にほん の はる に は さくら が たくさん さきます。', romaji: 'Nihon no haru ni wa sakura ga takusan sakimasu.', indonesian: 'Di musim semi Jepang banyak bunga sakura bermekaran.' }],
    relatedKanji: ['夏', '秋', '冬']
  },
  {
    id: 'k-n5-66', kanji: '夏', level: 'N5', meaningId: 'Musim panas',
    onyomi: ['カ'], kunyomi: ['なつ'], primaryReading: 'なつ',
    cleanOnyomi: 'カ', cleanKunyomi: 'なつ',
    strokeCount: 10, radical: '夂', radicalName: 'Natsuashi (Musim panas)',
    strokeOrderGuide: ['1. Horizontal atas', '2. Miring kiri pendek', '3-7. Kepala/diri (目/自)', '8-10. Langkah bawah (夂)'],
    examples: [
      { word: '夏', reading: 'なつ (Natsu)', meaningId: 'Musim panas' },
      { word: '夏休み', reading: 'なつやすみ (Natsuyasumi)', meaningId: 'Libur musim panas' },
      { word: '真夏', reading: 'まなつ (Manatsu)', meaningId: 'Puncak musim panas' }
    ],
    sentences: [{ japanese: '今年の夏はとても暑いです。', furigana: 'ことし の なつ は とても あつい です。', romaji: 'Kotoshi no natsu wa totemo atsui desu.', indonesian: 'Musim panas tahun ini sangat panas.' }],
    relatedKanji: ['春', '秋', '冬']
  },
  {
    id: 'k-n5-67', kanji: '秋', level: 'N5', meaningId: 'Musim gugur',
    onyomi: ['シュウ'], kunyomi: ['あき'], primaryReading: 'あき',
    cleanOnyomi: 'シュウ', cleanKunyomi: 'あき',
    strokeCount: 9, radical: '禾', radicalName: 'Nogihen (Padi)',
    strokeOrderGuide: ['1-5. Radikal padi (禾) di kiri', '6-9. Api (火) di kanan'],
    examples: [
      { word: '秋', reading: 'あき (Aki)', meaningId: 'Musim gugur' },
      { word: '秋風', reading: 'あきかぜ (Akikaze)', meaningId: 'Angin musim gugur' },
      { word: '秋分', reading: 'しゅうぶん (Shuubun)', meaningId: 'Ekuinoks musim gugur' }
    ],
    sentences: [{ japanese: '秋になると山が赤く綺麗になります。', furigana: 'あき に なる と やま が あかく きれい に なります。', romaji: 'Aki ni naru to yama ga akaku kirei ni narimasu.', indonesian: 'Saat masuk musim gugur gunung menjadi merah dan indah.' }],
    relatedKanji: ['春', '夏', '冬']
  },
  {
    id: 'k-n5-68', kanji: '冬', level: 'N5', meaningId: 'Musim dingin',
    onyomi: ['トウ'], kunyomi: ['ふゆ'], primaryReading: 'ふゆ',
    cleanOnyomi: 'トウ', cleanKunyomi: 'ふゆ',
    strokeCount: 5, radical: '冫', radicalName: 'Nisui (Es)',
    strokeOrderGuide: ['1-3. Atap silang (夂) bagian atas', '4-5. Dua titik es vertikal di bawah'],
    examples: [
      { word: '冬', reading: 'ふゆ (Fuyu)', meaningId: 'Musim dingin' },
      { word: '冬休み', reading: 'ふゆやすみ (Fuyuyasumi)', meaningId: 'Libur musim dingin' },
      { word: '真冬', reading: 'まふゆ (Mafuyu)', meaningId: 'Tengah musim dingin' }
    ],
    sentences: [{ japanese: '冬は暖かいコートを着て出かけます。', furigana: 'ふゆ は あたたかい コート を きて でかけます。', romaji: 'Fuyu wa atatakai kooto o kite dekakemasu.', indonesian: 'Di musim dingin saya memakai mantel hangat saat keluar.' }],
    relatedKanji: ['春', '夏', '雪']
  },
  {
    id: 'k-n5-69', kanji: '曜', level: 'N5', meaningId: 'Hari dalam seminggu',
    onyomi: ['ヨウ'], kunyomi: [], primaryReading: 'よう',
    cleanOnyomi: 'ヨウ', cleanKunyomi: '',
    strokeCount: 18, radical: '日', radicalName: 'Hi (Matahari)',
    strokeOrderGuide: ['1-4. Matahari (日) di kiri', '5-10. Sayap ganda (羽) di kanan atas', '11-18. Burung ekor pendek (隹) di kanan bawah'],
    examples: [
      { word: '曜日', reading: 'ようび (Youbi)', meaningId: 'Hari dalam minggu' },
      { word: '月曜日', reading: 'げつようび (Getsuyoubi)', meaningId: 'Hari Senin' },
      { word: '日曜日', reading: 'にちようび (Nichiyoubi)', meaningId: 'Hari Minggu' }
    ],
    sentences: [{ japanese: '今日は何曜日ですか。水曜日です。', furigana: 'きょう は なんようび です か。すいようび です。', romaji: 'Kyou wa nan-youbi desu ka. Suiyoubi desu.', indonesian: 'Hari ini hari apa? Hari Rabu.' }],
    relatedKanji: ['日', '週', '月']
  },
  {
    id: 'k-n5-70', kanji: '元', level: 'N5', meaningId: 'Asal, Sumber, Sehat',
    onyomi: ['ゲン', 'ガン'], kunyomi: ['もと'], primaryReading: 'もと',
    cleanOnyomi: 'ゲン、ガン', cleanKunyomi: 'もと',
    strokeCount: 4, radical: '儿', radicalName: 'Hitoashi (Kaki manusia)',
    strokeOrderGuide: ['1. Horizontal atas pendek', '2. Horizontal kedua panjang', '3. Sapuan miring kiri bawah', '4. Garis lengkung kanan berkait'],
    examples: [
      { word: '元気', reading: 'げんき (Genki)', meaningId: 'Sehat / Bersemangat' },
      { word: '元日', reading: 'がんじつ (Ganjitsu)', meaningId: 'Hari Tahun Baru (1 Jan)' },
      { word: '地元', reading: 'じもと (Jimoto)', meaningId: 'Daerah asal / Lokal' }
    ],
    sentences: [{ japanese: 'お元気ですか。はい、とても元気です。', furigana: 'おげんき です か。はい、とても げんき です。', romaji: 'Ogenki desu ka. Hai, totemo genki desu.', indonesian: 'Apa kabar? Ya, saya sangat sehat.' }],
    relatedKanji: ['気', '本', '日']
  },
  {
    id: 'k-n5-71', kanji: '名', level: 'N5', meaningId: 'Nama, Terkenal',
    onyomi: ['メイ', 'ミョウ'], kunyomi: ['な'], primaryReading: 'な',
    cleanOnyomi: 'メイ、ミョウ', cleanKunyomi: 'な',
    strokeCount: 6, radical: '口', radicalName: 'Kuchi (Mulut)',
    strokeOrderGuide: ['1-3. Komponen petang (夕) di atas', '4-6. Kotak mulut (口) di bawah'],
    examples: [
      { word: '名前', reading: 'なまえ (Namae)', meaningId: 'Nama' },
      { word: '有名', reading: 'ゆうめい (Yuumei)', meaningId: 'Terkenal' },
      { word: '名字', reading: 'みょうじ (Myouji)', meaningId: 'Nama keluarga / Marga' }
    ],
    sentences: [{ japanese: 'ここにあなたのお名前を書いてください。', furigana: 'ここ に あなた の おなまえ を かいて ください。', romaji: 'Koko ni anata no onamae o kaite kudasai.', indonesian: 'Silakan tulis nama Anda di sini.' }],
    relatedKanji: ['前', '夕', '口']
  },
  {
    id: 'k-n5-72', kanji: '円', level: 'N5', meaningId: 'Yen (Mata uang), Lingkaran, Bulat',
    onyomi: ['エン'], kunyomi: ['まる・い'], primaryReading: 'えん',
    cleanOnyomi: 'エン', cleanKunyomi: 'まるい',
    strokeCount: 4, radical: '冂', radicalName: 'Keigamae (Bingkai)',
    strokeOrderGuide: ['1. Vertikal kiri', '2. Horizontal atas lalu turun kanan berkait', '3. Vertikal pendek tengah atas', '4. Garis horizontal melintang'],
    examples: [
      { word: '百円', reading: 'ひゃくえん (Hyakuen)', meaningId: 'Seratus Yen' },
      { word: '千円', reading: 'せんえん (Sen-en)', meaningId: 'Seribu Yen' },
      { word: '円い', reading: 'まるい (Marui)', meaningId: 'Bulat / Bundar' }
    ],
    sentences: [{ japanese: 'このりんごは一つ二百円です。', furigana: 'この りんご は ひとつ にひゃくえん です。', romaji: 'Kono ringo wa hitotsu nihyakuen desu.', indonesian: 'Apel ini satu buah harganya dua ratus yen.' }],
    relatedKanji: ['百', '千', '万']
  },
  {
    id: 'k-n5-73', kanji: '何', level: 'N5', meaningId: 'Apa, Berapa',
    onyomi: ['カ'], kunyomi: ['なに', 'なん'], primaryReading: 'なに',
    cleanOnyomi: 'カ', cleanKunyomi: 'なに、なん',
    strokeCount: 7, radical: '人', radicalName: 'Ninben (Orang)',
    strokeOrderGuide: ['1-2. Radikal orang (亻) di kiri', '3. Horizontal atas', '4-6. Mulut (口) di dalam', '7. Garis vertikal kanan berkait'],
    examples: [
      { word: '何', reading: 'なに (Nani)', meaningId: 'Apa' },
      { word: '何時', reading: 'なんじ (Nanji)', meaningId: 'Jam berapa' },
      { word: '何人', reading: 'なんにん (Nannin)', meaningId: 'Berapa orang' }
    ],
    sentences: [{ japanese: '休みの日は何をしますか。', furigana: 'やすみ の ひ は なに を します か。', romaji: 'Yasumi no hi wa nani o shimasu ka.', indonesian: 'Pada hari libur Anda melakukan apa?' }],
    relatedKanji: ['時', '人', '日']
  },
  {
    id: 'k-n5-74', kanji: '私', level: 'N5', meaningId: 'Saya, Pribadi',
    onyomi: ['シ'], kunyomi: ['わたくし', 'わたし'], primaryReading: 'わたし',
    cleanOnyomi: 'シ', cleanKunyomi: 'わたくし、わたし',
    strokeCount: 7, radical: '禾', radicalName: 'Nogihen (Padi)',
    strokeOrderGuide: ['1-5. Radikal padi (禾) di kiri', '6. Garis tekuk siku (ム)', '7. Titik penutup'],
    examples: [
      { word: '私', reading: 'わたし (Watashi)', meaningId: 'Saya / Aku' },
      { word: '私たち', reading: 'わたしたち (Watashitachi)', meaningId: 'Kami / Kita' },
      { word: '私立', reading: 'しりつ (Shiritsu)', meaningId: 'Swasta (Sekolah swasta)' }
    ],
    sentences: [{ japanese: '私はインドネシアから来ました。', furigana: 'わたし は インドネシア から きました。', romaji: 'Watashi wa Indoneshia kara kimashita.', indonesian: 'Saya datang dari Indonesia.' }],
    relatedKanji: ['彼', '人', '立']
  },
  {
    id: 'k-n5-75', kanji: '彼', level: 'N5', meaningId: 'Dia (Laki-laki), Mereka',
    onyomi: ['ヒ'], kunyomi: ['かれ', 'かの'], primaryReading: 'かれ',
    cleanOnyomi: 'ヒ', cleanKunyomi: 'かれ、かの',
    strokeCount: 8, radical: '彳', radicalName: 'Gyou-ninben (Langkah)',
    strokeOrderGuide: ['1-3. Radikal langkah kaki (彳) di kiri', '4-8. Komponen kulit (皮) di kanan'],
    examples: [
      { word: '彼', reading: 'かれ (Kare)', meaningId: 'Dia (Laki-laki) / Pacar pria' },
      { word: '彼女', reading: 'かのじょ (Kanojo)', meaningId: 'Dia (Perempuan) / Pacar wanita' },
      { word: '彼ら', reading: 'かれら (Karera)', meaningId: 'Mereka' }
    ],
    sentences: [{ japanese: '彼はとても親切な先輩です。', furigana: 'かれ は とても しんせつ な せんぱい です。', romaji: 'Kare wa totemo shinsetsu na senpai desu.', indonesian: 'Dia adalah senior yang sangat baik hati.' }],
    relatedKanji: ['女', '私', '人']
  },
  {
    id: 'k-n5-76', kanji: '男', level: 'N5', meaningId: 'Laki-laki, Pria',
    onyomi: ['ダン', 'ナン'], kunyomi: ['おとこ'], primaryReading: 'おとこ',
    cleanOnyomi: 'ダン、ナン', cleanKunyomi: 'おとこ',
    strokeCount: 7, radical: '田', radicalName: 'Ta (Sawah)',
    strokeOrderGuide: ['1-5. Sawah (田) di atas', '6-7. Tenaga/kekuatan (力) di bawah'],
    examples: [
      { word: '男', reading: 'おとこ (Otoko)', meaningId: 'Laki-laki' },
      { word: '男の子', reading: 'おとこのこ (Otokonoko)', meaningId: 'Anak laki-laki' },
      { word: '男性', reading: 'だんせい (Dansei)', meaningId: 'Pria (Formal)' }
    ],
    sentences: [{ japanese: 'あそこに立っている男の人は先生です。', furigana: 'あそこ に たって いる おとこ の ひと は せんせい です。', romaji: 'Asoko ni tatte iru otoko no hito wa sensei desu.', indonesian: 'Pria yang berdiri di sebelah sana adalah guru.' }],
    relatedKanji: ['女', '子', '力']
  },
  {
    id: 'k-n5-77', kanji: '女', level: 'N5', meaningId: 'Perempuan, Wanita',
    onyomi: ['ジョ', 'ニョ'], kunyomi: ['おんな', 'め'], primaryReading: 'おんな',
    cleanOnyomi: 'ジョ、ニョ', cleanKunyomi: 'おんな、め',
    strokeCount: 3, radical: '女', radicalName: 'Onna (Wanita)',
    strokeOrderGuide: ['1. Sapuan siku miring ke kanan bawah', '2. Sapuan melengkung dari kanan ke kiri bawah', '3. Horizontal panjang melintang'],
    examples: [
      { word: '女', reading: 'おんな (Onna)', meaningId: 'Perempuan' },
      { word: '女の子', reading: 'おんなのこ (Onnanoko)', meaningId: 'Anak perempuan' },
      { word: '女性', reading: 'じょせい (Josei)', meaningId: 'Wanita (Formal)' }
    ],
    sentences: [{ japanese: '日本の女性の友達が二人います。', furigana: 'にほん の じょせい の ともだち が ふたり います。', romaji: 'Nihon no josei no tomodachi ga futari imasu.', indonesian: 'Saya punya dua teman wanita orang Jepang.' }],
    relatedKanji: ['男', '母', '姉']
  },
  {
    id: 'k-n5-78', kanji: '子', level: 'N5', meaningId: 'Anak, Kecil',
    onyomi: ['シ', 'ス'], kunyomi: ['こ'], primaryReading: 'こ',
    cleanOnyomi: 'シ、ス', cleanKunyomi: 'こ',
    strokeCount: 3, radical: '子', radicalName: 'Ko (Anak)',
    strokeOrderGuide: ['1. Horizontal siku miring kiri', '2. Vertikal melengkung berkait ke atas', '3. Garis horizontal melintang tengah'],
    examples: [
      { word: '子供', reading: 'こども (Kodomo)', meaningId: 'Anak-anak' },
      { word: '男の子', reading: 'おとこのこ (Otokonoko)', meaningId: 'Anak laki-laki' },
      { word: '帽子', reading: 'ぼうし (Boushi)', meaningId: 'Topi' }
    ],
    sentences: [{ japanese: '公園で子供たちが元気に遊んでいます。', furigana: 'こうえん で こどもたち が げんき に あそんで います。', romaji: 'Kouen de kodomotachi ga genki ni asonde imasu.', indonesian: 'Di taman anak-anak sedang bermain dengan riang.' }],
    relatedKanji: ['供', '男', '女']
  },
  {
    id: 'k-n5-79', kanji: '供', level: 'N5', meaningId: 'Menemani, Anak-anak, Menyajikan',
    onyomi: ['キョウ', 'ク'], kunyomi: ['そな・える', 'とも'], primaryReading: 'とも',
    cleanOnyomi: 'キョウ、ク', cleanKunyomi: 'そなえる、とも',
    strokeCount: 8, radical: '人', radicalName: 'Ninben (Orang)',
    strokeOrderGuide: ['1-2. Radikal orang (亻) di kiri', '3-8. Bersama (共) di kanan'],
    examples: [
      { word: '子供', reading: 'こども (Kodomo)', meaningId: 'Anak-anak' },
      { word: '提供', reading: 'ていきょう (Teikyou)', meaningId: 'Penyediaan / Penawaran' },
      { word: 'お供え', reading: 'おそなえ (Osonae)', meaningId: 'Sajian / Persembahan' }
    ],
    sentences: [{ japanese: '子供と一緒に動物園へ行きました。', furigana: 'こども と いっしょ に どうぶつえん へ いきました。', romaji: 'Kodomo to issho ni doubutsuen e ikimashita.', indonesian: 'Saya pergi ke kebun binatang bersama anak.' }],
    relatedKanji: ['子', '人', '友']
  },
  {
    id: 'k-n5-80', kanji: '犬', level: 'N5', meaningId: 'Anjing',
    onyomi: ['ケン'], kunyomi: ['いぬ'], primaryReading: 'いぬ',
    cleanOnyomi: 'ケン', cleanKunyomi: 'いぬ',
    strokeCount: 4, radical: '犬', radicalName: 'Inu (Anjing)',
    strokeOrderGuide: ['1. Garis horizontal tengah', '2. Sapuan miring kiri tengah', '3. Sapuan miring kanan bawah', '4. Titik di kanan atas'],
    examples: [
      { word: '犬', reading: 'いぬ (Inu)', meaningId: 'Anjing' },
      { word: '子犬', reading: 'こいぬ (Koinu)', meaningId: 'Anak anjing' },
      { word: '番犬', reading: 'ばんけん (Banken)', meaningId: 'Anjing penjaga' }
    ],
    sentences: [{ japanese: '私の家で白い犬を飼っています。', furigana: 'わたし の いえ で しろい いぬ を かって います。', romaji: 'Watashi no ie de shiroi inu o katte imasu.', indonesian: 'Di rumah saya memelihara anjing berwarna putih.' }],
    relatedKanji: ['猫', '大', '子']
  },
  {
    id: 'k-n5-81', kanji: '猫', level: 'N5', meaningId: 'Kucing',
    onyomi: ['ビョウ'], kunyomi: ['ねこ'], primaryReading: 'ねこ',
    cleanOnyomi: 'ビョウ', cleanKunyomi: 'ねこ',
    strokeCount: 11, radical: '犬', radicalName: 'Kemonohen (Hewan)',
    strokeOrderGuide: ['1-3. Radikal hewan (犭) di kiri', '4-6. Rumput (艹)', '7-11. Sawah (田)'],
    examples: [
      { word: '猫', reading: 'ねこ (Neko)', meaningId: 'Kucing' },
      { word: '子猫', reading: 'こねこ (Koneko)', meaningId: 'Anak kucing' },
      { word: '黒猫', reading: 'くろねこ (Kuroneko)', meaningId: 'Kucing hitam' }
    ],
    sentences: [{ japanese: '猫が日向で気持ちよさそうに寝ています。', furigana: 'ねこ が ひなた で きもちよさそう に ねて います。', romaji: 'Neko ga hinata de kimochiyosasou ni nete imasu.', indonesian: 'Kucing sedang tidur pulas di bawah sinar matahari.' }],
    relatedKanji: ['犬', '鳥', '田']
  },
  {
    id: 'k-n5-82', kanji: '虫', level: 'N5', meaningId: 'Serangga, Kutu',
    onyomi: ['チュウ'], kunyomi: ['むし'], primaryReading: 'むし',
    cleanOnyomi: 'チュウ', cleanKunyomi: 'むし',
    strokeCount: 6, radical: '虫', radicalName: 'Mushi (Serangga)',
    strokeOrderGuide: ['1-3. Kotak mulut (口)', '4. Vertikal tengah menembus', '5. Garis miring dasar ke atas', '6. Titik kanan bawah'],
    examples: [
      { word: '虫', reading: 'むし (Mushi)', meaningId: 'Serangga' },
      { word: '虫歯', reading: 'むしば (Mushiba)', meaningId: 'Gigi berlubang' },
      { word: '昆虫', reading: 'こんちゅう (Konchuu)', meaningId: 'Serangga (Ilmiah)' }
    ],
    sentences: [{ japanese: '夏になると庭にたくさんの虫が来ます。', furigana: 'なつ に なる と にわ に たくさん の むし が きます。', romaji: 'Natsu ni naru to niwa ni takusan no mushi ga kimasu.', indonesian: 'Saat musim panas tiba, banyak serangga datang ke halaman.' }],
    relatedKanji: ['鳥', '魚', '夏']
  },
  {
    id: 'k-n5-83', kanji: '鳥', level: 'N5', meaningId: 'Burung',
    onyomi: ['チョウ'], kunyomi: ['とり'], primaryReading: 'とり',
    cleanOnyomi: 'チョウ', cleanKunyomi: 'とり',
    strokeCount: 11, radical: '鳥', radicalName: 'Tori (Burung)',
    strokeOrderGuide: ['1. Titik atas', '2-6. Badan kepala burung', '7. Garis kaki melengkung', '8-11. Empat titik ekor (灬)'],
    examples: [
      { word: '鳥', reading: 'とり (Tori)', meaningId: 'Burung' },
      { word: '焼き鳥', reading: 'やきとり (Yakitori)', meaningId: 'Sate ayam khas Jepang' },
      { word: '小鳥', reading: 'ことり (Kotori)', meaningId: 'Burung kecil' }
    ],
    sentences: [{ japanese: '朝、木の上で鳥が綺麗に鳴いています。', furigana: 'あさ、き の うえ で とり が きれい に ないて います。', romaji: 'Asa, ki no ue de tori ga kirei ni naite imasu.', indonesian: 'Di pagi hari burung berkicau merdu di atas pohon.' }],
    relatedKanji: ['肉', '虫', '飛']
  },
  {
    id: 'k-n5-84', kanji: '海', level: 'N5', meaningId: 'Laut, Samudra',
    onyomi: ['カイ'], kunyomi: ['うみ'], primaryReading: 'うみ',
    cleanOnyomi: 'カイ', cleanKunyomi: 'うみ',
    strokeCount: 9, radical: '水', radicalName: 'Sanzui (Air)',
    strokeOrderGuide: ['1-3. Tiga titik air (氵) di kiri', '4-9. Setiap (毎) di kanan'],
    examples: [
      { word: '海', reading: 'うみ (Umi)', meaningId: 'Laut' },
      { word: '海外', reading: 'かいがい (Kaigai)', meaningId: 'Luar negeri' },
      { word: '海岸', reading: 'かいがん (Kaigan)', meaningId: 'Pantai / Pesisir' }
    ],
    sentences: [{ japanese: '夏休みに家族で海へ泳ぎに行きます。', furigana: 'なつやすみ に かぞく で うみ へ およぎ に いきます。', romaji: 'Natsuyasumi ni kazoku de umi e oyogi ni ikimasu.', indonesian: 'Saat libur musim panas saya pergi berenang ke laut bersama keluarga.' }],
    relatedKanji: ['水', '池', '毎']
  },
  {
    id: 'k-n5-85', kanji: '池', level: 'N5', meaningId: 'Kolam, Danau kecil',
    onyomi: ['チ'], kunyomi: ['いけ'], primaryReading: 'いけ',
    cleanOnyomi: 'チ', cleanKunyomi: 'いけ',
    strokeCount: 6, radical: '水', radicalName: 'Sanzui (Air)',
    strokeOrderGuide: ['1-3. Tiga titik air (氵) di kiri', '4. Garis miring menyilang', '5. Vertikal tengah', '6. Lengkung kanan berkait (也)'],
    examples: [
      { word: '池', reading: 'いけ (Ike)', meaningId: 'Kolam' },
      { word: '電池', reading: 'でんち (Denchi)', meaningId: 'Baterai' },
      { word: '貯水池', reading: 'ちょすいち (Chosuichi)', meaningId: 'Waduk penampungan air' }
    ],
    sentences: [{ japanese: 'お寺の池にきれいな魚がいます。', furigana: 'おてら の いけ に きれい な さかな が います。', romaji: 'Otera no ike ni kirei na sakana ga imasu.', indonesian: 'Di kolam kuil terdapat ikan yang indah.' }],
    relatedKanji: ['海', '水', '電']
  },
  {
    id: 'k-n5-86', kanji: '森', level: 'N5', meaningId: 'Hutan lebat',
    onyomi: ['シン'], kunyomi: ['もり'], primaryReading: 'もり',
    cleanOnyomi: 'シン', cleanKunyomi: 'もり',
    strokeCount: 12, radical: '木', radicalName: 'Ki (Pohon)',
    strokeOrderGuide: ['1-4. Pohon (木) di bagian atas', '5-8. Pohon kedua di kiri bawah', '9-12. Pohon ketiga di kanan bawah'],
    examples: [
      { word: '森', reading: 'もり (Mori)', meaningId: 'Hutan lebat' },
      { word: '森林', reading: 'しんりん (Shinrin)', meaningId: 'Kawasan hutan' },
      { word: '森の中', reading: 'もりのなか (Mori no naka)', meaningId: 'Di dalam hutan' }
    ],
    sentences: [{ japanese: '大きな森の中は空気がとても綺麗です。', furigana: 'おおきな もり の なか は くうき が とても きれい です。', romaji: 'Ookina mori no naka wa kuuki ga totemo kirei desu.', indonesian: 'Di dalam hutan yang besar udaranya sangat bersih.' }],
    relatedKanji: ['林', '木', '山']
  },
  {
    id: 'k-n5-87', kanji: '林', level: 'N5', meaningId: 'Rimbunan pohon, Hutan kecil',
    onyomi: ['リン'], kunyomi: ['はやし'], primaryReading: 'はやし',
    cleanOnyomi: 'リン', cleanKunyomi: 'はやし',
    strokeCount: 8, radical: '木', radicalName: 'Ki (Pohon)',
    strokeOrderGuide: ['1-4. Pohon (木) di sisi kiri', '5-8. Pohon (木) kedua di sisi kanan'],
    examples: [
      { word: '林', reading: 'はやし (Hayashi)', meaningId: 'Hutan kecil / Rumpun pohon' },
      { word: '竹林', reading: 'ちくりん (Chikurin)', meaningId: 'Hutan bambu' },
      { word: '林業', reading: 'りんぎょう (Ringyou)', meaningId: 'Industri kehutanan' }
    ],
    sentences: [{ japanese: '京都の嵐山には有名な竹林があります。', furigana: 'きょうと の あらしやま に は ゆうめい な ちくりん が あります。', romaji: 'Kyouto no Arashiyama ni wa yuumei na chikurin ga arimasu.', indonesian: 'Di Arashiyama Kyoto terdapat hutan bambu yang terkenal.' }],
    relatedKanji: ['森', '木', '竹']
  },
  {
    id: 'k-n5-88', kanji: '竹', level: 'N5', meaningId: 'Bambu',
    onyomi: ['チク'], kunyomi: ['たけ'], primaryReading: 'たけ',
    cleanOnyomi: 'チク', cleanKunyomi: 'たけ',
    strokeCount: 6, radical: '竹', radicalName: 'Take (Bambu)',
    strokeOrderGuide: ['1-3. Batang bambu kiri', '4-6. Batang bambu kanan berkait'],
    examples: [
      { word: '竹', reading: 'たけ (Take)', meaningId: 'Bambu' },
      { word: '竹の子', reading: 'たけのこ (Takenoko)', meaningId: 'Rebung (Tunas bambu)' },
      { word: '竹林', reading: 'ちくりん (Chikurin)', meaningId: 'Rumpun hutan bambu' }
    ],
    sentences: [{ japanese: '春になると美味しい竹の子が食べられます。', furigana: 'はる に なる と おいしい たけのこ が たべられます。', romaji: 'Haru ni naru to oishii takenoko ga taberaremasu.', indonesian: 'Saat musim semi tiba kita bisa makan rebung yang lezat.' }],
    relatedKanji: ['林', '木', '子']
  },
  {
    id: 'k-n5-89', kanji: '石', level: 'N5', meaningId: 'Batu',
    onyomi: ['セキ', 'シャク'], kunyomi: ['いし'], primaryReading: 'いし',
    cleanOnyomi: 'セキ、シャク', cleanKunyomi: 'いし',
    strokeCount: 5, radical: '石', radicalName: 'Ishi (Batu)',
    strokeOrderGuide: ['1. Horizontal atas', '2. Sapuan miring kiri bawah', '3-5. Kotak batu (口) di kanan bawah'],
    examples: [
      { word: '石', reading: 'いし (Ishi)', meaningId: 'Batu' },
      { word: '石油', reading: 'せきゆ (Sekiyu)', meaningId: 'Minyak bumi' },
      { word: '宝石', reading: 'ほうせき (Houseki)', meaningId: 'Batu permata' }
    ],
    sentences: [{ japanese: '川の近くに丸くて綺麗な石が落ちています。', furigana: 'かわ の ちかく に まるくて きれい な いし が おちて います。', romaji: 'Kawa no chikaku ni marukute kirei na ishi ga ochite imasu.', indonesian: 'Di dekat sungai terdapat batu bulat yang indah.' }],
    relatedKanji: ['山', '川', '砂']
  },
  {
    id: 'k-n5-90', kanji: '雪', level: 'N5', meaningId: 'Salju',
    onyomi: ['セツ'], kunyomi: ['ゆき'], primaryReading: 'ゆき',
    cleanOnyomi: 'セツ', cleanKunyomi: 'ゆき',
    strokeCount: 11, radical: '雨', radicalName: 'Ame-kanmuri (Hujan)',
    strokeOrderGuide: ['1-8. Hujan (雨) di atas', '9-11. Komponen sapu/tangan (ヨ) di bawah'],
    examples: [
      { word: '雪', reading: 'ゆき (Yuki)', meaningId: 'Salju' },
      { word: '大雪', reading: 'おおゆき (Ooyuki)', meaningId: 'Salju lebat' },
      { word: '雪国', reading: 'ゆきぐに (Yukiguni)', meaningId: 'Daerah bersalju' }
    ],
    sentences: [{ japanese: '北海道では十二月にたくさん雪が降ります。', furigana: 'ほっかいどう で は じゅうにがつ に たくさん ゆき が ふります。', romaji: 'Hokkaidou de wa juunigatsu ni takusan yuki ga furimasu.', indonesian: 'Di Hokkaido banyak turun salju pada bulan Desember.' }],
    relatedKanji: ['雨', '雲', '冬']
  },
  {
    id: 'k-n5-91', kanji: '雲', level: 'N5', meaningId: 'Awan',
    onyomi: ['ウン'], kunyomi: ['くも'], primaryReading: 'くも',
    cleanOnyomi: 'ウン', cleanKunyomi: 'くも',
    strokeCount: 12, radical: '雨', radicalName: 'Ame-kanmuri (Hujan)',
    strokeOrderGuide: ['1-8. Hujan (雨) di atas', '9-12. Awan gulung (云) di bawah'],
    examples: [
      { word: '雲', reading: 'くも (Kumo)', meaningId: 'Awan' },
      { word: '雨雲', reading: 'あまぐも (Amagumo)', meaningId: 'Awan hujan / Mendung' },
      { word: '入道雲', reading: 'にゅうどうぐも (Nyuudougumo)', meaningId: 'Awan kumulonimbus musim panas' }
    ],
    sentences: [{ japanese: '今日の空には白い雲が浮かんでいます。', furigana: 'きょう の そら に は しろい くも が うかんで います。', romaji: 'Kyou no sora ni wa shiroi kumo ga ukande imasu.', indonesian: 'Di langit hari ini awan putih sedang mengapung.' }],
    relatedKanji: ['雨', '空', '雪']
  },
  {
    id: 'k-n5-92', kanji: '星', level: 'N5', meaningId: 'Bintang',
    onyomi: ['セイ'], kunyomi: ['ほし'], primaryReading: 'ほし',
    cleanOnyomi: 'セイ', cleanKunyomi: 'ほし',
    strokeCount: 9, radical: '日', radicalName: 'Hi (Matahari)',
    strokeOrderGuide: ['1-4. Matahari (日) di atas', '5-9. Lahir/hidup (生) di bawah'],
    examples: [
      { word: '星', reading: 'ほし (Hoshi)', meaningId: 'Bintang' },
      { word: '星空', reading: 'ほしぞら (Hoshizora)', meaningId: 'Langit berbintang' },
      { word: '惑星', reading: 'わくせい (Wakusei)', meaningId: 'Planet' }
    ],
    sentences: [{ japanese: '田舎の夜は空に星がたくさん見えます。', furigana: 'いなか の よる は そら に ほし が たくさん みえます。', romaji: 'Inaka no yoru wa sora ni hoshi ga takusan miemasu.', indonesian: 'Pada malam hari di pedesaan banyak bintang terlihat di langit.' }],
    relatedKanji: ['日', '生', '空']
  },
  {
    id: 'k-n5-93', kanji: '光', level: 'N5', meaningId: 'Cahaya, Bersinar',
    onyomi: ['コウ'], kunyomi: ['ひかり', 'ひか・る'], primaryReading: 'ひかり',
    cleanOnyomi: 'コウ', cleanKunyomi: 'ひかり、ひかる',
    strokeCount: 6, radical: '儿', radicalName: 'Hitoashi (Kaki manusia)',
    strokeOrderGuide: ['1. Vertikal tengah atas', '2. Titik kiri', '3. Titik kanan', '4. Garis horizontal', '5-6. Kaki manusia (儿) di bawah'],
    examples: [
      { word: '光', reading: 'ひかり (Hikari)', meaningId: 'Cahaya / Sinar' },
      { word: '観光', reading: 'かんこう (Kankou)', meaningId: 'Wisata / Tamasya' },
      { word: '日光', reading: 'にっこう (Nikkou)', meaningId: 'Sinar matahari / Kota Nikko' }
    ],
    sentences: [{ japanese: '朝、窓から明るい光が入ってきます。', furigana: 'あさ、まど から あかるい ひかり が はいって きます。', romaji: 'Asa, mado kara akarui hikari ga haitte kimasu.', indonesian: 'Di pagi hari cahaya terang masuk melalui jendela.' }],
    relatedKanji: ['明', '星', '日']
  },
  {
    id: 'k-n5-94', kanji: '色', level: 'N5', meaningId: 'Warna, Jenis',
    onyomi: ['ショク', 'シキ'], kunyomi: ['いろ'], primaryReading: 'いろ',
    cleanOnyomi: 'ショク、シキ', cleanKunyomi: 'いろ',
    strokeCount: 6, radical: '色', radicalName: 'Iro (Warna)',
    strokeOrderGuide: ['1-2. Kepala miring atas', '3-5. Bagian kotak tengah (巴)', '6. Lengkung alas kanan berkait'],
    examples: [
      { word: '色', reading: 'いろ (Iro)', meaningId: 'Warna' },
      { word: '色々', reading: 'いろいろ (Iroiro)', meaningId: 'Bermacam-macam' },
      { word: '茶色', reading: 'ちゃいろ (Chairo)', meaningId: 'Warna cokelat' }
    ],
    sentences: [{ japanese: '日本の街には色々な自動販売機があります。', furigana: 'にほん の まち に は いろいろ な じどうはんばいき が あります。', romaji: 'Nihon no machi ni wa iroiro na jidouhanbaiki ga arimasu.', indonesian: 'Di kota Jepang ada bermacam-macam mesin penjual otomatis.' }],
    relatedKanji: ['白', '赤', '青']
  },
  {
    id: 'k-n5-95', kanji: '白', level: 'N5', meaningId: 'Putih, Bersih, Jelas',
    onyomi: ['ハク', 'ビャク'], kunyomi: ['しろ', 'しろ・い'], primaryReading: 'しろい',
    cleanOnyomi: 'ハク、ビャク', cleanKunyomi: 'しろ、しろい',
    strokeCount: 5, radical: '白', radicalName: 'Shiro (Putih)',
    strokeOrderGuide: ['1. Titik miring atas', '2-5. Kotak matahari (日) di bawah'],
    examples: [
      { word: '白い', reading: 'しろい (Shiroi)', meaningId: 'Putih' },
      { word: '面白い', reading: 'おもしろい (Omoshiroi)', meaningId: 'Menarik / Lucu' },
      { word: '白鳥', reading: 'はくちょう (Hakuchou)', meaningId: 'Angsa putih' }
    ],
    sentences: [{ japanese: '私は白いシャツを一枚買いました。', furigana: 'わたし は しろい シャツ を いちまい かいました。', romaji: 'Watashi wa shiroi shatsu o ichimai kaimashita.', indonesian: 'Saya membeli satu lembar kemeja putih.' }],
    relatedKanji: ['黒', '色', '日']
  },
  {
    id: 'k-n5-96', kanji: '黒', level: 'N5', meaningId: 'Hitam, Gelap',
    onyomi: ['コク'], kunyomi: ['くろ', 'くろ・い'], primaryReading: 'くろい',
    cleanOnyomi: 'コク', cleanKunyomi: 'くろ、くろい',
    strokeCount: 11, radical: '黒', radicalName: 'Kuro (Hitam)',
    strokeOrderGuide: ['1-7. Komponen desa/sawah (里) di atas', '8-11. Empat titik api (灬) di bawah'],
    examples: [
      { word: '黒い', reading: 'くろい (Kuroi)', meaningId: 'Hitam' },
      { word: '黒板', reading: 'こくばん (Kokuban)', meaningId: 'Papan tulis' },
      { word: '白黒', reading: 'しろくろ (Shirokuro)', meaningId: 'Hitam putih' }
    ],
    sentences: [{ japanese: '面接の時は黒いスーツを着ます。', furigana: 'めんせつ の とき は くろい スーツ を きます。', romaji: 'Mensetsu no toki wa kuroi suutsu o kimasu.', indonesian: 'Saat wawancara kerja memakai setelan jas hitam.' }],
    relatedKanji: ['白', '色', '暗']
  },
  {
    id: 'k-n5-97', kanji: '赤', level: 'N5', meaningId: 'Merah',
    onyomi: ['セキ', 'シャク'], kunyomi: ['あか', 'あか・い'], primaryReading: 'あかい',
    cleanOnyomi: 'セキ、シャク', cleanKunyomi: 'あか、あかい',
    strokeCount: 7, radical: '赤', radicalName: 'Aka (Merah)',
    strokeOrderGuide: ['1-3. Tanah (土) di atas', '4-7. Sapuan kiri-vertikal berkait dan dua titik bawah'],
    examples: [
      { word: '赤い', reading: 'あかい (Akai)', meaningId: 'Merah' },
      { word: '赤ちゃん', reading: 'あかちゃん (Akachan)', meaningId: 'Bayi' },
      { word: '赤道', reading: 'せきどう (Sekidou)', meaningId: 'Garis khatulistiwa' }
    ],
    sentences: [{ japanese: '交差点の信号が赤になりました。', furigana: 'こうさてん の しんごう が あか に なりました。', romaji: 'Kousaten no shingou ga aka ni narimashita.', indonesian: 'Lampu lalu lintas di perempatan berubah menjadi merah.' }],
    relatedKanji: ['青', '白', '色']
  },
  {
    id: 'k-n5-98', kanji: '青', level: 'N5', meaningId: 'Biru, Hijau segar, Muda',
    onyomi: ['セイ', 'ショウ'], kunyomi: ['あお', 'あお・い'], primaryReading: 'あおい',
    cleanOnyomi: 'セイ、ショウ', cleanKunyomi: 'あお、あおい',
    strokeCount: 8, radical: '青', radicalName: 'Ao (Biru)',
    strokeOrderGuide: ['1-4. Komponen tumbuhan tumbuh di atas', '5-8. Bagian bulan (月) di bawah'],
    examples: [
      { word: '青い', reading: 'あおい (Aoi)', meaningId: 'Biru' },
      { word: '青空', reading: 'あおぞら (Aozora)', meaningId: 'Langit biru cerah' },
      { word: '青年', reading: 'せいねん (Seinen)', meaningId: 'Pemuda' }
    ],
    sentences: [{ japanese: '今日は青い空が広がっていて気持ちがいいです。', furigana: 'きょう は あおい そら が ひろがって いて きもち が いい です。', romaji: 'Kyou wa aoi sora ga hirogatte ite kimochi ga ii desu.', indonesian: 'Hari ini langit biru terbentang luas dan rasanya menyegarkan.' }],
    relatedKanji: ['赤', '緑', '空']
  },
  {
    id: 'k-n5-99', kanji: '緑', level: 'N5', meaningId: 'Hijau',
    onyomi: ['リョク', 'ロク'], kunyomi: ['みどり'], primaryReading: 'みどり',
    cleanOnyomi: 'リョク、ロク', cleanKunyomi: 'みどり',
    strokeCount: 14, radical: '糸', radicalName: 'Itohen (Benang)',
    strokeOrderGuide: ['1-6. Radikal benang (糸) di kiri', '7-14. Komponen ukiran air (彔) di kanan'],
    examples: [
      { word: '緑', reading: 'みどり (Midori)', meaningId: 'Hijau / Pepohonan hijau' },
      { word: '緑茶', reading: 'りょくちゃ (Ryokucha)', meaningId: 'Teh hijau Jepang' },
      { word: '緑色', reading: 'みどりいろ (Midori-iro)', meaningId: 'Warna hijau' }
    ],
    sentences: [{ japanese: '日本の緑茶は健康にいいです。', furigana: 'にほん の りょくちゃ は けんこう に いい です。', romaji: 'Nihon no ryokucha wa kenkou ni ii desu.', indonesian: 'Teh hijau Jepang baik untuk kesehatan.' }],
    relatedKanji: ['茶', '色', '青']
  },
  {
    id: 'k-n5-100', kanji: '黄', level: 'N5', meaningId: 'Kuning',
    onyomi: ['コウ', 'オウ'], kunyomi: ['き', 'こ'], primaryReading: 'き',
    cleanOnyomi: 'コウ、オウ', cleanKunyomi: 'き、こ',
    strokeCount: 11, radical: '黄', radicalName: 'Ki (Kuning)',
    strokeOrderGuide: ['1-3. Rumput atas', '4-9. Kotak ladang bertenaga (由)', '10-11. Dua kaki bawah'],
    examples: [
      { word: '黄色い', reading: 'きいろい (Kiiroi)', meaningId: 'Kuning' },
      { word: '黄色', reading: 'きいろ (Kiiro)', meaningId: 'Warna kuning' },
      { word: '黄金', reading: 'おうごん (Ougon)', meaningId: 'Emas murni' }
    ],
    sentences: [{ japanese: '幼稚園の子供は黄色い帽子をかぶります。', furigana: 'ようちえん の こども は きいろい ぼうし を かぶります。', romaji: 'Youchien no kodomo wa kiiroi boushi o kaburimasu.', indonesian: 'Anak taman kanak-kanak memakai topi kuning.' }],
    relatedKanji: ['色', '金', '赤']
  },
  {
    id: 'k-n5-101', kanji: '長', level: 'N5', meaningId: 'Panjang, Pemimpin/Ketua',
    onyomi: ['チョウ'], kunyomi: ['なが・い'], primaryReading: 'ながい',
    cleanOnyomi: 'チョウ', cleanKunyomi: 'ながい',
    strokeCount: 8, radical: '長', radicalName: 'Nagai (Panjang)',
    strokeOrderGuide: ['1-5. Horizontal dan vertikal atas membentuk sisir', '6. Garis vertikal berkait bawah', '7-8. Sapuan pendek dan kaki kanan bawah'],
    examples: [
      { word: '長い', reading: 'ながい (Nagai)', meaningId: 'Panjang' },
      { word: '社長', reading: 'しゃちょう (Shachou)', meaningId: 'Direktur perusahaan' },
      { word: '校長', reading: 'こうちょう (Kouchou)', meaningId: 'Kepala sekolah' }
    ],
    sentences: [{ japanese: '日本へ行く飛行機の時間は長いです。', furigana: 'にほん へ いく ひこうき の じかん は ながい です。', romaji: 'Nihon e iku hikouki no jikan wa nagai desu.', indonesian: 'Waktu penerbangan pesawat menuju Jepang cukup panjang.' }],
    relatedKanji: ['短', '社', '校']
  },
  {
    id: 'k-n5-102', kanji: '短', level: 'N5', meaningId: 'Pendek, Singkat',
    onyomi: ['タン'], kunyomi: ['みじか・い'], primaryReading: 'みじかい',
    cleanOnyomi: 'タン', cleanKunyomi: 'みじかい',
    strokeCount: 12, radical: '矢', radicalName: 'Ya (Panah)',
    strokeOrderGuide: ['1-5. Radikal panah (矢) di kiri', '6-12. Kacang (豆) di kanan'],
    examples: [
      { word: '短い', reading: 'みじかい (Mijikai)', meaningId: 'Pendek / Singkat' },
      { word: '短所', reading: 'たんしょ (Tansho)', meaningId: 'Kekurangan diri' },
      { word: '短期', reading: 'たんき (Tanki)', meaningId: 'Jangka pendek' }
    ],
    sentences: [{ japanese: 'この文章は短いですが意味が深いです。', furigana: 'この ぶんしょう は みじかい です が いみ が ふかい です。', romaji: 'Kono bunshou wa mijikai desu ga imi ga fukai desu.', indonesian: 'Kalimat ini pendek tetapi maknanya dalam.' }],
    relatedKanji: ['長', '小', '矢']
  },
  {
    id: 'k-n5-103', kanji: '広', level: 'N5', meaningId: 'Luas, Lebar',
    onyomi: ['コウ'], kunyomi: ['ひろ・い', 'ひろ・がる'], primaryReading: 'ひろい',
    cleanOnyomi: 'コウ', cleanKunyomi: 'ひろい、ひろがる',
    strokeCount: 5, radical: '广', radicalName: 'Madare (Atap luas)',
    strokeOrderGuide: ['1-3. Atap miring kiri (广)', '4. Garis siku (ム)', '5. Titik penutup kanan'],
    examples: [
      { word: '広い', reading: 'ひろい (Hiroi)', meaningId: 'Luas / Lebar' },
      { word: '広場', reading: 'ひろば (Hiroba)', meaningId: 'Alun-alun / Lapangan' },
      { word: '広告', reading: 'こうこく (Koukoku)', meaningId: 'Iklan' }
    ],
    sentences: [{ japanese: 'この部屋は明るくてとても広いです。', furigana: 'この へや は あかるくて とても ひろい です。', romaji: 'Kono heya wa akarukute totemo hiroi desu.', indonesian: 'Kamar ini terang dan sangat luas.' }],
    relatedKanji: ['狭', '大', '場']
  },
  {
    id: 'k-n5-104', kanji: '狭', level: 'N5', meaningId: 'Sempit',
    onyomi: ['キョウ'], kunyomi: ['せま・い'], primaryReading: 'せまい',
    cleanOnyomi: 'キョウ', cleanKunyomi: 'せまい',
    strokeCount: 9, radical: '犬', radicalName: 'Kemonohen (Hewan)',
    strokeOrderGuide: ['1-3. Radikal hewan (犭) di kiri', '4-9. Terjepit/sempit (夹) di kanan'],
    examples: [
      { word: '狭い', reading: 'せまい (Semai)', meaningId: 'Sempit' },
      { word: '狭める', reading: 'せばめる (Sebameru)', meaningId: 'Mempersempit' }
    ],
    sentences: [{ japanese: '東京のワンルームは少し狭いです。', furigana: 'とうきょう の ワンルーム は すこし せまい です。', romaji: 'Toukyou no wanruumu wa sukoshi semai desu.', indonesian: 'Apartemen satu kamar di Tokyo agak sempit.' }],
    relatedKanji: ['広', '小', '少']
  },
  {
    id: 'k-n5-105', kanji: '重', level: 'N5', meaningId: 'Berat, Penting, Menumpuk',
    onyomi: ['ジュウ', 'チョウ'], kunyomi: ['おも・い', 'かさ・ねる'], primaryReading: 'おもい',
    cleanOnyomi: 'ジュウ、チョウ', cleanKunyomi: 'おもい、かさねる',
    strokeCount: 9, radical: '里', radicalName: 'Sato (Desa)',
    strokeOrderGuide: ['1. Sapuan datar atas', '2. Horizontal panjang', '3-7. Sawah tengah (曰)', '8. Vertikal menembus', '9. Dua horizontal dasar'],
    examples: [
      { word: '重い', reading: 'おもい (Omoi)', meaningId: 'Berat' },
      { word: '体重', reading: 'たいじゅう (Taijuu)', meaningId: 'Berat badan' },
      { word: '重要', reading: 'じゅうよう (Juuyou)', meaningId: 'Penting / Krusial' }
    ],
    sentences: [{ japanese: 'この荷物はとても重いので気をつけてください。', furigana: 'この にもつ は とても おもい ので き を つけて ください。', romaji: 'Kono nimotsu wa totemo omoi node ki o tsukete kudasai.', indonesian: 'Barang bawaan ini sangat berat, jadi harap berhati-hati.' }],
    relatedKanji: ['軽', '体', '要']
  },
  {
    id: 'k-n5-106', kanji: '軽', level: 'N5', meaningId: 'Ringan',
    onyomi: ['ケイ'], kunyomi: ['かる・い'], primaryReading: 'かるい',
    cleanOnyomi: 'ケイ', cleanKunyomi: 'かるい',
    strokeCount: 12, radical: '車', radicalName: 'Kurumahen (Kendaraan)',
    strokeOrderGuide: ['1-7. Kendaraan (車) di kiri', '8-12. Komponen atas-bawah (圣) di kanan'],
    examples: [
      { word: '軽い', reading: 'かるい (Karui)', meaningId: 'Ringan' },
      { word: '軽食', reading: 'けいしょく (Keishoku)', meaningId: 'Makanan ringan' },
      { word: '気軽', reading: 'きがる (Kigaru)', meaningId: 'Santai / Tanpa sungkan' }
    ],
    sentences: [{ japanese: 'この新しいノートパソコンはとても軽いです。', furigana: 'この あたらしい ノートパソコン は とても かるい です。', romaji: 'Kono atarashii nootopasokon wa totemo karui desu.', indonesian: 'Laptop baru ini sangat ringan.' }],
    relatedKanji: ['重', '車', '食']
  },
  {
    id: 'k-n5-107', kanji: '早', level: 'N5', meaningId: 'Cepat (Waktu), Pagi sekali',
    onyomi: ['ソウ', 'サッ'], kunyomi: ['はや・い'], primaryReading: 'はやい',
    cleanOnyomi: 'ソウ、サッ', cleanKunyomi: 'はやい',
    strokeCount: 6, radical: '日', radicalName: 'Hi (Matahari)',
    strokeOrderGuide: ['1-4. Matahari (日) di atas', '5-6. Angka sepuluh (十) di bawah'],
    examples: [
      { word: '早い', reading: 'はやい (Hayai)', meaningId: 'Cepat / Awal (Waktu)' },
      { word: '早朝', reading: 'そうちょう (Souchou)', meaningId: 'Pagi buta / Subuh' },
      { word: '早速', reading: 'さっそく (Sassoku)', meaningId: 'Segera / Langsung' }
    ],
    sentences: [{ japanese: '明日は朝早く空港へ行かなければなりません。', furigana: 'あした は あさ はやく くうこう へ いかなければ なりません。', romaji: 'Ashita wa asa hayaku kuukou e ikanakereba narimasen.', indonesian: 'Besok saya harus pergi ke bandara pagi-pagi sekali.' }],
    relatedKanji: ['遅', '朝', '日']
  },
  {
    id: 'k-n5-108', kanji: '遅', level: 'N5', meaningId: 'Terlambat, Lambat',
    onyomi: ['チ'], kunyomi: ['おく・れる', 'おそ・い'], primaryReading: 'おそい',
    cleanOnyomi: 'チ', cleanKunyomi: 'おくれる、おそい',
    strokeCount: 12, radical: '⻌', radicalName: 'Shinnyou (Jalan)',
    strokeOrderGuide: ['1-3. Atap尸', '4-9. Kambing/sapi di tengah', '10-12. Radikal jalan (⻌) di kiri bawah'],
    examples: [
      { word: '遅い', reading: 'おそい (Osoi)', meaningId: 'Lambat / Terlambat' },
      { word: '遅れる', reading: 'おくれる (Okureru)', meaningId: 'Terlambat (Kereta/jadwal)' },
      { word: '遅刻', reading: 'ちこく (Chikoku)', meaningId: 'Datang terlambat (Sekolah/kerja)' }
    ],
    sentences: [{ japanese: '電車が少し遅れています。', furigana: 'でんしゃ が すこし おくれて います。', romaji: 'Densha ga sukoshi okurete imasu.', indonesian: 'Kereta api mengalami sedikit keterlambatan.' }],
    relatedKanji: ['早', '電', '刻']
  },
  {
    id: 'k-n5-109', kanji: '近', level: 'N5', meaningId: 'Dekat, Baru-baru ini',
    onyomi: ['キン'], kunyomi: ['ちか・い'], primaryReading: 'ちかい',
    cleanOnyomi: 'キン', cleanKunyomi: 'ちかい',
    strokeCount: 7, radical: '⻌', radicalName: 'Shinnyou (Jalan)',
    strokeOrderGuide: ['1-4. Kapak (斤) di kanan atas', '5-7. Radikal jalan (⻌) di kiri bawah'],
    examples: [
      { word: '近い', reading: 'ちかい (Chikai)', meaningId: 'Dekat' },
      { word: '近く', reading: 'ちかく (Chikaku)', meaningId: 'Di dekat / Sekitar' },
      { word: '最近', reading: 'さいきん (Saikin)', meaningId: 'Akhir-akhir ini' }
    ],
    sentences: [{ japanese: '家の近くに大きいコンビニがあります。', furigana: 'いえ の ちかく に おおきい コンビニ が あります。', romaji: 'Ie no chikaku ni ookii konbini ga arimasu.', indonesian: 'Di dekat rumah ada minimarket besar.' }],
    relatedKanji: ['遠', '最', '道']
  },
  {
    id: 'k-n5-110', kanji: '遠', level: 'N5', meaningId: 'Jauh',
    onyomi: ['エン'], kunyomi: ['とお・い'], primaryReading: 'とおい',
    cleanOnyomi: 'エン', cleanKunyomi: 'とおい',
    strokeCount: 13, radical: '⻌', radicalName: 'Shinnyou (Jalan)',
    strokeOrderGuide: ['1-10. Komponen pakaian/taman (袁) di kanan atas', '11-13. Radikal jalan (⻌) di kiri bawah'],
    examples: [
      { word: '遠い', reading: 'とおい (Tooi)', meaningId: 'Jauh' },
      { word: '遠く', reading: 'とおく (Tooku)', meaningId: 'Di kejauhan' },
      { word: '遠足', reading: 'えんそく (Ensoku)', meaningId: 'Karyawisata / Piknik sekolah' }
    ],
    sentences: [{ japanese: '会社は家から遠いので電車で一時間かかります。', furigana: 'かいしゃ は いえ から とおい ので でんしゃ で いちじかん かかります。', romaji: 'Kaisha wa ie kara tooi node densha de ichijikan kakarimasu.', indonesian: 'Kantor jauh dari rumah sehingga butuh satu jam naik kereta.' }],
    relatedKanji: ['近', '足', '道']
  },
  {
    id: 'k-n5-111', kanji: '暑', level: 'N5', meaningId: 'Panas (Cuaca)',
    onyomi: ['ショ'], kunyomi: ['あつ・い'], primaryReading: 'あつい',
    cleanOnyomi: 'ショ', cleanKunyomi: 'あつい',
    strokeCount: 12, radical: '日', radicalName: 'Hi (Matahari)',
    strokeOrderGuide: ['1-4. Matahari (日) di atas', '5-12. Orang/hal (者) di bawah'],
    examples: [
      { word: '暑い', reading: 'あつい (Atsui)', meaningId: 'Panas (Cuaca/udara)' },
      { word: '暑さ', reading: 'あつさ (Atsusa)', meaningId: 'Rasa panas' },
      { word: '残暑', reading: 'ざんしょ (Zansho)', meaningId: 'Sisa hawa panas akhir musim' }
    ],
    sentences: [{ japanese: '今日はとても暑いので水をたくさん飲みましょう。', furigana: 'きょう は とても あつい ので みず を たくさん のみましょう。', romaji: 'Kyou wa totemo atsui node mizu o takusan nomimashou.', indonesian: 'Hari ini sangat panas, ayo minum banyak air.' }],
    relatedKanji: ['寒', '夏', '日']
  },
  {
    id: 'k-n5-112', kanji: '寒', level: 'N5', meaningId: 'Dingin (Cuaca)',
    onyomi: ['カン'], kunyomi: ['さむ・い'], primaryReading: 'さむい',
    cleanOnyomi: 'カン', cleanKunyomi: 'さむい',
    strokeCount: 12, radical: '宀', radicalName: 'Ukanmuri (Atap)',
    strokeOrderGuide: ['1-3. Atap rumah (宀)', '4-9. Susunan rumput di dalam', '10-12. Kaki orang dan dua titik es di bawah'],
    examples: [
      { word: '寒い', reading: 'さむい (Samui)', meaningId: 'Dingin (Cuaca)' },
      { word: '寒さ', reading: 'さむさ (Samusa)', meaningId: 'Rasa dingin' },
      { word: '寒気', reading: 'さむけ (Samuke)', meaningId: 'Menggigil / Kedinginan' }
    ],
    sentences: [{ japanese: '冬の北海道はとても寒いです。', furigana: 'ふゆ の ほっかいどう は とても さむい です。', romaji: 'Fuyu no Hokkaidou wa totemo samui desu.', indonesian: 'Musim dingin di Hokkaido sangat dingin.' }],
    relatedKanji: ['暑', '冬', '雪']
  },
  {
    id: 'k-n5-113', kanji: '暖', level: 'N5', meaningId: 'Hangat (Cuaca/Benda)',
    onyomi: ['ダン'], kunyomi: ['あたた・かい', 'あたた・まる'], primaryReading: 'あたたかい',
    cleanOnyomi: 'ダン', cleanKunyomi: 'あたたかい、あたたまる',
    strokeCount: 13, radical: '日', radicalName: 'Hi (Matahari)',
    strokeOrderGuide: ['1-4. Matahari (日) di kiri', '5-13. Komponen menerima (爰) di kanan'],
    examples: [
      { word: '暖かい', reading: 'あたたかい (Atatakai)', meaningId: 'Hangat (Cuaca/perasaan)' },
      { word: '暖房', reading: 'だんぼう (Danbou)', meaningId: 'Pemanas ruangan (Heater)' },
      { word: '温暖化', reading: 'おんだんか (Ondanka)', meaningId: 'Pemanasan global' }
    ],
    sentences: [{ japanese: '春になって少しずつ暖かくなりました。', furigana: 'はる に なって すこしずつ あたたかく なりました。', romaji: 'Haru ni natte sukoshizutsu atatakaku narimashita.', indonesian: 'Masuk musim semi, cuaca berangsur-angsur menjadi hangat.' }],
    relatedKanji: ['涼', '寒', '春']
  },
  {
    id: 'k-n5-114', kanji: '涼', level: 'N5', meaningId: 'Sejuk, Adem',
    onyomi: ['リョウ'], kunyomi: ['すず・しい', 'すず・む'], primaryReading: 'すずしい',
    cleanOnyomi: 'リョウ', cleanKunyomi: 'すずしい、すずむ',
    strokeCount: 11, radical: '水', radicalName: 'Sanzui (Air)',
    strokeOrderGuide: ['1-3. Tiga titik air (氵) di kiri', '4-11. Ibu kota (京) di kanan'],
    examples: [
      { word: '涼しい', reading: 'すずしい (Suzushii)', meaningId: 'Sejuk / Adem' },
      { word: '涼む', reading: 'すずむ (Suzumu)', meaningId: 'Menyejukkan diri' }
    ],
    sentences: [{ japanese: '秋は風が涼しくて過ごしやすい季節です。', furigana: 'あき は かぜ が すずしくて すごしやすい きせつ です。', romaji: 'Aki wa kaze ga suzushikute sugoshiyasui kisetsu desu.', indonesian: 'Musim gugur adalah musim yang nyaman dengan angin yang sejuk.' }],
    relatedKanji: ['暖', '風', '京']
  },
  {
    id: 'k-n5-115', kanji: '明', level: 'N5', meaningId: 'Terang, Ceria, Jelas',
    onyomi: ['メイ', 'ミョウ'], kunyomi: ['あか・るい', 'あ・ける'], primaryReading: 'あかるい',
    cleanOnyomi: 'メイ、ミョウ', cleanKunyomi: 'あかるい、あける',
    strokeCount: 8, radical: '日', radicalName: 'Hi (Matahari)',
    strokeOrderGuide: ['1-4. Matahari (日) di kiri', '5-8. Bulan (月) di kanan'],
    examples: [
      { word: '明るい', reading: 'あかるい (Akarui)', meaningId: 'Terang / Ceria' },
      { word: '明日', reading: 'あした (Ashita)', meaningId: 'Besok' },
      { word: '説明', reading: 'せつめい (Setsumei)', meaningId: 'Penjelasan' }
    ],
    sentences: [{ japanese: 'この教室は窓が大きくてとても明るいです。', furigana: 'この きょうしつ は まど が おおきくて とても あかるい です。', romaji: 'Kono kyoushitsu wa mado ga ookikute totemo akarui desu.', indonesian: 'Ruang kelas ini jendelanya besar dan sangat terang.' }],
    relatedKanji: ['暗', '日', '月']
  },
  {
    id: 'k-n5-116', kanji: '暗', level: 'N5', meaningId: 'Gelap, Suram',
    onyomi: ['アン'], kunyomi: ['くら・い'], primaryReading: 'くらい',
    cleanOnyomi: 'アン', cleanKunyomi: 'くらい',
    strokeCount: 13, radical: '日', radicalName: 'Hi (Matahari)',
    strokeOrderGuide: ['1-4. Matahari (日) di kiri', '5-13. Suara (音) di kanan'],
    examples: [
      { word: '暗い', reading: 'くらい (Kurai)', meaningId: 'Gelap' },
      { word: '暗記', reading: 'あんき (Anki)', meaningId: 'Hafalan / Menghafal' },
      { word: '暗証番号', reading: 'あんしょうばんごう (Anshou bangou)', meaningId: 'Nomor PIN rahasia' }
    ],
    sentences: [{ japanese: 'もう外が暗くなったので電気をつけましょう。', furigana: 'もう そと が くらく なった ので でんき を つけましょう。', romaji: 'Mou soto ga kuraku natta node denki o tsukemashou.', indonesian: 'Karena di luar sudah gelap, mari nyalakan lampunya.' }],
    relatedKanji: ['明', '黒', '音']
  },
  {
    id: 'k-n5-117', kanji: '強', level: 'N5', meaningId: 'Kuat, Belajar, Memaksa',
    onyomi: ['キョウ', 'ゴウ'], kunyomi: ['つよ・い'], primaryReading: 'つよい',
    cleanOnyomi: 'キョウ、ゴウ', cleanKunyomi: 'つよい',
    strokeCount: 11, radical: '弓', radicalName: 'Yumi (Busur)',
    strokeOrderGuide: ['1-3. Busur panah (弓) di kiri', '4-5. Segitiga kecil atas (ム)', '6-11. Serangga (虫) di kanan bawah'],
    examples: [
      { word: '強い', reading: 'つよい (Tsuyoi)', meaningId: 'Kuat' },
      { word: '勉強', reading: 'べんきょう (Benkyou)', meaningId: 'Belajar' },
      { word: '強調', reading: 'きょうちょう (Kyouchou)', meaningId: 'Penekanan' }
    ],
    sentences: [{ japanese: '今日はとても強い風が吹いています。', furigana: 'きょう は とても つよい かぜ が ふいて います。', romaji: 'Kyou wa totemo tsuyoi kaze ga fuite imasu.', indonesian: 'Hari ini angin bertiup sangat kencang.' }],
    relatedKanji: ['弱', '虫', '力']
  },
  {
    id: 'k-n5-118', kanji: '弱', level: 'N5', meaningId: 'Lemah',
    onyomi: ['ジャク'], kunyomi: ['よわ・い'], primaryReading: 'よわい',
    cleanOnyomi: 'ジャク', cleanKunyomi: 'よわい',
    strokeCount: 10, radical: '弓', radicalName: 'Yumi (Busur)',
    strokeOrderGuide: ['1-5. Busur panah kiri dengan dua garis es', '6-10. Busur panah kanan dengan dua garis es'],
    examples: [
      { word: '弱い', reading: 'よわい (Yowai)', meaningId: 'Lemah' },
      { word: '弱点', reading: 'じゃくてん (Jakuten)', meaningId: 'Titik kelemahan' },
      { word: '弱気', reading: 'よわき (Yowaki)', meaningId: 'Kurang percaya diri / Penakut' }
    ],
    sentences: [{ japanese: '風邪をひいて体が少し弱っています。', furigana: 'かぜ を ひいて からだ が すこし よわって います。', romaji: 'Kaze o hiite karada ga sukoshi yowatte imasu.', indonesian: 'Saya terkena flu sehingga tubuh agak melemah.' }],
    relatedKanji: ['強', '力', '体']
  },
  {
    id: 'k-n5-119', kanji: '悪', level: 'N5', meaningId: 'Buruk, Jahat, Jelek',
    onyomi: ['アク', 'オ'], kunyomi: ['わる・い'], primaryReading: 'わるい',
    cleanOnyomi: 'アク、オ', cleanKunyomi: 'わるい',
    strokeCount: 11, radical: '心', radicalName: 'Kokoro (Hati)',
    strokeOrderGuide: ['1-7. Komponen kedua/sub (亜) di atas', '8-11. Hati (心) di bawah'],
    examples: [
      { word: '悪い', reading: 'わるい (Warui)', meaningId: 'Buruk / Jelek / Bersalah' },
      { word: '悪化', reading: 'あっか (Akka)', meaningId: 'Memburuknya kondisi' },
      { word: '最悪', reading: 'さいあく (Saiaku)', meaningId: 'Paling buruk' }
    ],
    sentences: [{ japanese: '今日は天気が悪いので出かけません。', furigana: 'きょう は てんき が わるい ので でかけません。', romaji: 'Kyou wa tenki ga warui node dekakemasen.', indonesian: 'Karena hari ini cuacanya buruk, saya tidak pergi keluar.' }],
    relatedKanji: ['良', '心', '天']
  },
  {
    id: 'k-n5-120', kanji: '良', level: 'N5', meaningId: 'Baik, Bagus',
    onyomi: ['リョウ'], kunyomi: ['よ・い', 'い・い'], primaryReading: 'よい',
    cleanOnyomi: 'リョウ', cleanKunyomi: 'よい、いい',
    strokeCount: 7, radical: '艮', radicalName: 'Ushitora (Baik/Berhenti)',
    strokeOrderGuide: ['1. Titik atas', '2-5. Kotak tengah dengan dua horizontal', '6. Sapuan miring pendek', '7. Kaki kanan panjang'],
    examples: [
      { word: '良い', reading: 'よい (Yoi)', meaningId: 'Baik / Bagus' },
      { word: '良好', reading: 'りょうこう (Ryoukou)', meaningId: 'Kondisi baik sekali' },
      { word: '仲良し', reading: 'なかよし (Nakayoshi)', meaningId: 'Sahabat akrab' }
    ],
    sentences: [{ japanese: 'この辞書はとても使いやすくて良いです。', furigana: 'この じしょ は とても つかいやすくて よい です。', romaji: 'Kono jisho wa totemo tsukaiyasukute yoi desu.', indonesian: 'Kamus ini sangat mudah digunakan dan bagus.' }],
    relatedKanji: ['悪', '食', '好']
  },
  {
    id: 'k-n5-121', kanji: '正', level: 'N5', meaningId: 'Benar, Lurus, Tepat',
    onyomi: ['セイ', 'ショウ'], kunyomi: ['ただ・しい', 'まさ'], primaryReading: 'ただしい',
    cleanOnyomi: 'セイ、ショウ', cleanKunyomi: 'ただしい、まさ',
    strokeCount: 5, radical: '止', radicalName: 'Tomeru (Berhenti)',
    strokeOrderGuide: ['1. Horizontal atas', '2. Vertikal tengah', '3. Horizontal pendek kanan', '4. Vertikal pendek kiri', '5. Horizontal dasar'],
    examples: [
      { word: '正しい', reading: 'ただしい (Tadashii)', meaningId: 'Benar / Tepat' },
      { word: 'お正月', reading: 'おしょうがつ (Oshougatsu)', meaningId: 'Tahun Baru Jepang' },
      { word: '正解', reading: 'せいかい (Seikai)', meaningId: 'Jawaban benar' }
    ],
    sentences: [{ japanese: '漢字の正しい書き順を覚えましょう。', furigana: 'かんじ の ただしい かきじゅん を おぼえましょう。', romaji: 'Kanji no tadashii kakijun o oboemashou.', indonesian: 'Mari kita hafalkan urutan goresan kanji yang benar.' }],
    relatedKanji: ['止', '午', '月']
  },
  {
    id: 'k-n5-122', kanji: '同', level: 'N5', meaningId: 'Sama, Serupa',
    onyomi: ['ドウ'], kunyomi: ['おな・じ'], primaryReading: 'おなじ',
    cleanOnyomi: 'ドウ', cleanKunyomi: 'おなじ',
    strokeCount: 6, radical: '口', radicalName: 'Kuchi (Mulut)',
    strokeOrderGuide: ['1-2. Bingkai luar (冂)', '3. Horizontal pendek', '4-6. Kotak mulut (口) di dalam'],
    examples: [
      { word: '同じ', reading: 'おなじ (Onaji)', meaningId: 'Sama' },
      { word: '同時', reading: 'どうじ (Douji)', meaningId: 'Pada waktu yang sama / Serentak' },
      { word: '同僚', reading: 'どうりょう (Douryou)', meaningId: 'Rekan sekerja' }
    ],
    sentences: [{ japanese: '私と兄は同じ大学に通っています。', furigana: 'わたし と あに は おなじ だいがく に かよって います。', romaji: 'Watashi to ani wa onaji daigaku ni kayotte imasu.', indonesian: 'Saya dan kakak laki-laki kuliah di universitas yang sama.' }],
    relatedKanji: ['違', '時', '口']
  },
  {
    id: 'k-n5-123', kanji: '違', level: 'N5', meaningId: 'Berbeda, Keliru, Melanggar',
    onyomi: ['イ'], kunyomi: ['ちが・う', 'ちが・える'], primaryReading: 'ちがう',
    cleanOnyomi: 'イ', cleanKunyomi: 'ちがう、ちがえる',
    strokeCount: 13, radical: '⻌', radicalName: 'Shinnyou (Jalan)',
    strokeOrderGuide: ['1-10. Komponen kulit/keliling (韋) di kanan atas', '11-13. Radikal jalan (⻌) di kiri bawah'],
    examples: [
      { word: '違う', reading: 'ちがう (Chigau)', meaningId: 'Berbeda / Salah' },
      { word: '間違い', reading: 'まちがい (Machigai)', meaningId: 'Kesalahan' },
      { word: '違反', reading: 'いはん (Ihan)', meaningId: 'Pelanggaran peraturan' }
    ],
    sentences: [{ japanese: '日本とインドネシアは文化や習慣が少し違います。', furigana: 'にほん と インドネシア は ぶんか や しゅうかん が すこし ちがいます。', romaji: 'Nihon to Indoneshia wa bunka ya shuukan ga sukoshi chigaimasu.', indonesian: 'Budaya dan kebiasaan Jepang dan Indonesia sedikit berbeda.' }],
    relatedKanji: ['同', '間', '反']
  },
  {
    id: 'k-n5-124', kanji: '忙', level: 'N5', meaningId: 'Sibuk',
    onyomi: ['ボウ'], kunyomi: ['いそが・しい'], primaryReading: 'いそがしい',
    cleanOnyomi: 'ボウ', cleanKunyomi: 'いそがしい',
    strokeCount: 6, radical: '心', radicalName: 'Risshinben (Hati)',
    strokeOrderGuide: ['1-3. Radikal hati berdiri (忄) di kiri', '4-6. Hilang/sibuk (亡) di kanan'],
    examples: [
      { word: '忙しい', reading: 'いそがしい (Isogashii)', meaningId: 'Sibuk' },
      { word: '大忙し', reading: 'おおいそがし (Ooisogashi)', meaningId: 'Sangat sibuk sekali' }
    ],
    sentences: [{ japanese: '今週は仕事がとても忙しかったです。', furigana: 'こんしゅう は しごと が とても いそがしかった です。', romaji: 'Konshuu wa shigoto ga totemo isogashikatta desu.', indonesian: 'Minggu ini pekerjaan sangat sibuk.' }],
    relatedKanji: ['暇', '忘', '心']
  },
  {
    id: 'k-n5-125', kanji: '暇', level: 'N5', meaningId: 'Waktu luang, Senggang',
    onyomi: ['カ'], kunyomi: ['ひま'], primaryReading: 'ひま',
    cleanOnyomi: 'カ', cleanKunyomi: 'ひま',
    strokeCount: 13, radical: '日', radicalName: 'Hi (Matahari)',
    strokeOrderGuide: ['1-4. Matahari (日) di kiri', '5-13. Komponen meminjam/waktu (叚) di kanan'],
    examples: [
      { word: '暇', reading: 'ひま (Hima)', meaningId: 'Senggang / Tidak sibuk' },
      { word: '暇な時', reading: 'ひまなとき (Hima na toki)', meaningId: 'Saat ada waktu luang' },
      { word: '休暇', reading: 'きゅうか (Kyuuka)', meaningId: 'Cuti / Liburan' }
    ],
    sentences: [{ japanese: '明日暇だったら一緒に映画を見に行きませんか。', furigana: 'あした ひま だったら いっしょ に えいが を み に いきません か。', romaji: 'Ashita hima dattara issho ni eiga o mi ni ikimasen ka.', indonesian: 'Jika besok senggang, maukah pergi menonton film bersama?' }],
    relatedKanji: ['忙', '休', '時']
  }
];
