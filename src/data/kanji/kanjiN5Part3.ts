import { KanjiItem } from '../../types';

export const KANJI_N5_PART3: KanjiItem[] = [
  {
    id: 'k-n5-126', kanji: '楽', level: 'N5', meaningId: 'Menyenangkan, Mudah, Musik',
    onyomi: ['ガク', 'ラク'], kunyomi: ['たの・しい', 'たの・しむ'], primaryReading: 'たのしい',
    cleanOnyomi: 'ガク、ラク', cleanKunyomi: 'たのしい、たのしむ',
    strokeCount: 13, radical: '木', radicalName: 'Ki (Pohon)',
    strokeOrderGuide: ['1-5. Putih (白) di tengah atas', '6-9. Benang kecil di kiri & kanan', '10-13. Pohon (木) di bawah'],
    examples: [
      { word: '楽しい', reading: 'たのしい (Tanoshii)', meaningId: 'Menyenangkan' },
      { word: '音楽', reading: 'おんがく (Ongaku)', meaningId: 'Musik' },
      { word: '楽', reading: 'らく (Raku)', meaningId: 'Nyaman / Mudah / Santai' }
    ],
    sentences: [{ japanese: '日本語の授業はとても楽しいです。', furigana: 'にほんご の じゅぎょう は とても たのしい です。', romaji: 'Nihongo no jugyou wa totemo tanoshii desu.', indonesian: 'Pelajaran bahasa Jepang sangat menyenangkan.' }],
    relatedKanji: ['音', '苦', '歌']
  },
  {
    id: 'k-n5-127', kanji: '苦', level: 'N5', meaningId: 'Pahit, Sulit, Menderita',
    onyomi: ['ク'], kunyomi: ['くる・しい', 'にが・い'], primaryReading: 'くるしい',
    cleanOnyomi: 'ク', cleanKunyomi: 'くるしい、にがい',
    strokeCount: 8, radical: '艸', radicalName: 'Kusakammuri (Rumput)',
    strokeOrderGuide: ['1-3. Rumput (艹) di atas', '4-8. Kuno/lama (古) di bawah'],
    examples: [
      { word: '苦しい', reading: 'くるしい (Kurushii)', meaningId: 'Sengsara / Sesak / Sulit' },
      { word: '苦い', reading: 'にがい (Nigai)', meaningId: 'Pahit' },
      { word: '苦手', reading: 'にがて (Nigate)', meaningId: 'Lemah di bidang tertentu / Kurang suka' }
    ],
    sentences: [{ japanese: 'この薬は少し苦いです。', furigana: 'この くすり は すこし にがい です。', romaji: 'Kono kusuri wa sukoshi nigai desu.', indonesian: 'Obat ini rasanya sedikit pahit.' }],
    relatedKanji: ['楽', '薬', '痛']
  },
  {
    id: 'k-n5-128', kanji: '入', level: 'N5', meaningId: 'Masuk, Memasukkan',
    onyomi: ['ニュウ'], kunyomi: ['はい・る', 'い・れる'], primaryReading: 'はいる',
    cleanOnyomi: 'ニュウ', cleanKunyomi: 'はいる、いれる',
    strokeCount: 2, radical: '入', radicalName: 'Iru (Masuk)',
    strokeOrderGuide: ['1. Sapuan miring pendek ke kiri bawah', '2. Sapuan lebih panjang dari puncak ke kanan bawah'],
    examples: [
      { word: '入る', reading: 'はいる (Hairu)', meaningId: 'Masuk' },
      { word: '入れる', reading: 'いれる (Ireru)', meaningId: 'Memasukkan' },
      { word: '入口', reading: 'いりぐち (Iriguchi)', meaningId: 'Pintu masuk' }
    ],
    sentences: [{ japanese: 'ノックをしてから部屋に入ってください。', furigana: 'ノック を して から へや に はいって ください。', romaji: 'Nokku o shite kara heya ni haitte kudasai.', indonesian: 'Silakan masuk kamar setelah mengetuk pintu.' }],
    relatedKanji: ['出', '口', '人']
  },
  {
    id: 'k-n5-129', kanji: '出', level: 'N5', meaningId: 'Keluar, Mengeluarkan, Berangkat',
    onyomi: ['シュツ'], kunyomi: ['で・る', 'だ・す'], primaryReading: 'でる',
    cleanOnyomi: 'シュツ', cleanKunyomi: 'でる、だす',
    strokeCount: 5, radical: '凵', radicalName: 'Uke-bako (Kotak terbuka)',
    strokeOrderGuide: ['1. Vertikal tengah', '2-3. Bentuk U atas', '4-5. Bentuk U bawah'],
    examples: [
      { word: '出る', reading: 'でる (Deru)', meaningId: 'Keluar / Berangkat' },
      { word: '出す', reading: 'だす (Dasu)', meaningId: 'Mengeluarkan / Mengirim' },
      { word: '出口', reading: 'でぐち (Deguchi)', meaningId: 'Pintu keluar' }
    ],
    sentences: [{ japanese: '朝七時半に家を出ます。', furigana: 'あさ しちじはん に いえ を でます。', romaji: 'Asa shichijihan ni ie o demasu.', indonesian: 'Saya berangkat keluar rumah pukul setengah delapan pagi.' }],
    relatedKanji: ['入', '口', '山']
  },
  {
    id: 'k-n5-130', kanji: '立', level: 'N5', meaningId: 'Berdiri, Mendirikan',
    onyomi: ['リツ', 'リュウ'], kunyomi: ['た・つ', 'た・てる'], primaryReading: 'たつ',
    cleanOnyomi: 'リツ、リュウ', cleanKunyomi: 'たつ、たてる',
    strokeCount: 5, radical: '立', radicalName: 'Tatsu (Berdiri)',
    strokeOrderGuide: ['1. Titik atas', '2. Horizontal atas', '3. Titik kiri', '4. Sapuan kanan', '5. Garis dasar panjang'],
    examples: [
      { word: '立つ', reading: 'たつ (Tatsu)', meaningId: 'Berdiri' },
      { word: '役に立つ', reading: 'やくにたつ (Yaku ni tatsu)', meaningId: 'Berguna / Bermanfaat' },
      { word: '国立', reading: 'こくりつ (Kokuritsu)', meaningId: 'Negeri (Milik negara)' }
    ],
    sentences: [{ japanese: 'お年寄りが来たら席を立って譲ります。', furigana: 'おとしより が きたら せき を たって ゆずります。', romaji: 'Otoshiyori ga kitara seki o tatte yuzurimasu.', indonesian: 'Jika lansia datang, saya berdiri memberikan tempat duduk.' }],
    relatedKanji: ['座', '休', '人']
  },
  {
    id: 'k-n5-131', kanji: '休', level: 'N5', meaningId: 'Istirahat, Libur',
    onyomi: ['キュウ'], kunyomi: ['やす・む'], primaryReading: 'やすむ',
    cleanOnyomi: 'キュウ', cleanKunyomi: 'やすむ',
    strokeCount: 6, radical: '人', radicalName: 'Ninben (Orang)',
    strokeOrderGuide: ['1-2. Radikal orang (亻) di kiri', '3-6. Pohon (木) di kanan (orang bersandar di pohon)'],
    examples: [
      { word: '休む', reading: 'やすむ (Yasumu)', meaningId: 'Beristirahat / Absen' },
      { word: '休み', reading: 'やすみ (Yasumi)', meaningId: 'Libur / Istirahat' },
      { word: '休日', reading: 'きゅうじつ (Kyuujitsu)', meaningId: 'Hari libur' }
    ],
    sentences: [{ japanese: '明日は祝日なので会社を休みます。', furigana: 'あした は しゅくじつ な ので かいしゃ を やすみます。', romaji: 'Ashita wa shukujitsu na node kaisha o yasumimasu.', indonesian: 'Besok tanggal merah sehingga saya libur kerja.' }],
    relatedKanji: ['人', '木', '立']
  },
  {
    id: 'k-n5-132', kanji: '起', level: 'N5', meaningId: 'Bangun tidur, Terjadi',
    onyomi: ['キ'], kunyomi: ['お・きる', 'お・こす'], primaryReading: 'おきる',
    cleanOnyomi: 'キ', cleanKunyomi: 'おきる、おこす',
    strokeCount: 10, radical: '走', radicalName: 'Sounyou (Berlari)',
    strokeOrderGuide: ['1-7. Berlari (走) di kiri dan bawah', '8-10. Diri sendiri (己) di kanan atas'],
    examples: [
      { word: '起きる', reading: 'おきる (Okiru)', meaningId: 'Bangun (Tidur)' },
      { word: '起こす', reading: 'おこす (Okosu)', meaningId: 'Membangunkan / Menyebabkan' },
      { word: '起床', reading: 'きしょう (Kishou)', meaningId: 'Bangun pagi (Formal)' }
    ],
    sentences: [{ japanese: '今日は寝坊して八時に起きました。', furigana: 'きょう は ねぼう して はちじ に おきました。', romaji: 'Kyou wa nebou shite hachiji ni okimashita.', indonesian: 'Hari ini saya kesiangan dan baru bangun pukul delapan.' }],
    relatedKanji: ['寝', '走', '朝']
  },
  {
    id: 'k-n5-133', kanji: '寝', level: 'N5', meaningId: 'Tidur, Berbaring',
    onyomi: ['シン'], kunyomi: ['ね・る', 'ね・かす'], primaryReading: 'ねる',
    cleanOnyomi: 'シン', cleanKunyomi: 'ねる、ねかす',
    strokeCount: 13, radical: '宀', radicalName: 'Ukanmuri (Atap)',
    strokeOrderGuide: ['1-3. Atap rumah (宀)', '4-6. Panel kiri (爿)', '7-13. Tangan menyapu dan penutup kanan'],
    examples: [
      { word: '寝る', reading: 'ねる (Neru)', meaningId: 'Tidur' },
      { word: '昼寝', reading: 'ひるね (Hirune)', meaningId: 'Tidur siang' },
      { word: '寝室', reading: 'しんしつ (Shinshitsu)', meaningId: 'Kamar tidur' }
    ],
    sentences: [{ japanese: '毎日十一時ごろに寝ます。', furigana: 'まいにち じゅういちじ ごろ に ねます。', romaji: 'Mainichi juuichiji goro ni nemasu.', indonesian: 'Setiap hari saya tidur sekitar pukul sebelas.' }],
    relatedKanji: ['起', '室', '夜']
  },
  {
    id: 'k-n5-134', kanji: '帰', level: 'N5', meaningId: 'Pulang',
    onyomi: ['キ'], kunyomi: ['かえ・る', 'かえ・す'], primaryReading: 'かえる',
    cleanOnyomi: 'キ', cleanKunyomi: 'かえる、かえす',
    strokeCount: 10, radical: '巾', radicalName: 'Haba (Kain)',
    strokeOrderGuide: ['1-2. Garis kiri pendek dan vertikal', '3-5. Sapu kanan atas (ヨ)', '6-7. Atap tengah', '8-10. Kain bawah (巾)'],
    examples: [
      { word: '帰る', reading: 'かえる (Kaeru)', meaningId: 'Pulang' },
      { word: '帰国', reading: 'きこく (Kikoku)', meaningId: 'Pulang ke negara asal' },
      { word: '帰り道', reading: 'かえりみち (Kaerimichi)', meaningId: 'Jalan pulang' }
    ],
    sentences: [{ japanese: '仕事が終わったらすぐ家に帰ります。', furigana: 'しごと が おわったら すぐ いえ に かえります。', romaji: 'Shigoto ga owattara sugu ie ni kaerimasu.', indonesian: 'Setelah pekerjaan selesai saya langsung pulang ke rumah.' }],
    relatedKanji: ['行', '来', '国']
  },
  {
    id: 'k-n5-135', kanji: '歩', level: 'N5', meaningId: 'Berjalan kaki, Langkah',
    onyomi: ['ホ', 'ブ'], kunyomi: ['ある・く', 'あゆ・む'], primaryReading: 'あるく',
    cleanOnyomi: 'ホ、ブ', cleanKunyomi: 'あるく、あゆむ',
    strokeCount: 8, radical: '止', radicalName: 'Tomeru (Berhenti)',
    strokeOrderGuide: ['1-4. Berhenti (止) di atas', '5-8. Sedikit (少) di bawah'],
    examples: [
      { word: '歩く', reading: 'あるく (Aruku)', meaningId: 'Berjalan kaki' },
      { word: '散歩', reading: 'さんぽ (Sanpo)', meaningId: 'Jalan-jalan santai' },
      { word: '歩道', reading: 'ほどう (Hodou)', meaningId: 'Trotoar' }
    ],
    sentences: [{ japanese: '毎朝公園を三十分歩きます。', furigana: 'まいあさ こうえん を さんじゅっぷん あるきます。', romaji: 'Maiasa kouen o sanjuppun arukimasu.', indonesian: 'Setiap pagi saya berjalan kaki tiga puluh menit di taman.' }],
    relatedKanji: ['走', '足', '道']
  },
  {
    id: 'k-n5-136', kanji: '走', level: 'N5', meaningId: 'Berlari',
    onyomi: ['ソウ'], kunyomi: ['はし・る'], primaryReading: 'はしる',
    cleanOnyomi: 'ソウ', cleanKunyomi: 'はしる',
    strokeCount: 7, radical: '走', radicalName: 'Hashiru (Lari)',
    strokeOrderGuide: ['1-3. Tanah (土) di atas', '4-5. Vertikal dan horizontal pendek', '6-7. Langkah kanan bawah'],
    examples: [
      { word: '走る', reading: 'はしる (Hashiru)', meaningId: 'Berlari' },
      { word: '競走', reading: 'きょうそう (Kyousou)', meaningId: 'Lomba lari' },
      { word: '走行', reading: 'そうこう (Soukou)', meaningId: 'Melaju (Kendaraan)' }
    ],
    sentences: [{ japanese: '廊下を走らないでください。', furigana: 'ろうか を はしらないで ください。', romaji: 'Rouka o hashiranaide kudasai.', indonesian: 'Tolong jangan berlari di lorong.' }],
    relatedKanji: ['歩', '足', '起']
  },
  {
    id: 'k-n5-137', kanji: '乗', level: 'N5', meaningId: 'Naik (Kendaraan)',
    onyomi: ['ジョウ'], kunyomi: ['の・る', 'の・せる'], primaryReading: 'のる',
    cleanOnyomi: 'ジョウ', cleanKunyomi: 'のる、のせる',
    strokeCount: 9, radical: '丿', radicalName: 'No (Sapuan)',
    strokeOrderGuide: ['1. Sapuan atas', '2. Horizontal', '3-5. Padi/sisir tengah', '6-9. Pohon (木) bawah menembus'],
    examples: [
      { word: '乗る', reading: 'のる (Noru)', meaningId: 'Naik kendaraan' },
      { word: '乗り場', reading: 'のりば (Noriba)', meaningId: 'Tempat naik / Halte' },
      { word: '乗客', reading: 'じょうきゃく (Joukyaku)', meaningId: 'Penumpang' }
    ],
    sentences: [{ japanese: 'バスに乗って学校へ行きます。', furigana: 'バス に のって がっこう へ いきます。', romaji: 'Basu ni notte gakkou e ikimasu.', indonesian: 'Saya naik bus pergi ke sekolah.' }],
    relatedKanji: ['降', '車', '電']
  },
  {
    id: 'k-n5-138', kanji: '降', level: 'N5', meaningId: 'Turun (Kendaraan/Hujan)',
    onyomi: ['コウ'], kunyomi: ['お・りる', 'ふ・る'], primaryReading: 'おりる',
    cleanOnyomi: 'コウ', cleanKunyomi: 'おりる、ふる',
    strokeCount: 10, radical: '阝', radicalName: 'Kozato-hen (Bukit)',
    strokeOrderGuide: ['1-2. Telinga bukit kiri (阝)', '3-5. Langkah turun atas (夂)', '6-10. Tangga kanan bawah'],
    examples: [
      { word: '降りる', reading: 'おりる (Oriru)', meaningId: 'Turun dari kendaraan' },
      { word: '降る', reading: 'ふる (Furu)', meaningId: 'Turun (Hujan/salju)' },
      { word: '以降', reading: 'いこう (Ikou)', meaningId: 'Sejak / Setelah' }
    ],
    sentences: [{ japanese: '次の駅で電車を降ります。', furigana: 'つぎ の えき で でんしゃ を おります。', romaji: 'Tsugi no eki de densha o orimasu.', indonesian: 'Saya turun kereta di stasiun berikutnya.' }],
    relatedKanji: ['乗', '雨', '雪']
  },
  {
    id: 'k-n5-139', kanji: '待', level: 'N5', meaningId: 'Menunggu',
    onyomi: ['タイ'], kunyomi: ['ま・つ'], primaryReading: 'まつ',
    cleanOnyomi: 'タイ', cleanKunyomi: 'まつ',
    strokeCount: 9, radical: '彳', radicalName: 'Gyou-ninben (Langkah)',
    strokeOrderGuide: ['1-3. Langkah kiri (彳)', '4-9. Kuil (寺) di kanan'],
    examples: [
      { word: '待つ', reading: 'まつ (Matsu)', meaningId: 'Menunggu' },
      { word: '期待', reading: 'きたい (Kitai)', meaningId: 'Harapan / Ekspektasi' },
      { word: '待合室', reading: 'まちあいしつ (Machiaishitsu)', meaningId: 'Ruang tunggu' }
    ],
    sentences: [{ japanese: 'ここで少し待っていてください。', furigana: 'ここ で すこし まって いて ください。', romaji: 'Koko de sukoshi matte ite kudasai.', indonesian: 'Tolong tunggu sebentar di sini.' }],
    relatedKanji: ['持', '時', '行']
  },
  {
    id: 'k-n5-140', kanji: '持', level: 'N5', meaningId: 'Membawa, Memegang, Memiliki',
    onyomi: ['ジ'], kunyomi: ['も・つ'], primaryReading: 'もつ',
    cleanOnyomi: 'ジ', cleanKunyomi: 'もつ',
    strokeCount: 9, radical: '手', radicalName: 'Tehen (Tangan)',
    strokeOrderGuide: ['1-3. Radikal tangan (扌) di kiri', '4-9. Kuil (寺) di kanan'],
    examples: [
      { word: '持つ', reading: 'もつ (Motsu)', meaningId: 'Memegang / Membawa' },
      { word: '気持ち', reading: 'きもち (Kimochi)', meaningId: 'Perasaan / Suasana hati' },
      { word: 'お金持ち', reading: 'おかねもち (Okanemochi)', meaningId: 'Orang kaya' }
    ],
    sentences: [{ japanese: '旅行の時はパスポートを持って行きます。', furigana: 'りょこう の とき は パスポート を もって いきます。', romaji: 'Ryokou no toki wa pasupooto o motte ikimasu.', indonesian: 'Saat berwisata saya membawa paspor.' }],
    relatedKanji: ['待', '手', '気']
  },
  {
    id: 'k-n5-141', kanji: '使', level: 'N5', meaningId: 'Menggunakan, Memakai',
    onyomi: ['シ'], kunyomi: ['つか・う'], primaryReading: 'つかう',
    cleanOnyomi: 'シ', cleanKunyomi: 'つかう',
    strokeCount: 8, radical: '人', radicalName: 'Ninben (Orang)',
    strokeOrderGuide: ['1-2. Radikal orang (亻) di kiri', '3-8. Komponen pejabat/utusan (吏) di kanan'],
    examples: [
      { word: '使う', reading: 'つかう (Tsukau)', meaningId: 'Menggunakan' },
      { word: '大使館', reading: 'たいしかん (Taishikan)', meaningId: 'Kedutaan besar' },
      { word: '使用', reading: 'しよう (Shiyou)', meaningId: 'Penggunaan' }
    ],
    sentences: [{ japanese: '日本人はお箸を使ってご飯を食べます。', furigana: 'にほんじん は おはし を つかって ごはん を たべます。', romaji: 'Nihonjin wa ohashi o tsukatte gohan o tabemasu.', indonesian: 'Orang Jepang makan nasi menggunakan sumpit.' }],
    relatedKanji: ['人', '用', '作']
  },
  {
    id: 'k-n5-142', kanji: '作', level: 'N5', meaningId: 'Membuat, Karya',
    onyomi: ['サク', 'サ'], kunyomi: ['つく・る'], primaryReading: 'つくる',
    cleanOnyomi: 'サク、サ', cleanKunyomi: 'つくる',
    strokeCount: 7, radical: '人', radicalName: 'Ninben (Orang)',
    strokeOrderGuide: ['1-2. Radikal orang (亻) di kiri', '3-7. Komponen pembuatan (乍) di kanan'],
    examples: [
      { word: '作る', reading: 'つくる (Tsukuru)', meaningId: 'Membuat / Memasak' },
      { word: '作文', reading: 'さくぶん (Sakubun)', meaningId: 'Karangan tulisan' },
      { word: '作業', reading: 'さぎょう (Sagyou)', meaningId: 'Pekerjaan / Operasi pabrik' }
    ],
    sentences: [{ japanese: '週末にインドネシア料理を作りました。', furigana: 'しゅうまつ に インドネシア りょうり を つくりました。', romaji: 'Shuumatsu ni Indoneshia ryouri o tsukurimashita.', indonesian: 'Pada akhir pekan saya memasak masakan Indonesia.' }],
    relatedKanji: ['使', '物', '業']
  },
  {
    id: 'k-n5-143', kanji: '言', level: 'N5', meaningId: 'Berkata, Kata-kata',
    onyomi: ['ゲン', 'ゴン'], kunyomi: ['い・う', 'こと'], primaryReading: 'いう',
    cleanOnyomi: 'ゲン、ゴン', cleanKunyomi: 'いう、こと',
    strokeCount: 7, radical: '言', radicalName: 'Gen (Kata)',
    strokeOrderGuide: ['1. Titik atas', '2. Horizontal panjang', '3-4. Dua horizontal pendek', '5-7. Kotak mulut (口) di bawah'],
    examples: [
      { word: '言う', reading: 'いう (Iu)', meaningId: 'Berkata / Mengatakan' },
      { word: '言葉', reading: 'ことば (Kotoba)', meaningId: 'Kata / Bahasa' },
      { word: '伝言', reading: 'でんごん (Dengon)', meaningId: 'Pesan titipan' }
    ],
    sentences: [{ japanese: 'もう一度ゆっくり言ってください。', furigana: 'もう いちど ゆっくり いって ください。', romaji: 'Mou ichido yukkuri itte kudasai.', indonesian: 'Tolong katakan sekali lagi dengan pelan.' }],
    relatedKanji: ['話', '語', '読']
  },
  {
    id: 'k-n5-144', kanji: '思', level: 'N5', meaningId: 'Berpikir, Mengira, Merasa',
    onyomi: ['シ'], kunyomi: ['おも・う'], primaryReading: 'おもう',
    cleanOnyomi: 'シ', cleanKunyomi: 'おもう',
    strokeCount: 9, radical: '心', radicalName: 'Kokoro (Hati)',
    strokeOrderGuide: ['1-5. Sawah/otak (田) di atas', '6-9. Hati (心) di bawah'],
    examples: [
      { word: '思う', reading: 'おもう (Omou)', meaningId: 'Berpikir / Berpendapat' },
      { word: '思い出す', reading: 'おもいだす (Omoidasu)', meaningId: 'Teringat kembali' },
      { word: '意思', reading: 'いし (Ishi)', meaningId: 'Niat / Kehendak' }
    ],
    sentences: [{ japanese: '日本語の漢字は面白いと思います。', furigana: 'にほんご の かんじ は おもしろい と おもいます。', romaji: 'Nihongo no kanji wa omoshiroi to omoimasu.', indonesian: 'Menurut saya kanji bahasa Jepang itu menarik.' }],
    relatedKanji: ['心', '考', '忘']
  },
  {
    id: 'k-n5-145', kanji: '知', level: 'N5', meaningId: 'Mengetahui, Mengenal',
    onyomi: ['チ'], kunyomi: ['し・る'], primaryReading: 'しる',
    cleanOnyomi: 'チ', cleanKunyomi: 'しる',
    strokeCount: 8, radical: '矢', radicalName: 'Ya (Panah)',
    strokeOrderGuide: ['1-5. Panah (矢) di kiri', '6-8. Kotak mulut (口) di kanan'],
    examples: [
      { word: '知る', reading: 'しる (Shiru)', meaningId: 'Tahu / Kenal' },
      { word: '知らせる', reading: 'しらせる (Shiraseru)', meaningId: 'Memberi tahu' },
      { word: '知識', reading: 'ちしき (Chishiki)', meaningId: 'Pengetahuan' }
    ],
    sentences: [{ japanese: 'そのレストランの電話番号を知っていますか。', furigana: 'その レストラン の でんわばんごう を しって います か。', romaji: 'Sono resutoran no denwa bangou o shitte imasu ka.', indonesian: 'Apakah Anda tahu nomor telepon restoran itu?' }],
    relatedKanji: ['思', '口', '矢']
  },
  {
    id: 'k-n5-146', kanji: '覚', level: 'N5', meaningId: 'Mengingat, Menghafal, Sadar',
    onyomi: ['カク'], kunyomi: ['おぼ・える', 'さ・める'], primaryReading: 'おぼえる',
    cleanOnyomi: 'カク', cleanKunyomi: 'おぼえる、さめる',
    strokeCount: 12, radical: '見', radicalName: 'Miru (Melihat)',
    strokeOrderGuide: ['1-5. Tiga titik dan atap seperti 学 di atas', '6-12. Melihat (見) di bawah'],
    examples: [
      { word: '覚える', reading: 'おぼえる (Oboeru)', meaningId: 'Mengingat / Menghafal' },
      { word: '目が覚める', reading: 'めがさめる (Me ga sameru)', meaningId: 'Tersadar / Terbangun' },
      { word: '感覚', reading: 'かんかく (Kankaku)', meaningId: 'Indra / Sensasi' }
    ],
    sentences: [{ japanese: '新しい言葉を毎日十個覚えます。', furigana: 'あたらしい ことば を まいにち じゅっこ おぼえます。', romaji: 'Atarashii kotoba o mainichi jukko oboemasu.', indonesian: 'Setiap hari saya menghafal sepuluh kosakata baru.' }],
    relatedKanji: ['忘', '見', '学']
  },
  {
    id: 'k-n5-147', kanji: '忘', level: 'N5', meaningId: 'Lupa',
    onyomi: ['ボウ'], kunyomi: ['わす・れる'], primaryReading: 'わすれる',
    cleanOnyomi: 'ボウ', cleanKunyomi: 'わすれる',
    strokeCount: 7, radical: '心', radicalName: 'Kokoro (Hati)',
    strokeOrderGuide: ['1-3. Hilang (亡) di atas', '4-7. Hati (心) di bawah'],
    examples: [
      { word: '忘れる', reading: 'わすれる (Wasureru)', meaningId: 'Melupakan' },
      { word: '忘れ物', reading: 'わすれもの (Wasuremono)', meaningId: 'Barang tertinggal' },
      { word: '忘年会', reading: 'ぼうねんかい (Bounenkai)', meaningId: 'Pesta tutup tahun kerja Jepang' }
    ],
    sentences: [{ japanese: '電車に傘を忘れてしまいました。', furigana: 'でんしゃ に かさ を わすれて しまいました。', romaji: 'Densha ni kasa o wasurete shimaimashita.', indonesian: 'Saya tidak sengaja melupakan payung di kereta.' }],
    relatedKanji: ['覚', '心', '忙']
  },
  {
    id: 'k-n5-148', kanji: '教', level: 'N5', meaningId: 'Mengajar, Memberi tahu, Ajaran',
    onyomi: ['キョウ'], kunyomi: ['おし・える', 'おそ・わる'], primaryReading: 'おしえる',
    cleanOnyomi: 'キョウ', cleanKunyomi: 'おしえる、おそわる',
    strokeCount: 11, radical: '攴', radicalName: 'Bokuzukuri (Pukul/Ketuk)',
    strokeOrderGuide: ['1-7. Anak berbakti (孝) di kiri', '8-11. Radikal tangan pengarah (攵) di kanan'],
    examples: [
      { word: '教える', reading: 'おしえる (Oshieru)', meaningId: 'Mengajar / Memberi tahu' },
      { word: '教室', reading: 'きょうしつ (Kyoushitsu)', meaningId: 'Ruang kelas' },
      { word: '教科書', reading: 'きょうかしょ (Kyoukasho)', meaningId: 'Buku pelajaran' }
    ],
    sentences: [{ japanese: '先生が丁寧に漢字の書き方を教えてくれます。', furigana: 'せんせい が ていねい に かんじ の かきかた を おしえて くれます。', romaji: 'Sensei ga teinei ni kanji no kakikata o oshiete kuremasu.', indonesian: 'Guru dengan sabar mengajari kami cara menulis kanji.' }],
    relatedKanji: ['習', '学', '室']
  },
  {
    id: 'k-n5-149', kanji: '習', level: 'N5', meaningId: 'Belajar, Berlatih, Kebiasaan',
    onyomi: ['シュウ'], kunyomi: ['なら・う'], primaryReading: 'ならう',
    cleanOnyomi: 'シュウ', cleanKunyomi: 'ならう',
    strokeCount: 11, radical: '羽', radicalName: 'Hane (Sayap)',
    strokeOrderGuide: ['1-6. Dua sayap (羽) di atas', '7-11. Putih (白) di bawah'],
    examples: [
      { word: '習う', reading: 'ならう (Narau)', meaningId: 'Belajar (Dari guru/orang)' },
      { word: '練習', reading: 'れんしゅう (Renshuu)', meaningId: 'Latihan' },
      { word: '復習', reading: 'ふくしゅう (Fukushuu)', meaningId: 'Mengulang pelajaran' }
    ],
    sentences: [{ japanese: '私は日本人の先生に日本語を習っています。', furigana: 'わたし は にほんじん の せんせい に にほんご を ならって います。', romaji: 'Watashi wa nihonjin no sensei ni nihongo o naratte imasu.', indonesian: 'Saya sedang belajar bahasa Jepang dari guru orang Jepang.' }],
    relatedKanji: ['教', '学', '練']
  },
  {
    id: 'k-n5-150', kanji: '洗', level: 'N5', meaningId: 'Mencuci',
    onyomi: ['セン'], kunyomi: ['あら・う'], primaryReading: 'あらう',
    cleanOnyomi: 'セン', cleanKunyomi: 'あらう',
    strokeCount: 9, radical: '水', radicalName: 'Sanzui (Air)',
    strokeOrderGuide: ['1-3. Tiga titik air (氵) di kiri', '4-9. Sebelum/duluan (先) di kanan'],
    examples: [
      { word: '洗う', reading: 'あらう (Arau)', meaningId: 'Mencuci' },
      { word: 'お手洗い', reading: 'おてあらい (Otearai)', meaningId: 'Toilet / Kamar kecil' },
      { word: '洗濯', reading: 'せんたく (Sentaku)', meaningId: 'Mencuci pakaian' }
    ],
    sentences: [{ japanese: 'ご飯を食べる前に手を洗います。', furigana: 'ごはん を たべる まえ に て を あらいます。', romaji: 'Gohan o taberu mae ni te o araimasu.', indonesian: 'Sebelum makan saya mencuci tangan.' }],
    relatedKanji: ['水', '手', '先']
  },
  {
    id: 'k-n5-151', kanji: '着', level: 'N5', meaningId: 'Memakai (Baju), Tiba',
    onyomi: ['チャク'], kunyomi: ['き・る', 'つ・く'], primaryReading: 'きる',
    cleanOnyomi: 'チャク', cleanKunyomi: 'きる、つく',
    strokeCount: 12, radical: '目', radicalName: 'Me (Mata)',
    strokeOrderGuide: ['1-7. Domba miring atas', '8-12. Mata (目) di bawah'],
    examples: [
      { word: '着る', reading: 'きる (Kiru)', meaningId: 'Memakai pakaian (Atasan)' },
      { word: '着く', reading: 'つく (Tsuku)', meaningId: 'Tiba / Sampai' },
      { word: '到着', reading: 'とうちゃく (Touchaku)', meaningId: 'Kedatangan' }
    ],
    sentences: [{ japanese: '飛行機は午後三時に成田空港に着きます。', furigana: 'ひこうき は ごご さんじ に なりたくうこう に つきます。', romaji: 'Hikouki wa gogo sanji ni Narita kuukou ni tsukimasu.', indonesian: 'Pesawat tiba di Bandara Narita pukul tiga sore.' }],
    relatedKanji: ['脱', '服', '目']
  },
  {
    id: 'k-n5-152', kanji: '脱', level: 'N5', meaningId: 'Melepas (Baju/Sepatu)',
    onyomi: ['ダツ'], kunyomi: ['ぬ・ぐ', 'ぬ・げる'], primaryReading: 'ぬぐ',
    cleanOnyomi: 'ダツ', cleanKunyomi: 'ぬぐ、ぬげる',
    strokeCount: 11, radical: '肉', radicalName: 'Nikuzuki (Tubuh)',
    strokeOrderGuide: ['1-4. Bulan/tubuh (月) di kiri', '5-11. Menukar/suka (兌) di kanan'],
    examples: [
      { word: '脱ぐ', reading: 'ぬぐ (Nugu)', meaningId: 'Melepas pakaian/sepatu' },
      { word: '脱衣所', reading: 'だついじょ (Datsuijo)', meaningId: 'Ruang ganti pakaian (Pemandian/Kaigo)' }
    ],
    sentences: [{ japanese: '日本の家に入る時は靴を脱ぎます。', furigana: 'にほん の いえ に はいる とき は くつ を ぬぎます。', romaji: 'Nihon no ie ni hairu toki wa kutsu o nugimasu.', indonesian: 'Saat masuk ke rumah di Jepang, kita melepas sepatu.' }],
    relatedKanji: ['着', '入', '靴']
  },
  {
    id: 'k-n5-153', kanji: '開', level: 'N5', meaningId: 'Membuka, Terbuka',
    onyomi: ['カイ'], kunyomi: ['あ・ける', 'あ・く', 'ひら・く'], primaryReading: 'あける',
    cleanOnyomi: 'カイ', cleanKunyomi: 'あける、あく、ひらく',
    strokeCount: 12, radical: '門', radicalName: 'Mongamae (Gerbang)',
    strokeOrderGuide: ['1-8. Gerbang (門) di luar', '9-12. Dua garis horizontal dan dua vertikal di dalam'],
    examples: [
      { word: '開ける', reading: 'あける (Akeru)', meaningId: 'Membuka' },
      { word: '開く', reading: 'あく (Aku)', meaningId: 'Terbuka' },
      { word: '開始', reading: 'かいし (Kaishi)', meaningId: 'Mulai / Pembukaan' }
    ],
    sentences: [{ japanese: '暑いので窓を開けてもいいですか。', furigana: 'あつい ので まど を あけて も いい です か。', romaji: 'Atsui node mado o akete mo ii desu ka.', indonesian: 'Karena panas, bolehkah saya membuka jendela?' }],
    relatedKanji: ['閉', '門', '間']
  },
  {
    id: 'k-n5-154', kanji: '閉', level: 'N5', meaningId: 'Menutup, Tertutup',
    onyomi: ['ヘイ'], kunyomi: ['し・める', 'し・まる', 'と・じる'], primaryReading: 'しめる',
    cleanOnyomi: 'ヘイ', cleanKunyomi: 'しめる、しまる、とじる',
    strokeCount: 11, radical: '門', radicalName: 'Mongamae (Gerbang)',
    strokeOrderGuide: ['1-8. Gerbang (門) di luar', '9-11. Komponen bakat/kunci (才) di dalam'],
    examples: [
      { word: '閉める', reading: 'しめる (Shimeru)', meaningId: 'Menutup (Pintu/jendela)' },
      { word: '閉まる', reading: 'しまる (Shimaru)', meaningId: 'Tertutup' },
      { word: '閉店', reading: 'へいてん (Heiten)', meaningId: 'Tutup toko' }
    ],
    sentences: [{ japanese: '部屋を出る時はドアを閉めてください。', furigana: 'へや を でる とき は ドア を しめて ください。', romaji: 'Heya o deru toki wa doa o shimete kudasai.', indonesian: 'Saat keluar ruangan tolong tutup pintunya.' }],
    relatedKanji: ['開', '門', '店']
  },
  {
    id: 'k-n5-155', kanji: '始', level: 'N5', meaningId: 'Mulai, Memulai',
    onyomi: ['シ'], kunyomi: ['はじ・める', 'はじ・まる'], primaryReading: 'はじめる',
    cleanOnyomi: 'シ', cleanKunyomi: 'はじめる、はじまる',
    strokeCount: 8, radical: '女', radicalName: 'Onnahen (Wanita)',
    strokeOrderGuide: ['1-3. Wanita (女) di kiri', '4-8. Panggung/platform (台) di kanan'],
    examples: [
      { word: '始める', reading: 'はじめる (Hajimeru)', meaningId: 'Memulai' },
      { word: '始まる', reading: 'はじまる (Hajimaru)', meaningId: 'Dimulai' },
      { word: '開始', reading: 'かいし (Kaishi)', meaningId: 'Permulaan / Start' }
    ],
    sentences: [{ japanese: '九時から日本語のテストが始まります。', furigana: 'くじ から にほんご の テスト が はじまります。', romaji: 'Kuji kara nihongo no tesuto ga hajimarimasu.', indonesian: 'Ujian bahasa Jepang dimulai pukul sembilan.' }],
    relatedKanji: ['終', '女', '台']
  },
  {
    id: 'k-n5-156', kanji: '終', level: 'N5', meaningId: 'Selesai, Berakhir',
    onyomi: ['シュウ'], kunyomi: ['お・わる', 'お・える'], primaryReading: 'おわる',
    cleanOnyomi: 'シュウ', cleanKunyomi: 'おわる、おえる',
    strokeCount: 11, radical: '糸', radicalName: 'Itohen (Benang)',
    strokeOrderGuide: ['1-6. Radikal benang (糸) di kiri', '7-11. Musim dingin (冬) di kanan'],
    examples: [
      { word: '終わる', reading: 'おわる (Owaru)', meaningId: 'Selesai / Berakhir' },
      { word: '終電', reading: 'しゅうでん (Shuuden)', meaningId: 'Kereta terakhir' },
      { word: '終了', reading: 'しゅうりょう (Shuuryou)', meaningId: 'Selesai / Berakhir (Formal)' }
    ],
    sentences: [{ japanese: '今日の仕事は五時に終わります。', furigana: 'きょう の しごと は ごじ に おわります。', romaji: 'Kyou no shigoto wa goji ni owarimasu.', indonesian: 'Pekerjaan hari ini selesai pada pukul lima.' }],
    relatedKanji: ['始', '冬', '電']
  },
  {
    id: 'k-n5-157', kanji: '貸', level: 'N5', meaningId: 'Meminjamkan, Menyewakan',
    onyomi: ['タイ'], kunyomi: ['か・す'], primaryReading: 'かす',
    cleanOnyomi: 'タイ', cleanKunyomi: 'かす',
    strokeCount: 12, radical: '貝', radicalName: 'Kai (Kerang/Uang)',
    strokeOrderGuide: ['1-5. Pengganti/generasi (代) di atas', '6-12. Kerang (貝) di bawah'],
    examples: [
      { word: '貸す', reading: 'かす (Kasu)', meaningId: 'Meminjamkan' },
      { word: '貸し出し', reading: 'かしだし (Kashidashi)', meaningId: 'Peminjaman (Perpustakaan)' },
      { word: '賃貸', reading: 'ちんたい (Chintai)', meaningId: 'Sewa properti' }
    ],
    sentences: [{ japanese: 'ペンを忘れたので一本貸してください。', furigana: 'ペン を わすれた ので いっぽん かして ください。', romaji: 'Pen o wasureta node ippon kashite kudasai.', indonesian: 'Karena lupa membawa pena, tolong pinjamkan satu batang.' }],
    relatedKanji: ['借', '貝', '代']
  },
  {
    id: 'k-n5-158', kanji: '借', level: 'N5', meaningId: 'Meminjam, Menyewa',
    onyomi: ['シャク'], kunyomi: ['か・りる'], primaryReading: 'かりる',
    cleanOnyomi: 'シャク', cleanKunyomi: 'かりる',
    strokeCount: 10, radical: '人', radicalName: 'Ninben (Orang)',
    strokeOrderGuide: ['1-2. Radikal orang (亻) di kiri', '3-10. Dahulu (昔) di kanan'],
    examples: [
      { word: '借りる', reading: 'かりる (Kariru)', meaningId: 'Meminjam' },
      { word: '借金', reading: 'しゃっきん (Shakkin)', meaningId: 'Hutang uang' }
    ],
    sentences: [{ japanese: '図書館で本を三冊借りました。', furigana: 'としょかん で ほん を さんさつ かりました。', romaji: 'Toshokan de hon o sansatsu karimashita.', indonesian: 'Saya meminjam tiga buku di perpustakaan.' }],
    relatedKanji: ['貸', '返', '本']
  },
  {
    id: 'k-n5-159', kanji: '返', level: 'N5', meaningId: 'Mengembalikan, Membalas',
    onyomi: ['ヘン'], kunyomi: ['かえ・す', 'かえ・る'], primaryReading: 'かえす',
    cleanOnyomi: 'ヘン', cleanKunyomi: 'かえす、かえる',
    strokeCount: 7, radical: '⻌', radicalName: 'Shinnyou (Jalan)',
    strokeOrderGuide: ['1-4. Berlawanan/balik (反) di kanan atas', '5-7. Radikal jalan (⻌) di kiri bawah'],
    examples: [
      { word: '返す', reading: 'かえす (Kaesu)', meaningId: 'Mengembalikan' },
      { word: '返事', reading: 'へんじ (Henji)', meaningId: 'Balasan / Jawaban' },
      { word: '返信', reading: 'へんしん (Henshin)', meaningId: 'Balasan pesan / Email' }
    ],
    sentences: [{ japanese: '借りた本は来週までに返します。', furigana: 'かりた ほん は らいしゅう まで に かえします。', romaji: 'Karita hon wa raishuu made ni kaeshimasu.', indonesian: 'Buku yang saya pinjam akan dikembalikan paling lambat minggu depan.' }],
    relatedKanji: ['借', '帰', '事']
  },
  {
    id: 'k-n5-160', kanji: '送', level: 'N5', meaningId: 'Mengirim, Mengantar',
    onyomi: ['ソウ'], kunyomi: ['おく・る'], primaryReading: 'おくる',
    cleanOnyomi: 'ソウ', cleanKunyomi: 'おくる',
    strokeCount: 9, radical: '⻌', radicalName: 'Shinnyou (Jalan)',
    strokeOrderGuide: ['1-6. Komponen api/memberi di kanan atas', '7-9. Radikal jalan (⻌) di kiri bawah'],
    examples: [
      { word: '送る', reading: 'おくる (Okuru)', meaningId: 'Mengirim / Mengantar' },
      { word: '送料', reading: 'そうりょう (Souryou)', meaningId: 'Ongkos kirim' },
      { word: '送信', reading: 'そうしん (Soushin)', meaningId: 'Mengirim data/pesan' }
    ],
    sentences: [{ japanese: '家族に日本の写真とメールを送りました。', furigana: 'かぞく に にほん の しゃしん と メール を おくりました。', romaji: 'Kazoku ni Nihon no shashin to meeru o okurimashita.', indonesian: 'Saya mengirim foto Jepang dan email kepada keluarga.' }],
    relatedKanji: ['届', '配', '写']
  },
  {
    id: 'k-n5-161', kanji: '届', level: 'N5', meaningId: 'Sampai, Terkirim, Melapor resmi',
    onyomi: ['トドケ'], kunyomi: ['とど・く', 'とど・ける'], primaryReading: 'とどく',
    cleanOnyomi: 'トドケ', cleanKunyomi: 'とどく、とどける',
    strokeCount: 8, radical: '尸', radicalName: 'Shikabane (Atap/Tubuh)',
    strokeOrderGuide: ['1-3. Atap尸', '4-8. Komponen alasan/batang (由) di bawah'],
    examples: [
      { word: '届く', reading: 'とどく (Todoku)', meaningId: 'Tiba / Sampai (Paket/surat)' },
      { word: '届ける', reading: 'とどける (Todokeru)', meaningId: 'Mengantarkan / Menyerahkan laporan' },
      { word: '届け出', reading: 'とどけで (Todokede)', meaningId: 'Pemberitahuan resmi' }
    ],
    sentences: [{ japanese: '国のお母さんから荷物が届きました。', furigana: 'くに の おかあさん から にもつ が とどきました。', romaji: 'Kuni no okaasan kara nimotsu ga todokimashita.', indonesian: 'Paket dari ibu di tanah air telah sampai.' }],
    relatedKanji: ['送', '配', '達']
  },
  {
    id: 'k-n5-162', kanji: '渡', level: 'N5', meaningId: 'Menyeberang, Menyerahkan',
    onyomi: ['ト'], kunyomi: ['わた・る', 'わた・す'], primaryReading: 'わたる',
    cleanOnyomi: 'ト', cleanKunyomi: 'わたる、わたす',
    strokeCount: 12, radical: '水', radicalName: 'Sanzui (Air)',
    strokeOrderGuide: ['1-3. Tiga titik air (氵) di kiri', '4-12. Derajat/melewati (度) di kanan'],
    examples: [
      { word: '渡る', reading: 'わたる (Wataru)', meaningId: 'Menyeberang (Jalan/jembatan)' },
      { word: '渡す', reading: 'わたす (Watasu)', meaningId: 'Menyerahkan' },
      { word: '手渡し', reading: 'てわたし (Tewatashi)', meaningId: 'Serah terima langsung' }
    ],
    sentences: [{ japanese: '橋を渡って右へ曲がってください。', furigana: 'はし を わたって みぎ へ まがって ください。', romaji: 'Hashi o watatte migi e magatte kudasai.', indonesian: 'Setelah menyeberang jembatan, tolong belok ke kanan.' }],
    relatedKanji: ['橋', '道', '手']
  },
  {
    id: 'k-n5-163', kanji: '払', level: 'N5', meaningId: 'Membayar, Membersihkan',
    onyomi: ['フツ'], kunyomi: ['はら・う'], primaryReading: 'はらう',
    cleanOnyomi: 'フツ', cleanKunyomi: 'はらう',
    strokeCount: 5, radical: '手', radicalName: 'Tehen (Tangan)',
    strokeOrderGuide: ['1-3. Radikal tangan (扌) di kiri', '4-5. Komponen siku (ム) di kanan'],
    examples: [
      { word: '払う', reading: 'はらう (Harau)', meaningId: 'Membayar' },
      { word: '支払い', reading: 'しはらい (Shiharai)', meaningId: 'Pembayaran' },
      { word: '前払い', reading: 'まえばらい (Maebarai)', meaningId: 'Bayar di muka / Prabayar' }
    ],
    sentences: [{ japanese: 'レジでクレジットカードで払いました。', furigana: 'レジ で クレジットカード で はらいました。', romaji: 'Reji de kurejitto kaado de haraimashita.', indonesian: 'Saya membayar dengan kartu kredit di kasir.' }],
    relatedKanji: ['買', '店', '円']
  },
  {
    id: 'k-n5-164', kanji: '切', level: 'N5', meaningId: 'Memotong, Penting, Ramah',
    onyomi: ['セツ', 'サイ'], kunyomi: ['き・る', 'き・れる'], primaryReading: 'きる',
    cleanOnyomi: 'セツ、サイ', cleanKunyomi: 'きる、きれる',
    strokeCount: 4, radical: '刀', radicalName: 'Katana (Pedang)',
    strokeOrderGuide: ['1-2. Angka tujuh (七) di kiri', '3-4. Pedang (刀) di kanan'],
    examples: [
      { word: '切る', reading: 'きる (Kiru)', meaningId: 'Memotong' },
      { word: '大切', reading: 'たいせつ (Taisetsu)', meaningId: 'Penting / Berharga' },
      { word: '切手', reading: 'きって (Kitte)', meaningId: 'Prangko' }
    ],
    sentences: [{ japanese: '包丁で野菜を小さく切ります。', furigana: 'ほうちょう で やさい を ちいさく きります。', romaji: 'Houchou de yasai o chiisaku kirimasu.', indonesian: 'Saya memotong sayuran kecil-kecil dengan pisau dapur.' }],
    relatedKanji: ['刀', '分', '手']
  },
  {
    id: 'k-n5-165', kanji: '貼', level: 'N5', meaningId: 'Menempelkan',
    onyomi: ['チョウ'], kunyomi: ['は・る'], primaryReading: 'はる',
    cleanOnyomi: 'チョウ', cleanKunyomi: 'はる',
    strokeCount: 12, radical: '貝', radicalName: 'Kaihen (Kerang)',
    strokeOrderGuide: ['1-7. Kerang (貝) di kiri', '8-12. Ramalan/menempati (占) di kanan'],
    examples: [
      { word: '貼る', reading: 'はる (Haru)', meaningId: 'Menempelkan (Stiker/prangko/koyo)' },
      { word: '貼り紙', reading: 'はりがみ (Harigami)', meaningId: 'Kertas pengumuman tempel' }
    ],
    sentences: [{ japanese: '封筒に八十四円の切手を貼ります。', furigana: 'ふうとう に はちじゅうよえん の きって を はります。', romaji: 'Fuutou ni hachijuuyoen no kitte o harimasu.', indonesian: 'Saya menempelkan prangko delapan puluh empat yen pada amplop.' }],
    relatedKanji: ['切', '紙', '送']
  },
  {
    id: 'k-n5-166', kanji: '押', level: 'N5', meaningId: 'Menekan, Mendorong, Mencap',
    onyomi: ['オウ'], kunyomi: ['お・す', 'お・さえる'], primaryReading: 'おす',
    cleanOnyomi: 'オウ', cleanKunyomi: 'おす、おさえる',
    strokeCount: 8, radical: '手', radicalName: 'Tehen (Tangan)',
    strokeOrderGuide: ['1-3. Radikal tangan (扌) di kiri', '4-8. Baju zirah/pertama (甲) di kanan'],
    examples: [
      { word: '押す', reading: 'おす (Osu)', meaningId: 'Menekan / Mendorong / Mencap' },
      { word: '押しボタン', reading: 'おしボタン (Oshibotan)', meaningId: 'Tombol tekan' },
      { word: '押入れ', reading: 'おしいれ (Oshiire)', meaningId: 'Lemari dinding ala Jepang' }
    ],
    sentences: [{ japanese: 'エレベーターの二階のボタンを押してください。', furigana: 'エレベーター の にかい の ボタン を おして ください。', romaji: 'Erebeetaa no nikai no botan o oshite kudasai.', indonesian: 'Tolong tekan tombol lantai dua pada lift.' }],
    relatedKanji: ['引', '手', '開']
  },
  {
    id: 'k-n5-167', kanji: '引', level: 'N5', meaningId: 'Menarik, Mengurangi',
    onyomi: ['イン'], kunyomi: ['ひ・く', 'ひ・ける'], primaryReading: 'ひく',
    cleanOnyomi: 'イン', cleanKunyomi: 'ひく、ひける',
    strokeCount: 4, radical: '弓', radicalName: 'Yumi (Busur)',
    strokeOrderGuide: ['1-3. Busur panah (弓) di kiri', '4. Garis vertikal tegak di kanan'],
    examples: [
      { word: '引く', reading: 'ひく (Hiku)', meaningId: 'Menarik / Mencari di kamus' },
      { word: '引っ越し', reading: 'ひっこし (Hikkoshi)', meaningId: 'Pindah rumah' },
      { word: '割引', reading: 'わりびき (Waribiki)', meaningId: 'Diskon / Potongan harga' }
    ],
    sentences: [{ japanese: '分からない漢字は辞書で引きます。', furigana: 'わからない かんじ は じしょ で ひきます。', romaji: 'Wakaranai kanji wa jisho de hikimasu.', indonesian: 'Kanji yang tidak saya mengerti saya cari di kamus.' }],
    relatedKanji: ['押', '弓', '書']
  },
  {
    id: 'k-n5-168', kanji: '取', level: 'N5', meaningId: 'Mengambil, Mendapatkan',
    onyomi: ['シュ'], kunyomi: ['と・る'], primaryReading: 'とる',
    cleanOnyomi: 'シュ', cleanKunyomi: 'とる',
    strokeCount: 8, radical: '又', radicalName: 'Mata (Tangan kanan)',
    strokeOrderGuide: ['1-6. Telinga (耳) di kiri', '7-8. Tangan kanan (又) di kanan'],
    examples: [
      { word: '取る', reading: 'とる (Toru)', meaningId: 'Mengambil / Meraih' },
      { word: '取り消し', reading: 'とりけし (Torikeshi)', meaningId: 'Pembatalan' },
      { word: '面接を取る', reading: 'めんせつをとる (Mensetsu o toru)', meaningId: 'Mengambil jadwal wawancara' }
    ],
    sentences: [{ japanese: 'テーブルの上の塩を取ってください。', furigana: 'テーブル の うえ の しお を とって ください。', romaji: 'Teeburu no ue no shio o totte kudasai.', indonesian: 'Tolong ambilkan garam di atas meja.' }],
    relatedKanji: ['置', '耳', '手']
  },
  {
    id: 'k-n5-169', kanji: '置', level: 'N5', meaningId: 'Meletakkan, Menaruh',
    onyomi: ['チ'], kunyomi: ['お・く'], primaryReading: 'おく',
    cleanOnyomi: 'チ', cleanKunyomi: 'おく',
    strokeCount: 13, radical: '网', radicalName: 'Amigashira (Jaring)',
    strokeOrderGuide: ['1-5. Jaring horizontal (罒) di atas', '6-13. Lurus (直) di bawah'],
    examples: [
      { word: '置く', reading: 'おく (Oku)', meaningId: 'Meletakkan / Menaruh' },
      { word: '位置', reading: 'いち (Ichi)', meaningId: 'Posisi / Letak' },
      { word: '物置', reading: 'ものおき (Monooki)', meaningId: 'Gudang penyimpanan' }
    ],
    sentences: [{ japanese: 'カバンはあそこの机の上に置いてください。', furigana: 'カバン は あそこ の つくえ の うえ に おいて ください。', romaji: 'Kaban wa asoko no tsukue no ue ni oite kudasai.', indonesian: 'Tolong letakkan tas di atas meja sebelah sana.' }],
    relatedKanji: ['取', '直', '物']
  },
  {
    id: 'k-n5-170', kanji: '写', level: 'N5', meaningId: 'Menyalin, Memotret',
    onyomi: ['シャ'], kunyomi: ['うつ・す', 'うつ・る'], primaryReading: 'うつす',
    cleanOnyomi: 'シャ', cleanKunyomi: 'うつす、うつる',
    strokeCount: 5, radical: '冖', radicalName: 'Wa-kanmuri (Tutup)',
    strokeOrderGuide: ['1-2. Tutup atas (冖)', '3. Garis horizontal pendek', '4. Garis siku berkait', '5. Horizontal panjang menembus'],
    examples: [
      { word: '写真', reading: 'しゃしん (Shashin)', meaningId: 'Foto' },
      { word: '写す', reading: 'うつす (Utsusu)', meaningId: 'Menyalin / Memotret' },
      { word: 'コピー機', reading: 'コピーき (Kopiiki)', meaningId: 'Mesin fotokopi' }
    ],
    sentences: [{ japanese: '富士山で綺麗な写真をたくさん撮りました。', furigana: 'ふじさん で きれい な しゃしん を たくさん とりました。', romaji: 'Fujisan de kirei na shashin o takusan torimashita.', indonesian: 'Di Gunung Fuji saya mengambil banyak foto yang indah.' }],
    relatedKanji: ['真', '書', '画']
  },
  {
    id: 'k-n5-171', kanji: '消', level: 'N5', meaningId: 'Mematikan, Menghapus, Padam',
    onyomi: ['ショウ'], kunyomi: ['き・える', 'け・す'], primaryReading: 'けす',
    cleanOnyomi: 'ショウ', cleanKunyomi: 'きえる、けす',
    strokeCount: 10, radical: '水', radicalName: 'Sanzui (Air)',
    strokeOrderGuide: ['1-3. Tiga titik air (氵) di kiri', '4-10. Menyerupai/bulan (肖) di kanan'],
    examples: [
      { word: '消す', reading: 'けす (Kesu)', meaningId: 'Mematikan / Menghapus' },
      { word: '消える', reading: 'きえる (Kieru)', meaningId: 'Padam / Menghilang' },
      { word: '消しゴム', reading: 'けしゴム (Keshigomu)', meaningId: 'Penghapus karet' }
    ],
    sentences: [{ japanese: '寝る前に部屋の電気を消してください。', furigana: 'ねる まえ に へや の でんき を けして ください。', romaji: 'Neru mae ni heya no denki o keshite kudasai.', indonesian: 'Sebelum tidur tolong matikan lampu kamar.' }],
    relatedKanji: ['水', '火', '電']
  },
  {
    id: 'k-n5-172', kanji: '止', level: 'N5', meaningId: 'Berhenti, Menghentikan',
    onyomi: ['シ'], kunyomi: ['と・まる', 'と・める'], primaryReading: 'とまる',
    cleanOnyomi: 'シ', cleanKunyomi: 'とまる、とめる',
    strokeCount: 4, radical: '止', radicalName: 'Tomeru (Berhenti)',
    strokeOrderGuide: ['1. Vertikal tengah', '2. Horizontal pendek ke kanan', '3. Vertikal pendek kiri', '4. Garis dasar panjang'],
    examples: [
      { word: '止まる', reading: 'とまる (Tomaru)', meaningId: 'Berhenti' },
      { word: '止める', reading: 'とめる (Tomeru)', meaningId: 'Menghentikan' },
      { word: '禁止', reading: 'きんし (Kinshi)', meaningId: 'Larangan' }
    ],
    sentences: [{ japanese: '赤信号の前で車が止まりました。', furigana: 'あかしんごう の まえ で くるま が とまりました。', romaji: 'Akashingou no mae de kuruma ga tomarimashita.', indonesian: 'Mobil berhenti di depan lampu merah.' }],
    relatedKanji: ['正', '歩', '動']
  },
  {
    id: 'k-n5-173', kanji: '動', level: 'N5', meaningId: 'Bergerak, Menggerakkan',
    onyomi: ['ドウ'], kunyomi: ['うご・く', 'うご・かす'], primaryReading: 'うごく',
    cleanOnyomi: 'ドウ', cleanKunyomi: 'うごく、うごかす',
    strokeCount: 11, radical: '力', radicalName: 'Chikara (Tenaga)',
    strokeOrderGuide: ['1-9. Berat (重) di kiri', '10-11. Tenaga (力) di kanan'],
    examples: [
      { word: '動く', reading: 'うごく (Ugoku)', meaningId: 'Bergerak / Berfungsi' },
      { word: '動物', reading: 'どうぶつ (Doubutsu)', meaningId: 'Hewan / Binatang' },
      { word: '自動車', reading: 'じどうしゃ (Jidousha)', meaningId: 'Mobil' }
    ],
    sentences: [{ japanese: 'この機械は電気で動きます。', furigana: 'この きかい は でんき で うごきます。', romaji: 'Kono kikai wa denki de ugokimasu.', indonesian: 'Mesin ini bergerak menggunakan listrik.' }],
    relatedKanji: ['止', '重', '働']
  },
  {
    id: 'k-n5-174', kanji: '住', level: 'N5', meaningId: 'Tinggal, Menetap',
    onyomi: ['ジュウ'], kunyomi: ['す・む'], primaryReading: 'すむ',
    cleanOnyomi: 'ジュウ', cleanKunyomi: 'すむ',
    strokeCount: 7, radical: '人', radicalName: 'Ninben (Orang)',
    strokeOrderGuide: ['1-2. Radikal orang (亻) di kiri', '3-7. Tuan/utama (主) di kanan'],
    examples: [
      { word: '住む', reading: 'すむ (Sumu)', meaningId: 'Tinggal / Menetap' },
      { word: '住所', reading: 'じゅうしょ (Juusho)', meaningId: 'Alamat tempat tinggal' },
      { word: '住民', reading: 'じゅうみん (Juumin)', meaningId: 'Penduduk / Warga' }
    ],
    sentences: [{ japanese: '今は東京の寮に住んでいます。', furigana: 'いま は とうきょう の りょう に すんで います。', romaji: 'Ima wa Toukyou no ryou ni sunde imasu.', indonesian: 'Sekarang saya tinggal di asrama di Tokyo.' }],
    relatedKanji: ['家', '所', '人']
  },
  {
    id: 'k-n5-175', kanji: '遊', level: 'N5', meaningId: 'Bermain, Jalan-jalan',
    onyomi: ['ユウ'], kunyomi: ['あそ・ぶ'], primaryReading: 'あそぶ',
    cleanOnyomi: 'ユウ', cleanKunyomi: 'あそぶ',
    strokeCount: 12, radical: '⻌', radicalName: 'Shinnyou (Jalan)',
    strokeOrderGuide: ['1-4. Arah (方) dan atas', '5-9. Anak (子) di dalam', '10-12. Radikal jalan (⻌) di kiri bawah'],
    examples: [
      { word: '遊ぶ', reading: 'あそぶ (Asobu)', meaningId: 'Bermain / Jalan-jalan' },
      { word: '遊び', reading: 'あそび (Asobi)', meaningId: 'Permainan' },
      { word: '遊園地', reading: 'ゆうえんち (Yuuenchi)', meaningId: 'Taman hiburan' }
    ],
    sentences: [{ japanese: '今度の日曜日に私の家へ遊びに来てください。', furigana: 'こんど の にちようび に わたし の いえ へ あそび に きて ください。', romaji: 'Kondo no nichiyoubi ni watashi no ie e asobi ni kite kudasai.', indonesian: 'Hari Minggu nanti silakan datang bermain ke rumah saya.' }],
    relatedKanji: ['子', '園', '楽']
  },
  {
    id: 'k-n5-176', kanji: '歌', level: 'N5', meaningId: 'Lagu, Bernyanyi',
    onyomi: ['カ'], kunyomi: ['うた', 'うた・う'], primaryReading: 'うた',
    cleanOnyomi: 'カ', cleanKunyomi: 'うた、うたう',
    strokeCount: 14, radical: '欠', radicalName: 'Akubi (Menguap/Mulut)',
    strokeOrderGuide: ['1-10. Kakak/dapat ganda (哥) di kiri', '11-14. Menguap/suara (欠) di kanan'],
    examples: [
      { word: '歌', reading: 'うた (Uta)', meaningId: 'Lagu' },
      { word: '歌う', reading: 'うたう (Utau)', meaningId: 'Bernyanyi' },
      { word: '歌手', reading: 'かしゅ (Kashu)', meaningId: 'Penyanyi' }
    ],
    sentences: [{ japanese: '日本の有名な歌を覚えてカラオケで歌います。', furigana: 'にほん の ゆうめい な うた を おぼえて カラオケ で うたいます。', romaji: 'Nihon no yuumei na uta o oboete karaoke de utaimasu.', indonesian: 'Saya menghafal lagu terkenal Jepang dan menyanyikannya di karaoke.' }],
    relatedKanji: ['楽', '音', '声']
  },
  {
    id: 'k-n5-177', kanji: '泳', level: 'N5', meaningId: 'Berenang',
    onyomi: ['エイ'], kunyomi: ['およ・ぐ'], primaryReading: 'およぐ',
    cleanOnyomi: 'エイ', cleanKunyomi: 'およぐ',
    strokeCount: 8, radical: '水', radicalName: 'Sanzui (Air)',
    strokeOrderGuide: ['1-3. Tiga titik air (氵) di kiri', '4-8. Abadi (永) di kanan'],
    examples: [
      { word: '泳ぐ', reading: 'およぐ (Oyogu)', meaningId: 'Berenang' },
      { word: '水泳', reading: 'すいえい (Suiei)', meaningId: 'Olahraga renang' }
    ],
    sentences: [{ japanese: 'プールで五百メートル泳ぎました。', furigana: 'プール で ごひゃく メートル およぎました。', romaji: 'Puuru de gohyaku meetoru oyogimashita.', indonesian: 'Saya berenang lima ratus meter di kolam renang.' }],
    relatedKanji: ['水', '海', '池']
  },
  {
    id: 'k-n5-178', kanji: '飛', level: 'N5', meaningId: 'Terbang, Meloncat',
    onyomi: ['ヒ'], kunyomi: ['と・ぶ', 'と・ばす'], primaryReading: 'とぶ',
    cleanOnyomi: 'ヒ', cleanKunyomi: 'とぶ、とばす',
    strokeCount: 9, radical: '飛', radicalName: 'Tobu (Terbang)',
    strokeOrderGuide: ['1-3. Sayap atas', '4-6. Sayap kanan bawah', '7-9. Badan tengah berkaki'],
    examples: [
      { word: '飛ぶ', reading: 'とぶ (Tobu)', meaningId: 'Terbang' },
      { word: '飛行機', reading: 'ひこうき (Hikouki)', meaningId: 'Pesawat terbang' }
    ],
    sentences: [{ japanese: '鳥が空を高く飛んでいます。', furigana: 'とり が そら を たかく とんで います。', romaji: 'Tori ga sora o takaku tonde imasu.', indonesian: 'Burung sedang terbang tinggi di langit.' }],
    relatedKanji: ['鳥', '行', '空']
  },
  {
    id: 'k-n5-179', kanji: '笑', level: 'N5', meaningId: 'Tertawa, Tersenyum',
    onyomi: ['ショウ'], kunyomi: ['わら・う', 'え・む'], primaryReading: 'わらう',
    cleanOnyomi: 'ショウ', cleanKunyomi: 'わらう、えむ',
    strokeCount: 10, radical: '竹', radicalName: 'Take-kanmuri (Bambu)',
    strokeOrderGuide: ['1-6. Radikal bambu (𥫗) di atas', '7-10. Langit/muda (夭) di bawah'],
    examples: [
      { word: '笑う', reading: 'わらう (Warau)', meaningId: 'Tertawa' },
      { word: '笑顔', reading: 'えがお (Egao)', meaningId: 'Wajah tersenyum' },
      { word: '笑い声', reading: 'わらいごえ (Waraigoe)', meaningId: 'Suara tawa' }
    ],
    sentences: [{ japanese: 'いつも笑顔で挨拶すると気持ちがいいです。', furigana: 'いつも えがお で あいさつ する と きもち が いい です。', romaji: 'Itsumo egao de aisatsu suru to kimochi ga ii desu.', indonesian: 'Menyapa dengan wajah tersenyum selalu terasa menyenangkan.' }],
    relatedKanji: ['楽', '顔', '竹']
  },
  {
    id: 'k-n5-180', kanji: '好', level: 'N5', meaningId: 'Suka, Gemar, Baik',
    onyomi: ['コウ'], kunyomi: ['す・く', 'この・む'], primaryReading: 'すく',
    cleanOnyomi: 'コウ', cleanKunyomi: 'すく、このむ',
    strokeCount: 6, radical: '女', radicalName: 'Onnahen (Wanita)',
    strokeOrderGuide: ['1-3. Wanita (女) di kiri', '4-6. Anak (子) di kanan'],
    examples: [
      { word: '好き', reading: 'すき (Suki)', meaningId: 'Suka / Gemar' },
      { word: '大好き', reading: 'だいすき (Daisuki)', meaningId: 'Sangat suka' },
      { word: '好物', reading: 'こうぶつ (Koubutsu)', meaningId: 'Makanan kesukaan' }
    ],
    sentences: [{ japanese: '私はお寿司と天ぷらが大好きです。', furigana: 'わたし は おすし と てんぷら が だいすき です。', romaji: 'Watashi wa osushi to tenpura ga daisuki desu.', indonesian: 'Saya sangat menyukai sushi dan tempura.' }],
    relatedKanji: ['女', '子', '愛']
  },
  {
    id: 'k-n5-181', kanji: '愛', level: 'N5', meaningId: 'Cinta, Kasih sayang',
    onyomi: ['アイ'], kunyomi: [], primaryReading: 'あい',
    cleanOnyomi: 'アイ', cleanKunyomi: '',
    strokeCount: 13, radical: '心', radicalName: 'Kokoro (Hati)',
    strokeOrderGuide: ['1-4. Cakar atap (爫) di atas', '5-6. Tutup (冖)', '7-10. Hati (心)', '11-13. Kaki langkah (夂)'],
    examples: [
      { word: '愛', reading: 'あい (Ai)', meaningId: 'Cinta / Kasih' },
      { word: '愛情', reading: 'あいじょう (Aijou)', meaningId: 'Kasih sayang' },
      { word: '可愛い', reading: 'かわいい (Kawaii)', meaningId: 'Lucu / Imut / Manis' }
    ],
    sentences: [{ japanese: 'この子犬はとても可愛いですね。', furigana: 'この こいぬ は とても かわいい です ね。', romaji: 'Kono koinu wa totemo kawaii desu ne.', indonesian: 'Anak anjing ini sangat imut ya.' }],
    relatedKanji: ['好', '心', '友']
  },
  {
    id: 'k-n5-182', kanji: '願', level: 'N5', meaningId: 'Memohon, Berharap, Permintaan',
    onyomi: ['ガン'], kunyomi: ['ねが・う'], primaryReading: 'ねがう',
    cleanOnyomi: 'ガン', cleanKunyomi: 'ねがう',
    strokeCount: 19, radical: '頁', radicalName: 'Oogai (Halaman/Kepala)',
    strokeOrderGuide: ['1-10. Asal/lapangan (原) di kiri', '11-19. Kepala (頁) di kanan'],
    examples: [
      { word: 'お願いします', reading: 'おねがいします (Onegai shimasu)', meaningId: 'Tolong / Mohon bantuannya' },
      { word: '願う', reading: 'ねがう (Negau)', meaningId: 'Berharap / Memohon' },
      { word: '願い', reading: 'ねがい (Negai)', meaningId: 'Harapan / Doa' }
    ],
    sentences: [{ japanese: '初めまして。どうぞよろしくお願いします。', furigana: 'はじめまして。どうぞ よろしく おねがいします。', romaji: 'Hajimemashite. Douzo yoroshiku onegaishimasu.', indonesian: 'Perkenalkan. Mohon bimbingan dan kerja samanya.' }],
    relatedKanji: ['原', '好', '希']
  },
  {
    id: 'k-n5-183', kanji: '助', level: 'N5', meaningId: 'Menolong, Membantu',
    onyomi: ['ジョ'], kunyomi: ['たす・ける', 'たす・かる'], primaryReading: 'たすける',
    cleanOnyomi: 'ジョ', cleanKunyomi: 'たすける、たすかる',
    strokeCount: 7, radical: '力', radicalName: 'Chikara (Tenaga)',
    strokeOrderGuide: ['1-5. Meja alas (且) di kiri', '6-7. Tenaga (力) di kanan'],
    examples: [
      { word: '助ける', reading: 'たすける (Tasukeru)', meaningId: 'Menolong / Menyelamatkan' },
      { word: '助かる', reading: 'たすかる (Tasukaru)', meaningId: 'Terbantu / Tertolong' },
      { word: '介助', reading: 'かいじょ (Kaijo)', meaningId: 'Bantuan pendampingan (Kaigo)' }
    ],
    sentences: [{ japanese: '手伝ってくれて本当に助かりました。', furigana: 'てつだって くれて ほんとう に たすかりました。', romaji: 'Tetsudatte kurete hontou ni tasukarimashita.', indonesian: 'Saya sangat terbantu karena Anda sudah membantu.' }],
    relatedKanji: ['力', '介', '護']
  },
  {
    id: 'k-n5-184', kanji: '国', level: 'N5', meaningId: 'Negara, Tanah air',
    onyomi: ['コク'], kunyomi: ['くに'], primaryReading: 'くに',
    cleanOnyomi: 'コク', cleanKunyomi: 'くに',
    strokeCount: 8, radical: '囗', radicalName: 'Kunigamae (Batas negara)',
    strokeOrderGuide: ['1-2. Bingkai kotak luar', '3-7. Permata (玉) di dalam', '8. Garis penutup bawah'],
    examples: [
      { word: '国', reading: 'くに (Kuni)', meaningId: 'Negara' },
      { word: '外国', reading: 'がいこく (Gaikoku)', meaningId: 'Luar negeri' },
      { word: '国際', reading: 'こくさい (Kokusai)', meaningId: 'Internasional' }
    ],
    sentences: [{ japanese: '私の国は美しい島がたくさんあるインドネシアです。', furigana: 'わたし の くに は うつくしい しま が たくさん ある インドネシア です。', romaji: 'Watashi no kuni wa utsukushii shima ga takusan aru Indoneshia desu.', indonesian: 'Negara saya adalah Indonesia yang memiliki banyak pulau indah.' }],
    relatedKanji: ['外', '中', '王']
  },
  {
    id: 'k-n5-185', kanji: '京', level: 'N5', meaningId: 'Ibu kota',
    onyomi: ['キョウ', 'ケイ'], kunyomi: ['みやこ'], primaryReading: 'きょう',
    cleanOnyomi: 'キョウ、ケイ', cleanKunyomi: 'みやこ',
    strokeCount: 8, radical: '亠', radicalName: 'Nabebuta (Tutup)',
    strokeOrderGuide: ['1-2. Tutup atas (亠)', '3-5. Mulut (口)', '6-8. Kecil (小) di bawah'],
    examples: [
      { word: '東京', reading: 'とうきょう (Toukyou)', meaningId: 'Tokyo' },
      { word: '京都', reading: 'きょうと (Kyouto)', meaningId: 'Kyoto' }
    ],
    sentences: [{ japanese: '来月、東京から京都へ出張します。', furigana: 'らいげつ、とうきょう から きょうと へ しゅっちょう します。', romaji: 'Raigetsu, Toukyou kara Kyouto e shucchou shimasu.', indonesian: 'Bulan depan saya dinas dari Tokyo ke Kyoto.' }],
    relatedKanji: ['東', '都', '国']
  },
  {
    id: 'k-n5-186', kanji: '都', level: 'N5', meaningId: 'Metropolis, Ibu kota, Kabupaten/Kota',
    onyomi: ['ト', 'ツ'], kunyomi: ['みやこ'], primaryReading: 'と',
    cleanOnyomi: 'ト、ツ', cleanKunyomi: 'みやこ',
    strokeCount: 11, radical: '阝', radicalName: 'Oozato (Desa/Kota)',
    strokeOrderGuide: ['1-8. Orang (者) di kiri', '9-11. Radikal kota (阝) di kanan'],
    examples: [
      { word: '東京都', reading: 'とうきょうと (Toukyou-to)', meaningId: 'Metropolis Tokyo' },
      { word: '都合', reading: 'つごう (Tsugou)', meaningId: 'Kondisi / Kesempatan waktu' },
      { word: '都会', reading: 'とかい (Tokai)', meaningId: 'Kota besar' }
    ],
    sentences: [{ japanese: '京都は古いお寺が多くて素敵な街です。', furigana: 'きょうと は ふるい おてら が おおくて すてき な まち です。', romaji: 'Kyouto wa furui otera ga ookute suteki na machi desu.', indonesian: 'Kyoto adalah kota yang indah dengan banyak kuil tua.' }],
    relatedKanji: ['京', '市', '町']
  },
  {
    id: 'k-n5-187', kanji: '県', level: 'N5', meaningId: 'Prefektur (Provinsi di Jepang)',
    onyomi: ['ケン'], kunyomi: [], primaryReading: 'けん',
    cleanOnyomi: 'ケン', cleanKunyomi: '',
    strokeCount: 9, radical: '目', radicalName: 'Me (Mata)',
    strokeOrderGuide: ['1-5. Mata (目)', '6. Garis siku kiri bawah', '7-9. Kecil (小) di bawah'],
    examples: [
      { word: '県', reading: 'けん (Ken)', meaningId: 'Prefektur' },
      { word: '愛知県', reading: 'あいちけん (Aichi-ken)', meaningId: 'Prefektur Aichi' },
      { word: '県立', reading: 'けんりつ (Kenritsu)', meaningId: 'Milik pemerintah prefektur' }
    ],
    sentences: [{ japanese: '私は今、愛知県に住んでいます。', furigana: 'わたし は いま、あいちけん に すんで います。', romaji: 'Watashi wa ima, Aichiken ni sunde imasu.', indonesian: 'Saya sekarang tinggal di Prefektur Aichi.' }],
    relatedKanji: ['都', '市', '国']
  },
  {
    id: 'k-n5-188', kanji: '村', level: 'N5', meaningId: 'Desa, Pedesaan',
    onyomi: ['ソン'], kunyomi: ['むら'], primaryReading: 'むら',
    cleanOnyomi: 'ソン', cleanKunyomi: 'むら',
    strokeCount: 7, radical: '木', radicalName: 'Kihen (Pohon)',
    strokeOrderGuide: ['1-4. Pohon (木) di kiri', '5-7. Ukuran inci/tangan (寸) di kanan'],
    examples: [
      { word: '村', reading: 'むら (Mura)', meaningId: 'Desa' },
      { word: '村人', reading: 'むらびと (Murabito)', meaningId: 'Penduduk desa' },
      { word: '農村', reading: 'のうそん (Nouson)', meaningId: 'Desa pertanian' }
    ],
    sentences: [{ japanese: '祖父は静かな山の村に住んでいます。', furigana: 'そふ は しずか な やま の むら に すんで います。', romaji: 'Sofu wa shizuka na yama no mura ni sunde imasu.', indonesian: 'Kakek tinggal di desa pegunungan yang tenang.' }],
    relatedKanji: ['町', '市', '木']
  },
  {
    id: 'k-n5-189', kanji: '場', level: 'N5', meaningId: 'Tempat, Lokasi, Lapangan',
    onyomi: ['ジョウ'], kunyomi: ['ば'], primaryReading: 'ば',
    cleanOnyomi: 'ジョウ', cleanKunyomi: 'ば',
    strokeCount: 12, radical: '土', radicalName: 'Tsuchihen (Tanah)',
    strokeOrderGuide: ['1-3. Tanah (土) di kiri', '4-12. Terbit/tempat terang (昜) di kanan'],
    examples: [
      { word: '場所', reading: 'ばしょ (Basho)', meaningId: 'Tempat / Lokasi' },
      { word: '工場', reading: 'こうじょう (Koujou)', meaningId: 'Pabrik' },
      { word: '駐車場', reading: 'ちゅうしゃじょう (Chuushajou)', meaningId: 'Tempat parkir' }
    ],
    sentences: [{ japanese: '集合の場所と時間を教えてください。', furigana: 'しゅうごう の ばしょ と じかん を おしえて ください。', romaji: 'Shuugou no basho to jikan o oshiete kudasai.', indonesian: 'Tolong beri tahu lokasi dan waktu berkumpul.' }],
    relatedKanji: ['所', '土', '広']
  },
  {
    id: 'k-n5-190', kanji: '所', level: 'N5', meaningId: 'Tempat, Alamat, Bagian',
    onyomi: ['ショ'], kunyomi: ['ところ'], primaryReading: 'ところ',
    cleanOnyomi: 'ショ', cleanKunyomi: 'ところ',
    strokeCount: 8, radical: '戸', radicalName: 'To (Pintu)',
    strokeOrderGuide: ['1-4. Pintu (戸) di kiri', '5-8. Kapak (斤) di kanan'],
    examples: [
      { word: '所', reading: 'ところ (Tokoro)', meaningId: 'Tempat' },
      { word: '場所', reading: 'ばしょ (Basho)', meaningId: 'Lokasi / Tempat' },
      { word: '台所', reading: 'だいどころ (Daidokoro)', meaningId: 'Dapur' }
    ],
    sentences: [{ japanese: 'ここは景色がとても綺麗な所ですね。', furigana: 'ここ は けしき が とても きれい な ところ です ね。', romaji: 'Koko wa keshiki ga totemo kirei na tokoro desu ne.', indonesian: 'Di sini adalah tempat yang pemandangannya sangat indah ya.' }],
    relatedKanji: ['場', '住', '近']
  },
  {
    id: 'k-n5-191', kanji: '寺', level: 'N5', meaningId: 'Kuil Buddha',
    onyomi: ['ジ'], kunyomi: ['てら'], primaryReading: 'てら',
    cleanOnyomi: 'ジ', cleanKunyomi: 'てら',
    strokeCount: 6, radical: '寸', radicalName: 'Sun (Ukuran/Tangan)',
    strokeOrderGuide: ['1-3. Tanah (土) di atas', '4-6. Ukuran tangan (寸) di bawah'],
    examples: [
      { word: 'お寺', reading: 'おてら (Otera)', meaningId: 'Kuil Buddha' },
      { word: '金閣寺', reading: 'きんかくじ (Kinkakuji)', meaningId: 'Kuil Emas Kinkakuji' }
    ],
    sentences: [{ japanese: '京都で古いお寺を三つ見学しました。', furigana: 'きょうと で ふるい おてら を みっつ けんがく しました。', romaji: 'Kyouto de furui otera o mittsu kengaku shimashita.', indonesian: 'Di Kyoto saya mengunjungi dan mengamati tiga kuil tua.' }],
    relatedKanji: ['時', '持', '待']
  },
  {
    id: 'k-n5-192', kanji: '島', level: 'N5', meaningId: 'Pulau',
    onyomi: ['トウ'], kunyomi: ['しま'], primaryReading: 'しま',
    cleanOnyomi: 'トウ', cleanKunyomi: 'しま',
    strokeCount: 10, radical: '山', radicalName: 'Yama (Gunung)',
    strokeOrderGuide: ['1-7. Badan burung atas tanpa kaki', '8-10. Gunung (山) di bawah'],
    examples: [
      { word: '島', reading: 'しま (Shima)', meaningId: 'Pulau' },
      { word: '半島', reading: 'はんとう (Hantou)', meaningId: 'Semenanjung' },
      { word: '島国', reading: 'しまぐに (Shimaguni)', meaningId: 'Negara kepulauan' }
    ],
    sentences: [{ japanese: '日本とインドネシアはどちらも島国です。', furigana: 'にほん と インドネシア は どちら も しまぐに です。', romaji: 'Nihon to Indoneshia wa dochira mo shimaguni desu.', indonesian: 'Jepang dan Indonesia keduanya adalah negara kepulauan.' }],
    relatedKanji: ['山', '海', '国']
  },
  {
    id: 'k-n5-193', kanji: '橋', level: 'N5', meaningId: 'Jembatan',
    onyomi: ['キョウ'], kunyomi: ['はし'], primaryReading: 'はし',
    cleanOnyomi: 'キョウ', cleanKunyomi: 'はし',
    strokeCount: 16, radical: '木', radicalName: 'Kihen (Pohon)',
    strokeOrderGuide: ['1-4. Pohon (木) di kiri', '5-16. Tinggi/melengkung (喬) di kanan'],
    examples: [
      { word: '橋', reading: 'はし (Hashi)', meaningId: 'Jembatan' },
      { word: '歩道橋', reading: 'ほどうきょう (Hodoukyou)', meaningId: 'Jembatan penyeberangan' }
    ],
    sentences: [{ japanese: 'あの長い橋を渡ると駅に着きます。', furigana: 'あの ながい はし を わたる と えき に つきます。', romaji: 'Ano nagai hashi o wataru to eki ni tsukimasu.', indonesian: 'Jika menyeberangi jembatan panjang itu akan sampai di stasiun.' }],
    relatedKanji: ['渡', '木', '川']
  },
  {
    id: 'k-n5-194', kanji: '北', level: 'N5', meaningId: 'Utara',
    onyomi: ['ホク'], kunyomi: ['きた'], primaryReading: 'きた',
    cleanOnyomi: 'ホク', cleanKunyomi: 'きた',
    strokeCount: 5, radical: '匕', radicalName: 'Hi (Sendok)',
    strokeOrderGuide: ['1. Vertikal kiri', '2. Horizontal kiri', '3. Naik miring kiri', '4. Sapuan kanan', '5. Vertikal lengkung kanan'],
    examples: [
      { word: '北', reading: 'きた (Kita)', meaningId: 'Utara' },
      { word: '北口', reading: 'きたぐち (Kitaguchi)', meaningId: 'Pintu keluar utara' },
      { word: '北海道', reading: 'ほっかいどう (Hokkaidou)', meaningId: 'Hokkaido (Pulau utara Jepang)' }
    ],
    sentences: [{ japanese: '改札を出て北口で待ち合わせしましょう。', furigana: 'かいさつ を でて きたぐち で まちあわせ しましょう。', romaji: 'Kaisatsu o dete kitaguchi de machiawase shimashou.', indonesian: 'Keluar pintu tiket, ayo bertemu di pintu utara.' }],
    relatedKanji: ['南', '東', '西']
  },
  {
    id: 'k-n5-195', kanji: '南', level: 'N5', meaningId: 'Selatan',
    onyomi: ['ナン'], kunyomi: ['みなみ'], primaryReading: 'みなみ',
    cleanOnyomi: 'ナン', cleanKunyomi: 'みなみ',
    strokeCount: 9, radical: '十', radicalName: 'Juu (Sepuluh)',
    strokeOrderGuide: ['1-2. Sepuluh (十) di atas', '3-4. Bingkai kotak luar', '5-6. Titik dalam', '7-9. Garis palang dalam (干)'],
    examples: [
      { word: '南', reading: 'みなみ (Minami)', meaningId: 'Selatan' },
      { word: '東南アジア', reading: 'とうなんアジア (Tounan Ajia)', meaningId: 'Asia Tenggara' },
      { word: '南口', reading: 'みなみぐち (Minamiguchi)', meaningId: 'Pintu selatan' }
    ],
    sentences: [{ japanese: 'インドネシアは東南アジアにあります。', furigana: 'インドネシア は とうなんアジア に あります。', romaji: 'Indoneshia wa Tounan Ajia ni arimasu.', indonesian: 'Indonesia terletak di Asia Tenggara.' }],
    relatedKanji: ['北', '東', '西']
  },
  {
    id: 'k-n5-196', kanji: '東', level: 'N5', meaningId: 'Timur',
    onyomi: ['トウ'], kunyomi: ['ひがし'], primaryReading: 'ひがし',
    cleanOnyomi: 'トウ', cleanKunyomi: 'ひがし',
    strokeCount: 8, radical: '木', radicalName: 'Ki (Pohon)',
    strokeOrderGuide: ['1. Horizontal atas', '2-5. Matahari (日) di tengah', '6. Vertikal tengah menembus', '7-8. Kaki kiri & kanan bawah'],
    examples: [
      { word: '東', reading: 'ひがし (Higashi)', meaningId: 'Timur' },
      { word: '東京', reading: 'とうきょう (Toukyou)', meaningId: 'Tokyo (Ibu kota timur)' },
      { word: '東口', reading: 'ひがしぐち (Higashiguchi)', meaningId: 'Pintu timur' }
    ],
    sentences: [{ japanese: '太陽は東から昇ります。', furigana: 'たいよう は ひがし から のぼります。', romaji: 'Taiyou wa higashi kara noborimasu.', indonesian: 'Matahari terbit dari arah timur.' }],
    relatedKanji: ['西', '南', '北']
  },
  {
    id: 'k-n5-197', kanji: '西', level: 'N5', meaningId: 'Barat',
    onyomi: ['セイ', 'サイ'], kunyomi: ['にし'], primaryReading: 'にし',
    cleanOnyomi: 'セイ、サイ', cleanKunyomi: 'にし',
    strokeCount: 6, radical: '襾', radicalName: 'Nishi (Barat)',
    strokeOrderGuide: ['1. Horizontal atas', '2-3. Kotak persegi lebar', '4-5. Dua kaki dalam (儿)', '6. Garis penutup bawah'],
    examples: [
      { word: '西', reading: 'にし (Nishi)', meaningId: 'Barat' },
      { word: '西口', reading: 'にしぐち (Nishiguchi)', meaningId: 'Pintu barat' },
      { word: '関西', reading: 'かんさい (Kansai)', meaningId: 'Wilayah Kansai (Osaka-Kyoto)' }
    ],
    sentences: [{ japanese: '関西の大阪や京都へ旅行したいです。', furigana: 'かんさい の おおさか や きょうと へ りょこう したい です。', romaji: 'Kansai no Oosaka ya Kyouto e ryokou shitai desu.', indonesian: 'Saya ingin berwisata ke Osaka dan Kyoto di wilayah Kansai.' }],
    relatedKanji: ['東', '南', '北']
  },
  {
    id: 'k-n5-198', kanji: '外', level: 'N5', meaningId: 'Luar, Asing',
    onyomi: ['ガイ', 'ゲ'], kunyomi: ['そと', 'ほか', 'はず・す'], primaryReading: 'そと',
    cleanOnyomi: 'ガイ、ゲ', cleanKunyomi: 'そと、ほか、はずす',
    strokeCount: 5, radical: '夕', radicalName: 'Yuube (Petang)',
    strokeOrderGuide: ['1-3. Petang (夕) di kiri', '4-5. Ramalan (卜) di kanan'],
    examples: [
      { word: '外', reading: 'そと (Soto)', meaningId: 'Luar' },
      { word: '外国人', reading: 'がいこくじん (Gaikokujin)', meaningId: 'Orang asing / WNA' },
      { word: '外出', reading: 'がいしゅつ (Gaishutsu)', meaningId: 'Pergi keluar' }
    ],
    sentences: [{ japanese: '今日は天気がいいので外で食べましょう。', furigana: 'きょう は てんき が いい ので そと で たべましょう。', romaji: 'Kyou wa tenki ga ii node soto de tabemashou.', indonesian: 'Karena hari ini cuacanya cerah, ayo makan di luar.' }],
    relatedKanji: ['中', '内', '国']
  },
  {
    id: 'k-n5-199', kanji: '米', level: 'N5', meaningId: 'Beras, Amerika',
    onyomi: ['ベイ', 'マイ'], kunyomi: ['こめ'], primaryReading: 'こめ',
    cleanOnyomi: 'ベイ、マイ', cleanKunyomi: 'こめ',
    strokeCount: 6, radical: '米', radicalName: 'Kome (Beras)',
    strokeOrderGuide: ['1. Titik kiri atas', '2. Sapuan kanan atas', '3. Horizontal tengah', '4. Vertikal tengah', '5. Sapuan miring kiri bawah', '6. Sapuan kanan bawah'],
    examples: [
      { word: 'お米', reading: 'おこめ (Okome)', meaningId: 'Beras' },
      { word: '米国', reading: 'べいこく (Beikoku)', meaningId: 'Amerika Serikat' },
      { word: '玄米', reading: 'げんまい (Genmai)', meaningId: 'Beras merah / pecah kulit' }
    ],
    sentences: [{ japanese: '日本のお米はとても美味しくて人気があります。', furigana: 'にほん の おこめ は とても おいしくて にんき が あります。', romaji: 'Nihon no okome wa totemo oishikute ninki ga arimasu.', indonesian: 'Beras Jepang sangat lezat dan populer.' }],
    relatedKanji: ['食', '飯', '国']
  },
  {
    id: 'k-n5-200', kanji: '門', level: 'N5', meaningId: 'Gerbang, Pintu gerbang',
    onyomi: ['モン'], kunyomi: ['かど'], primaryReading: 'もん',
    cleanOnyomi: 'モン', cleanKunyomi: 'かど',
    strokeCount: 8, radical: '門', radicalName: 'Mongamae (Gerbang)',
    strokeOrderGuide: ['1-4. Daun pintu kiri (日)', '5-8. Daun pintu kanan berkait (日)'],
    examples: [
      { word: '門', reading: 'もん (Mon)', meaningId: 'Gerbang' },
      { word: '専門', reading: 'せんもん (Senmon)', meaningId: 'Spesialisasi / Jurusan' },
      { word: '校門', reading: 'こうもん (Koumon)', meaningId: 'Gerbang sekolah' }
    ],
    sentences: [{ japanese: '学校の正門の前で友達に会いました。', furigana: 'がっこう の せいもん の まえ で ともだち に あいました。', romaji: 'Gakkou no seimon no mae de tomodachi ni aimashita.', indonesian: 'Saya bertemu teman di depan gerbang utama sekolah.' }],
    relatedKanji: ['開', '閉', '聞']
  }
];
