import { KanjiItem } from '../../types';

export const KANJI_N3_PART2: KanjiItem[] = [
  {
    id: 'k-n3-51', kanji: '温', level: 'N3', meaningId: 'Hangat, Suhu (Taion)',
    onyomi: ['オン'], kunyomi: ['あたた・か', 'あたた・める'], primaryReading: 'あたたか',
    cleanOnyomi: 'オン', cleanKunyomi: 'あたたか、あたためる',
    strokeCount: 12, radical: '水', radicalName: 'Sanzui (Air)',
    strokeOrderGuide: ['1-3. Tiga titik air (氵) di kiri', '4-7. Matahari (日) kanan atas', '8-12. Piring (皿) kanan bawah'],
    examples: [
      { word: '体温', reading: 'たいおん (Taion)', meaningId: 'Suhu tubuh (Medis/Kaigo)' },
      { word: '温度', reading: 'おんど (Ondo)', meaningId: 'Suhu / Temperatur' },
      { word: '温泉', reading: 'おんせん (Onsen)', meaningId: 'Pemandian air panas alami' }
    ],
    sentences: [{ japanese: '毎朝出勤前に体温を測って記録します。', furigana: 'まいあさ しゅっきん まえ に たいおん を はかって きろく します。', romaji: 'Maiasa shukkin mae ni taion o hakatte kiroku shimasu.', indonesian: 'Setiap pagi sebelum berangkat kerja saya mengukur suhu tubuh dan mencatatnya.' }],
    relatedKanji: ['冷', '熱', '暖']
  },
  {
    id: 'k-n3-52', kanji: '冷', level: 'N3', meaningId: 'Dingin (Benda/Sikap), Mendinginkan',
    onyomi: ['レイ'], kunyomi: ['つめ・たい', 'ひ・える', 'さ・める'], primaryReading: 'つめたい',
    cleanOnyomi: 'レイ', cleanKunyomi: 'つめたい、ひえる、さめる',
    strokeCount: 7, radical: '冫', radicalName: 'Nisui (Es)',
    strokeOrderGuide: ['1-2. Dua titik es (冫) di kiri', '3-7. Perintah (令) di kanan'],
    examples: [
      { word: '冷たい', reading: 'つめたい (Tsumetai)', meaningId: 'Dingin (Minuman/benda)' },
      { word: '冷蔵庫', reading: 'れいぞうこ (Reizouko)', meaningId: 'Kulkas / Lemari pendingin' },
      { word: '冷静', reading: 'れいせい (Reisei)', meaningId: 'Tenang / Kepala dingin' }
    ],
    sentences: [{ japanese: '生鮮食品はすぐに冷蔵庫に入れて保管します。', furigana: 'せいせん しょくひん は すぐ に れいぞうこ に いれて ほかん します。', romaji: 'Seisen shokuhin wa sugu ni reizouko ni irete hokan shimasu.', indonesian: 'Bahan makanan segar segera dimasukkan ke kulkas untuk disimpan.' }],
    relatedKanji: ['温', '寒', '令']
  },
  {
    id: 'k-n3-53', kanji: '熱', level: 'N3', meaningId: 'Panas, Demam, Semangat',
    onyomi: ['ネツ'], kunyomi: ['あつ・い'], primaryReading: 'ねつ',
    cleanOnyomi: 'ネツ', cleanKunyomi: 'あつい',
    strokeCount: 15, radical: '火', radicalName: 'Rekka (Api)',
    strokeOrderGuide: ['1-11. Komponen bulat/menangkap di atas', '12-15. Empat titik api (灬) di bawah'],
    examples: [
      { word: '熱', reading: 'ねつ (Netsu)', meaningId: 'Demam / Panas' },
      { word: '熱心', reading: 'ねっしん (Nesshin)', meaningId: 'Tekun / Antusias' },
      { word: '熱中症', reading: 'ねっちゅうしょう (Necchuushou)', meaningId: 'Heatstroke / Sengatan panas' }
    ],
    sentences: [{ japanese: '夏の現場作業では熱中症に注意が必要です。', furigana: 'なつ の げんば さぎょう で は ねっちゅうしょう に ちゅうい が ひつよう です。', romaji: 'Natsu no genba sagyou de wa necchuushou ni chuui ga hitsuyou desu.', indonesian: 'Saat kerja lapangan di musim panas perlu waspada terhadap heatstroke.' }],
    relatedKanji: ['温', '暑', '症']
  },
  {
    id: 'k-n3-54', kanji: '症', level: 'N3', meaningId: 'Gejala penyakit, Penyakit',
    onyomi: ['ショウ'], kunyomi: [], primaryReading: 'しょう',
    cleanOnyomi: 'ショウ', cleanKunyomi: '',
    strokeCount: 10, radical: '疒', radicalName: 'Yamaidare (Sakit)',
    strokeOrderGuide: ['1-5. Radikal sakit (疒) di kiri atas', '6-10. Benar (正) di dalam'],
    examples: [
      { word: '症状', reading: 'しょうじょう (Shoujou)', meaningId: 'Gejala penyakit' },
      { word: '熱中症', reading: 'ねっちゅうしょう (Necchuushou)', meaningId: 'Heatstroke' },
      { word: '認知症', reading: 'にんちしょう (Ninchishou)', meaningId: 'Demensia (Istilah utama Kaigo)' }
    ],
    sentences: [{ japanese: '介護施設では認知症の利用者様へのケアを学びます。', furigana: 'かいご しせつ で は にんちしょう の りようしゃさま へ の ケア を まなびます。', romaji: 'Kaigo shisetsu de wa ninchishou no riyoushasama e no kea o manabimasu.', indonesian: 'Di panti lansia kami mempelajari perawatan untuk pengguna layanan dengan demensia.' }],
    relatedKanji: ['病', '認', '熱']
  },
  {
    id: 'k-n3-55', kanji: '傷', level: 'N3', meaningId: 'Luka, Cedera, Goresan cacat produk',
    onyomi: ['ショウ'], kunyomi: ['きず', 'いた・む'], primaryReading: 'きず',
    cleanOnyomi: 'ショウ', cleanKunyomi: 'きず、いたむ',
    strokeCount: 13, radical: '人', radicalName: 'Ninben (Orang)',
    strokeOrderGuide: ['1-2. Radikal orang (亻) di kiri', '3-13. Terluka (昜+ノ) di kanan'],
    examples: [
      { word: '傷', reading: 'きず (Kizu)', meaningId: 'Luka / Cacat goresan barang' },
      { word: '火傷', reading: 'やけど (Yakedo)', meaningId: 'Luka bakar' },
      { word: '負傷', reading: 'ふしょう (Fushou)', meaningId: 'Cedera / Terluka' }
    ],
    sentences: [{ japanese: '製品に傷や汚れがないか目で確認します。', furigana: 'せいひん に きず や よごれ が ない か め で かくにん します。', romaji: 'Seihin ni kizu ya yogore ga nai ka me de kakunin shimasu.', indonesian: 'Periksa dengan mata apakah ada goresan atau kotoran pada produk.' }],
    relatedKanji: ['痛', '病', '負']
  },
  {
    id: 'k-n3-56', kanji: '災', level: 'N3', meaningId: 'Bencana alam, Musibah',
    onyomi: ['サイ'], kunyomi: ['わざわ・い'], primaryReading: 'さい',
    cleanOnyomi: 'サイ', cleanKunyomi: 'わざわい',
    strokeCount: 7, radical: '火', radicalName: 'Hi (Api)',
    strokeOrderGuide: ['1-3. Tiga aliran sungai lengkung (巛) di atas', '4-7. Api (火) di bawah'],
    examples: [
      { word: '災害', reading: 'さいがい (Saigai)', meaningId: 'Bencana alam' },
      { word: '防災', reading: 'ぼうさい (Bousai)', meaningId: 'Mitigasi / Pencegahan bencana' },
      { word: '火災', reading: 'かさい (Kasai)', meaningId: 'Kebakaran' }
    ],
    sentences: [{ japanese: '職場では年に二回防災訓練を行います。', furigana: 'しょくば で は ねん に にかい ぼうさい くんれん を おこないます。', romaji: 'Shokuba de wa nen ni nikai bousai kunren o okonaimasu.', indonesian: 'Di tempat kerja diadakan pelatihan mitigasi bencana dua kali setahun.' }],
    relatedKanji: ['防', '火', '難']
  },
  {
    id: 'k-n3-57', kanji: '防', level: 'N3', meaningId: 'Mencegah, Melindungi',
    onyomi: ['ボウ'], kunyomi: ['ふせ・ぐ'], primaryReading: 'ふせぐ',
    cleanOnyomi: 'ボウ', cleanKunyomi: 'ふせぐ',
    strokeCount: 7, radical: '阝', radicalName: 'Kozato-hen (Bukit)',
    strokeOrderGuide: ['1-2. Telinga bukit (阝) di kiri', '3-7. Arah (方) di kanan'],
    examples: [
      { word: '防ぐ', reading: 'ふせぐ (Fusegu)', meaningId: 'Mencegah / Menghindari' },
      { word: '予防', reading: 'よぼう (Yobou)', meaningId: 'Pencegahan (Penyakit/kecelakaan)' },
      { word: '防止', reading: 'ぼうし (Boushi)', meaningId: 'Pencegahan / Proteksi' }
    ],
    sentences: [{ japanese: '手洗いとうがいで感染症を予防します。', furigana: 'てあらい と うがい で かんせんしょう を よぼう します。', romaji: 'Tearai to ugai de kansenshou o yobou shimasu.', indonesian: 'Mencegah penyakit menular dengan cuci tangan dan berkumur.' }],
    relatedKanji: ['災', '止', '予']
  },
  {
    id: 'k-n3-58', kanji: '保', level: 'N3', meaningId: 'Menjaga, Memelihara, Menjamin',
    onyomi: ['ホ'], kunyomi: ['たも・つ'], primaryReading: 'たもつ',
    cleanOnyomi: 'ホ', cleanKunyomi: 'たもつ',
    strokeCount: 9, radical: '人', radicalName: 'Ninben (Orang)',
    strokeOrderGuide: ['1-2. Radikal orang (亻) di kiri', '3-5. Mulut (口) kanan atas', '6-9. Pohon (木) kanan bawah'],
    examples: [
      { word: '保険', reading: 'ほけん (Hoken)', meaningId: 'Asuransi (Kesehatan/Kerja)' },
      { word: '保管', reading: 'ほかん (Hokan)', meaningId: 'Penyimpanan barang' },
      { word: '保つ', reading: 'たもつ (Tamotsu)', meaningId: 'Menjaga agar tetap stabil' }
    ],
    sentences: [{ japanese: '日本では全員が健康保険に入らなければなりません。', furigana: 'にほん で は ぜんいん が けんこうほけん に はいらなければ なりません。', romaji: 'Nihon de wa zen-in ga kenkou hoken ni hairanakereba narimasen.', indonesian: 'Di Jepang setiap orang wajib mendaftar asuransi kesehatan.' }],
    relatedKanji: ['護', '守', '健']
  },
  {
    id: 'k-n3-59', kanji: '救', level: 'N3', meaningId: 'Menolong, Menyelamatkan',
    onyomi: ['キュウ'], kunyomi: ['すく・う'], primaryReading: 'すくう',
    cleanOnyomi: 'キュウ', cleanKunyomi: 'すくう',
    strokeCount: 11, radical: '攴', radicalName: 'Bokuzukuri (Ketuk)',
    strokeOrderGuide: ['1-7. Meminta/mencari (求) di kiri', '8-11. Radikal ketuk (攵) di kanan'],
    examples: [
      { word: '救急車', reading: 'きゅうきゅうしゃ (Kyuukyuusha)', meaningId: 'Mobil ambulans' },
      { word: '救う', reading: 'すくう (Sukuu)', meaningId: 'Menyelamatkan nyawa' },
      { word: '救助', reading: 'きゅうじょ (Kyuujo)', meaningId: 'Pertolongan darurat / SAR' }
    ],
    sentences: [{ japanese: '急病人が出た時はすぐに救急車を呼びます。', furigana: 'きゅうびょうにん が でた とき は すぐ に きゅうきゅうしゃ を よびます。', romaji: 'Kyuubyounin ga deta toki wa sugu ni kyuukyuusha o yobimasu.', indonesian: 'Saat ada orang sakit mendadak segera panggil mobil ambulans.' }],
    relatedKanji: ['助', '車', '病']
  },
  {
    id: 'k-n3-60', kanji: '扶', level: 'N3', meaningId: 'Menopang, Membantu, Menafkahi',
    onyomi: ['フ'], kunyomi: [], primaryReading: 'ふ',
    cleanOnyomi: 'フ', cleanKunyomi: '',
    strokeCount: 7, radical: '手', radicalName: 'Tehen (Tangan)',
    strokeOrderGuide: ['1-3. Radikal tangan (扌) di kiri', '4-7. Suami/orang dewasa (夫) di kanan'],
    examples: [
      { word: '扶養', reading: 'ふよう (Fuyou)', meaningId: 'Tanggungan keluarga (Pajak/Asuransi)' },
      { word: '扶助', reading: 'ふじょ (Fujo)', meaningId: 'Bantuan sosial / Sokongan' }
    ],
    sentences: [{ japanese: '母を扶養家族として書類に記入しました。', furigana: 'はは を ふよう かぞく として しょるい に きにゅう しました。', romaji: 'Haha o fuyou kazoku toshite shorui ni kinyuu shimashita.', indonesian: 'Saya menuliskan ibu sebagai anggota keluarga tanggungan pada dokumen.' }],
    relatedKanji: ['養', '助', '手']
  },
  {
    id: 'k-n3-61', kanji: '養', level: 'N3', meaningId: 'Merawat, Memelihara, Gizi',
    onyomi: ['ヨウ'], kunyomi: ['やしな・う'], primaryReading: 'やしなう',
    cleanOnyomi: 'ヨウ', cleanKunyomi: 'やしなう',
    strokeCount: 15, radical: '食', radicalName: 'Shoku (Makanan)',
    strokeOrderGuide: ['1-6. Domba (羊) di atas', '7-15. Makanan (食) di bawah'],
    examples: [
      { word: '栄養', reading: 'えいよう (Eiyou)', meaningId: 'Nutrisi / Gizi makanan' },
      { word: '休養', reading: 'きゅうよう (Kyuuyou)', meaningId: 'Istirahat pemulihan' },
      { word: '介護療養', reading: 'かいごりょうよう (Kaigo ryouyou)', meaningId: 'Perawatan pemulihan lansia' }
    ],
    sentences: [{ japanese: '利用者の健康のために栄養のバランスを考えます。', furigana: 'りようしゃ の けんこう の ため に えいよう の バランス を かんがえます。', romaji: 'Riyousha no kenkou no tame ni eiyou no baransu o kangaemasu.', indonesian: 'Demi kesehatan pasien lansia, kita memikirkan keseimbangan gizinya.' }],
    relatedKanji: ['食', '扶', '療']
  },
  {
    id: 'k-n3-62', kanji: '老', level: 'N3', meaningId: 'Tua, Lansia',
    onyomi: ['ロウ'], kunyomi: ['お・いる', 'ふ・ける'], primaryReading: 'ろう',
    cleanOnyomi: 'ロウ', cleanKunyomi: 'おいる、ふける',
    strokeCount: 6, radical: '老', radicalName: 'Oigashira (Tua)',
    strokeOrderGuide: ['1-4. Tanah dan sapuan panjang miring (耂)', '5-6. Sendok (匕) di bawah'],
    examples: [
      { word: '老人', reading: 'ろうじん (Roujin)', meaningId: 'Orang lanjut usia (Lansia)' },
      { word: '老人ホーム', reading: 'ろうじんホーム (Roujin hoomu)', meaningId: 'Panti jompo / Panti lansia' },
      { word: '老化', reading: 'ろうか (Rouka)', meaningId: 'Penuaan alami' }
    ],
    sentences: [{ japanese: '日本の老人ホームで介護スタッフとして働きます。', furigana: 'にほん の ろうじんホーム で かいご スタッフ として はたらきます。', romaji: 'Nihon no roujin hoomu de kaigo sutaffu toshite hatarakimasu.', indonesian: 'Saya bekerja sebagai staf perawat lansia di panti lansia Jepang.' }],
    relatedKanji: ['介', '護', '人']
  },
  {
    id: 'k-n3-63', kanji: '衰', level: 'N3', meaningId: 'Melemah, Menurun kondisinya',
    onyomi: ['スイ'], kunyomi: ['おとろ・える'], primaryReading: 'おとろえる',
    cleanOnyomi: 'スイ', cleanKunyomi: 'おとろえる',
    strokeCount: 10, radical: '衣', radicalName: 'Koromo (Pakaian)',
    strokeOrderGuide: ['1-2. Tutup atas (亠)', '3-6. Mulut bersilang tengah', '7-10. Kaki bawah komponen pakaian (衣)'],
    examples: [
      { word: '衰える', reading: 'おとろえる (Otoroeru)', meaningId: 'Menurun / Melemah (Fisik/ingatan)' },
      { word: '老衰', reading: 'ろうすい (Rousui)', meaningId: 'Penuaan fisik lanjut usia' }
    ],
    sentences: [{ japanese: '筋力が衰えないように毎日少し運動します。', furigana: 'きんりょく が おとろえない よう に まいにち すこし うんどう します。', romaji: 'Kinryoku ga otoroenai you ni mainichi sukoshi undou shimasu.', indonesian: 'Berolahraga ringan setiap hari agar kekuatan otot tidak menurun.' }],
    relatedKanji: ['老', '弱', '体']
  },
  {
    id: 'k-n3-64', kanji: '排', level: 'N3', meaningId: 'Mengeluarkan, Membuang,排泄 (Ekskresi)',
    onyomi: ['ハイ'], kunyomi: [], primaryReading: 'はい',
    cleanOnyomi: 'ハイ', cleanKunyomi: '',
    strokeCount: 11, radical: '手', radicalName: 'Tehen (Tangan)',
    strokeOrderGuide: ['1-3. Radikal tangan (扌) di kiri', '4-11. Bukan (非) di kanan'],
    examples: [
      { word: '排泄', reading: 'はいせつ (Haisetsu)', meaningId: 'Buang air / Ekskresi (Istilah Kaigo)' },
      { word: '排水', reading: 'はいすい (Haisui)', meaningId: 'Pembuangan air / Drainase' }
    ],
    sentences: [{ japanese: '介護の現場では排泄介助の方法を正しく学びます。', furigana: 'かいご の げんば で は はいせつ かいじょ の ほうほう を ただしく まなびます。', romaji: 'Kaigo no genba de wa haisetsu kaijo no houhou o tadashiku manabimasu.', indonesian: 'Di tempat kerja Kaigo kita mempelajari metode bantuan buang air dengan benar.' }],
    relatedKanji: ['泄', '非', '介']
  },
  {
    id: 'k-n3-65', kanji: '泄', level: 'N3', meaningId: 'Mengalir keluar, Ekskresi',
    onyomi: ['セツ'], kunyomi: [], primaryReading: 'せつ',
    cleanOnyomi: 'セツ', cleanKunyomi: '',
    strokeCount: 8, radical: '水', radicalName: 'Sanzui (Air)',
    strokeOrderGuide: ['1-3. Tiga titik air (氵) di kiri', '4-8. Dunia/generasi (世) di kanan'],
    examples: [
      { word: '排泄', reading: 'はいせつ (Haisetsu)', meaningId: 'Buang air (BAB/BAK)' },
      { word: '排泄物', reading: 'はいせつぶつ (Haisetsubutsu)', meaningId: 'Kotoran ekskresi' }
    ],
    sentences: [{ japanese: '排泄の記録を毎日正確にノートに書きます。', furigana: 'はいせつ の きろく を まいにち せいかく に ノート に かきます。', romaji: 'Haisetsu no kiroku o mainichi seikaku ni nooto ni kakimasu.', indonesian: 'Catat log buang air pasien dengan akurat di buku catatan setiap hari.' }],
    relatedKanji: ['排', '尿', '水']
  },
  {
    id: 'k-n3-66', kanji: '尿', level: 'N3', meaningId: 'Urine, Air seni',
    onyomi: ['ニョウ'], kunyomi: [], primaryReading: 'にょう',
    cleanOnyomi: 'ニョウ', cleanKunyomi: '',
    strokeCount: 7, radical: '尸', radicalName: 'Shikabane (Atap)',
    strokeOrderGuide: ['1-3. Atap尸 di luar', '4-7. Air (水) di bawah'],
    examples: [
      { word: '尿', reading: 'にょう (Nyou)', meaningId: 'Urine / Air kencing' },
      { word: '尿検査', reading: 'にょうけんさ (Nyou kensa)', meaningId: 'Tes urine (Medical checkup)' },
      { word: '糖尿病', reading: 'とうにょうびょう (Tounyoubyou)', meaningId: 'Penyakit diabetes' }
    ],
    sentences: [{ japanese: '健康診断で血液と尿の検査をしました。', furigana: 'けんこう しんだん で けつえき と にょう の けんさ を しました。', romaji: 'Kenkou shindan de ketsueki to nyou no kensa o shimashita.', indonesian: 'Pada pemeriksaan kesehatan dilakukan tes darah dan urine.' }],
    relatedKanji: ['水', '検', '病']
  },
  {
    id: 'k-n3-67', kanji: '眠', level: 'N3', meaningId: 'Tidur, Mengantuk',
    onyomi: ['ミン'], kunyomi: ['ねむ・る', 'ねむ・い'], primaryReading: 'ねむい',
    cleanOnyomi: 'ミン', cleanKunyomi: 'ねむる、ねむい',
    strokeCount: 10, radical: '目', radicalName: 'Mehen (Mata)',
    strokeOrderGuide: ['1-5. Mata (目) di kiri', '6-10. Rakyat (民) di kanan'],
    examples: [
      { word: '眠い', reading: 'ねむい (Nemui)', meaningId: 'Mengantuk' },
      { word: '眠る', reading: 'ねむる (Nemuru)', meaningId: 'Tertidur' },
      { word: '睡眠', reading: 'すいみん (Suimin)', meaningId: 'Tidur (Kualitas tidur)' }
    ],
    sentences: [{ japanese: '十分な睡眠をとることは健康に大切です。', furigana: 'じゅうぶん な すいみん を とる こと は けんこう に たいせつ です。', romaji: 'Juubun na suimin o toru koto wa kenkou ni taisetsu desu.', indonesian: 'Tidur yang cukup sangat penting bagi kesehatan.' }],
    relatedKanji: ['寝', '目', '民']
  },
  {
    id: 'k-n3-68', kanji: '察', level: 'N3', meaningId: 'Mengamati, Memeriksa, Memahami',
    onyomi: ['サツ'], kunyomi: [], primaryReading: 'さつ',
    cleanOnyomi: 'サツ', cleanKunyomi: '',
    strokeCount: 14, radical: '宀', radicalName: 'Ukanmuri (Atap)',
    strokeOrderGuide: ['1-3. Atap rumah (宀) di atas', '4-14. Festival/memeriksa (祭) di bawah'],
    examples: [
      { word: '観察', reading: 'かんさつ (Kansatsu)', meaningId: 'Observasi / Pengamatan' },
      { word: '警察', reading: 'けいさつ (Keisatsu)', meaningId: 'Kepolisian' },
      { word: '診察', reading: 'しんさつ (Shinsatsu)', meaningId: 'Pemeriksaan oleh dokter' }
    ],
    sentences: [{ japanese: '利用者様の表情や顔色をよく観察します。', furigana: 'りようしゃさま の ひょうじょう や かおいろ を よく かんさつ します。', romaji: 'Riyoushasama no hyoujou ya kaoiro o yoku kansatsu shimasu.', indonesian: 'Amati dengan cermat ekspresi dan rona wajah pengguna layanan.' }],
    relatedKanji: ['観', '診', '官']
  },
  {
    id: 'k-n3-69', kanji: '観', level: 'N3', meaningId: 'Melihat, Pemandangan, Sudut pandang',
    onyomi: ['カン'], kunyomi: [], primaryReading: 'かん',
    cleanOnyomi: 'カン', cleanKunyomi: '',
    strokeCount: 18, radical: '見', radicalName: 'Miru (Melihat)',
    strokeOrderGuide: ['1-11. Komponen burung di kiri', '12-18. Melihat (見) di kanan'],
    examples: [
      { word: '観光', reading: 'かんこう (Kankou)', meaningId: 'Pariwisata / Tamasya' },
      { word: '観察', reading: 'かんさつ (Kansatsu)', meaningId: 'Observasi' },
      { word: '価値観', reading: 'かちかん (Kachikan)', meaningId: 'Nilai pandang hidup' }
    ],
    sentences: [{ japanese: '京都は歴史的な建物が多い人気の観光地です。', furigana: 'きょうと は れきしてき な たてもの が おおい にんき の かんこうち です。', romaji: 'Kyouto wa rekishiteki na tatemono ga ooi ninki no kankouchi desu.', indonesian: 'Kyoto adalah tempat wisata populer yang memiliki banyak bangunan bersejarah.' }],
    relatedKanji: ['察', '光', '見']
  },
  {
    id: 'k-n3-70', kanji: '検', level: 'N3', meaningId: 'Memeriksa, Menguji',
    onyomi: ['ケン'], kunyomi: [], primaryReading: 'けん',
    cleanOnyomi: 'ケン', cleanKunyomi: '',
    strokeCount: 12, radical: '木', radicalName: 'Kihen (Pohon)',
    strokeOrderGuide: ['1-4. Pohon (木) di kiri', '5-12. Semuanya (僉) di kanan'],
    examples: [
      { word: '検査', reading: 'けんさ (Kensa)', meaningId: 'Pemeriksaan / Inspeksi' },
      { word: '点検', reading: 'てんけん (Tenken)', meaningId: 'Pengecekan rutin mesin' },
      { word: '検索', reading: 'けんさく (Kensaku)', meaningId: 'Pencarian (Search)' }
    ],
    sentences: [{ japanese: '出荷する前に製品の品質検査をします。', furigana: 'しゅっか する まえ に せいひん の ひんしつ けんさ を します。', romaji: 'Shukka suru mae ni seihin no hinshitsu kensa o shimasu.', indonesian: 'Sebelum dikirim dilakukan inspeksi kualitas produk.' }],
    relatedKanji: ['査', '点', '診']
  },
  {
    id: 'k-n3-71', kanji: '診', level: 'N3', meaningId: 'Memeriksa pasien (Dokter)',
    onyomi: ['シン'], kunyomi: ['み・る'], primaryReading: 'しん',
    cleanOnyomi: 'シン', cleanKunyomi: 'みる',
    strokeCount: 12, radical: '言', radicalName: 'Gonben (Kata)',
    strokeOrderGuide: ['1-7. Radikal kata (言) di kiri', '8-12. Manusia dan tiga sapuan di kanan'],
    examples: [
      { word: '診察', reading: 'しんさつ (Shinsatsu)', meaningId: 'Pemeriksaan medis dokter' },
      { word: '診断', reading: 'しんだん (Shindan)', meaningId: 'Diagnosis dokter' },
      { word: '健康診断', reading: 'けんこうしんだん (Kenkou shindan)', meaningId: 'Medical checkup' }
    ],
    sentences: [{ japanese: '毎年会社で健康診断を受けます。', furigana: 'まいとし かいしゃ で けんこう しんだん を うけます。', romaji: 'Maitoshi kaisha de kenkou shindan o ukemasu.', indonesian: 'Setiap tahun saya mengikuti medical checkup di perusahaan.' }],
    relatedKanji: ['察', '医', '健']
  },
  {
    id: 'k-n3-72', kanji: '処', level: 'N3', meaningId: 'Menangani, Tindakan, Tempat',
    onyomi: ['ショ'], kunyomi: [], primaryReading: 'しょ',
    cleanOnyomi: 'ショ', cleanKunyomi: '',
    strokeCount: 5, radical: '几', radicalName: 'Tsukue (Meja)',
    strokeOrderGuide: ['1-3. Langkah lambat (夂) di kiri', '4-5. Meja lengkung (几) di kanan'],
    examples: [
      { word: '処置', reading: 'しょち (Shochi)', meaningId: 'Tindakan medis / Penanganan' },
      { word: '処方箋', reading: 'しょほうせん (Shohousen)', meaningId: 'Resep dokter' },
      { word: '対処', reading: 'たいしょ (Taisho)', meaningId: 'Penanganan masalah' }
    ],
    sentences: [{ japanese: '怪我をした時はすぐに応急処置を行います。', furigana: 'けが を した とき は すぐ に おうきゅう しょち を おこないます。', romaji: 'Kega o shita toki wa sugu ni oukyuu shochi o okonaimasu.', indonesian: 'Saat mengalami luka segera lakukan pertolongan pertama.' }],
    relatedKanji: ['置', '傷', '薬']
  },
  {
    id: 'k-n3-73', kanji: '衛', level: 'N3', meaningId: 'Menjaga kebersihan, Pertahanan, Sanitasi',
    onyomi: ['エイ'], kunyomi: [], primaryReading: 'えい',
    cleanOnyomi: 'エイ', cleanKunyomi: '',
    strokeCount: 16, radical: '行', radicalName: 'Gyougamae (Langkah)',
    strokeOrderGuide: ['1-3. Langkah kiri (彳)', '4-13. Bagian tengah kulit (韋)', '14-16. Kanan baris (亍)'],
    examples: [
      { word: '衛生', reading: 'えいせい (Eisei)', meaningId: 'Sanitasi / Higienitas' },
      { word: '衛生管理', reading: 'えいせいかんり (Eisei kanri)', meaningId: 'Manajemen higienitas (Pabrik makanan/RS)' },
      { word: '自衛隊', reading: 'じえいたい (Jieitai)', meaningId: 'Pasukan bela diri Jepang' }
    ],
    sentences: [{ japanese: '食品工場では衛生管理がとても厳しいです。', furigana: 'しょくひん こうじょう で は えいせい かんり が とても きびしい です。', romaji: 'Shokuhin koujou de wa eisei kanri ga totemo kibishii desu.', indonesian: 'Di pabrik makanan manajemen kebersihannya sangat ketat.' }],
    relatedKanji: ['清', '管', '生']
  },
  {
    id: 'k-n3-74', kanji: '菌', level: 'N3', meaningId: 'Bakteri, Kuman, Jamur',
    onyomi: ['キン'], kunyomi: [], primaryReading: 'きん',
    cleanOnyomi: 'キン', cleanKunyomi: '',
    strokeCount: 11, radical: '艸', radicalName: 'Kusakammuri (Rumput)',
    strokeOrderGuide: ['1-3. Rumput (艹) di atas', '4-11. Bingkai kotak berisi padi (困+禾) di bawah'],
    examples: [
      { word: '細菌', reading: 'さいきん (Saikin)', meaningId: 'Bakteri / Kuman' },
      { word: '殺菌', reading: 'さっきん (Sakkin)', meaningId: 'Sterilisasi pembunuh kuman' },
      { word: '除菌', reading: 'じょきん (Jokin)', meaningId: 'Disinfeksi / Pembersihan kuman' }
    ],
    sentences: [{ japanese: 'アルコールで手指を除菌してから作業に入ります。', furigana: 'アルコール で しゅし を じょきん して から さぎょう に はいります。', romaji: 'Arukooru de shushi o jokin shite kara sagyou ni hairimasu.', indonesian: 'Setelah mensterilkan tangan dengan alkohol barulah mulai bekerja.' }],
    relatedKanji: ['毒', '衛', '清']
  },
  {
    id: 'k-n3-75', kanji: '毒', level: 'N3', meaningId: 'Racun, Beracun',
    onyomi: ['ドク'], kunyomi: [], primaryReading: 'どく',
    cleanOnyomi: 'ドク', cleanKunyomi: '',
    strokeCount: 8, radical: '毋', radicalName: 'Nakare (Ibu/Jangan)',
    strokeOrderGuide: ['1-4. Komponen tumbuh (主 tanpa titik) atas', '5-8. Ibu/jangan (母) di bawah'],
    examples: [
      { word: '消毒', reading: 'しょうどく (Shoudoku)', meaningId: 'Disinfeksi / Sterilisasi' },
      { word: '食中毒', reading: 'しょくちゅうどく (Shokuchuudoku)', meaningId: 'Keracunan makanan' },
      { word: '毒', reading: 'どく (Doku)', meaningId: 'Racun' }
    ],
    sentences: [{ japanese: '食中毒を防ぐために生肉を触った後は消毒します。', furigana: 'しょくちゅうどく を ふせぐ ため に なまにく を さわった あと は しょうどく します。', romaji: 'Shokuchuudoku o fusegu tame ni namaniku o sawatta ato wa shoudoku shimasu.', indonesian: 'Untuk mencegah keracunan makanan, lakukan disinfeksi setelah menyentuh daging mentah.' }],
    relatedKanji: ['菌', '消', '防']
  },
  {
    id: 'k-n3-76', kanji: '禁', level: 'N3', meaningId: 'Larangan, Melarang',
    onyomi: ['キン'], kunyomi: [], primaryReading: 'きん',
    cleanOnyomi: 'キン', cleanKunyomi: '',
    strokeCount: 13, radical: '示', radicalName: 'Shimesu (Altar)',
    strokeOrderGuide: ['1-8. Hutan kecil (林) di atas', '9-13. Menunjukkan (示) di bawah'],
    examples: [
      { word: '禁止', reading: 'きんし (Kinshi)', meaningId: 'Dilarang / Larangan' },
      { word: '禁煙', reading: 'きんえん (Kin-en)', meaningId: 'Dilarang merokok' },
      { word: '立ち入り禁止', reading: 'たちいりきんし (Tachiiri kinshi)', meaningId: 'Dilarang masuk' }
    ],
    sentences: [{ japanese: '工場の敷地内は全面禁煙です。', furigana: 'こうじょう の しきちない は ぜんめん きんえん です。', romaji: 'Koujou no shikichinai wa zenmen kin-en desu.', indonesian: 'Di dalam area pabrik dilarang merokok sepenuhnya.' }],
    relatedKanji: ['止', '許', '林']
  },
  {
    id: 'k-n3-77', kanji: '許', level: 'N3', meaningId: 'Mengizinkan, Memaafkan',
    onyomi: ['キョ'], kunyomi: ['ゆる・す'], primaryReading: 'ゆるす',
    cleanOnyomi: 'キョ', cleanKunyomi: 'ゆるす',
    strokeCount: 11, radical: '言', radicalName: 'Gonben (Kata)',
    strokeOrderGuide: ['1-7. Radikal kata (言) di kiri', '8-11. Siang/tengah hari (午) di kanan'],
    examples: [
      { word: '許可', reading: 'きょか (Kyoka)', meaningId: 'Izin resmi' },
      { word: '許す', reading: 'ゆるす (Yurusu)', meaningId: 'Mengizinkan / Memaafkan' },
      { word: '免許', reading: 'めんきょ (Menkyo)', meaningId: 'Lisensi / SIM (Surat izin)' }
    ],
    sentences: [{ japanese: '責任者の許可をもらってから機械を操作します。', furigana: 'せきにんしゃ の きょか を もらって から きかい を そうさ します。', romaji: 'Sekininsha no kyoka o moratte kara kikai o sousa shimasu.', indonesian: 'Operasikan mesin setelah mendapat izin dari penanggung jawab.' }],
    relatedKanji: ['禁', '認', '言']
  },
  {
    id: 'k-n3-78', kanji: '認', level: 'N3', meaningId: 'Mengakui, Mengonfirmasi, Mengenali',
    onyomi: ['ニン'], kunyomi: ['みと・める'], primaryReading: 'みとめる',
    cleanOnyomi: 'ニン', cleanKunyomi: 'みとめる',
    strokeCount: 14, radical: '言', radicalName: 'Gonben (Kata)',
    strokeOrderGuide: ['1-7. Radikal kata (言) di kiri', '8-14. Sabar/menahan (忍) di kanan'],
    examples: [
      { word: '確認', reading: 'かくにん (Kakunin)', meaningId: 'Konfirmasi / Mengecek ulang' },
      { word: '認める', reading: 'みとめる (Mitomeru)', meaningId: 'Mengakui / Menyetujui' },
      { word: '認知症', reading: 'にんちしょう (Ninchishou)', meaningId: 'Demensia' }
    ],
    sentences: [{ japanese: '提出する前に書類にミスがないか確認します。', furigana: 'ていしゅつ する まえ に しょるい に ミス が ない か かくにん します。', romaji: 'Teishutsu suru mae ni shorui ni misu ga nai ka kakunin shimasu.', indonesian: 'Sebelum menyerahkan dokumen, periksa kembali apakah ada kesalahan.' }],
    relatedKanji: ['確', '許', '症']
  },
  {
    id: 'k-n3-79', kanji: '承', level: 'N3', meaningId: 'Menerima (Perintah), Menyetujui',
    onyomi: ['ショウ'], kunyomi: ['うけたまわ・る'], primaryReading: 'しょう',
    cleanOnyomi: 'ショウ', cleanKunyomi: 'うけたまわる',
    strokeCount: 8, radical: '手', radicalName: 'Te (Tangan)',
    strokeOrderGuide: ['1-4. Komponen garis berkait dan tiga garis horizontal tengah', '5-6. Tangan kiri', '7-8. Sapuan kanan bawah'],
    examples: [
      { word: '承知しました', reading: 'しょうちしました (Shouchi shimashita)', meaningId: 'Baik, saya mengerti (Sopan kerja)' },
      { word: '承認', reading: 'しょうにん (Shounin)', meaningId: 'Persetujuan (Approval)' }
    ],
    sentences: [{ japanese: '上司の指示を聞いて「承知しました」と返事します。', furigana: 'じょうし の しじ を きいて「しょうち しました」と へんじ します。', romaji: 'Joushi no shiji o kiite "shouchi shimashita" to henji shimasu.', indonesian: 'Setelah mendengar instruksi atasan, jawablah "Baik, saya mengerti" (Shouchi shimashita).' }],
    relatedKanji: ['認', '知', '諾']
  },
  {
    id: 'k-n3-80', kanji: '諾', level: 'N3', meaningId: 'Menyetujui, Mengabulkan',
    onyomi: ['ダク'], kunyomi: [], primaryReading: 'だく',
    cleanOnyomi: 'ダク', cleanKunyomi: '',
    strokeCount: 15, radical: '言', radicalName: 'Gonben (Kata)',
    strokeOrderGuide: ['1-7. Radikal kata (言) di kiri', '8-15. Muda/jika (若) di kanan'],
    examples: [
      { word: '承諾', reading: 'しょうだく (Shoudaku)', meaningId: 'Persetujuan / Kesediaan' },
      { word: '同意承諾', reading: 'どういしょうだく (Doui shoudaku)', meaningId: 'Persetujuan bersama' }
    ],
    sentences: [{ japanese: 'お客様の承諾を得てから写真撮影を行います。', furigana: 'おきゃくさま の しょうだく を えて から しゃしん さつえい を おこないます。', romaji: 'Okyakusama no shoudaku o ete kara shashin satsuei o okonaimasu.', indonesian: 'Lakukan pengambilan foto setelah mendapat persetujuan pelanggan.' }],
    relatedKanji: ['承', '許', '言']
  },
  {
    id: 'k-n3-81', kanji: '契', level: 'N3', meaningId: 'Kontrak, Janji resmi',
    onyomi: ['ケイ'], kunyomi: ['ちぎ・る'], primaryReading: 'けい',
    cleanOnyomi: 'ケイ', cleanKunyomi: 'ちぎる',
    strokeCount: 9, radical: '大', radicalName: 'Dai (Besar)',
    strokeOrderGuide: ['1-4. Tiga garis horizontal dan vertikal (丰)', '5-6. Pedang (刀) kanan atas', '7-9. Besar (大) di bawah'],
    examples: [
      { word: '契約', reading: 'けいやく (Keiyaku)', meaningId: 'Kontrak kerja / Perjanjian' },
      { word: '契約書', reading: 'けいやくしょ (Keiyakusho)', meaningId: 'Surat kontrak' },
      { word: '契機', reading: 'けいき (Keiki)', meaningId: 'Pemicu / Kesempatan' }
    ],
    sentences: [{ japanese: '雇用契約書の内容をよく読んでからサインします。', furigana: 'こよう けいやくしょ の ないよう を よく よんで から サイン します。', romaji: 'Koyou keiyakusho no naiyou o yoku yonde kara sain shimasu.', indonesian: 'Baca isi surat kontrak kerja dengan teliti sebelum menandatangani.' }],
    relatedKanji: ['約', '書', '給']
  },
  {
    id: 'k-n3-82', kanji: '給', level: 'N3', meaningId: 'Gaji, Menyediakan, Memberi',
    onyomi: ['キュウ'], kunyomi: ['たま・う'], primaryReading: 'きゅう',
    cleanOnyomi: 'キュウ', cleanKunyomi: 'たまう',
    strokeCount: 12, radical: '糸', radicalName: 'Itohen (Benang)',
    strokeOrderGuide: ['1-6. Radikal benang (糸) di kiri', '7-12. Cocok/gabung (合) di kanan'],
    examples: [
      { word: '給料', reading: 'きゅうりょう (Kyuuryou)', meaningId: 'Gaji bulanan' },
      { word: '時給', reading: 'じきゅう (Jikyuu)', meaningId: 'Upah per jam' },
      { word: '給食', reading: 'きゅうしょく (Kyuushoku)', meaningId: 'Makanan yang disediakan (Kantin/Sekolah)' }
    ],
    sentences: [{ japanese: '毎月二十五日に銀行口座へ給料が振り込まれます。', furigana: 'まいつき にじゅうごにち に ぎんこう こうざ へ きゅうりょう が ふりこまれます。', romaji: 'Maitsuki nijuugonichi ni ginkou kouza e kyuuryou ga furikomaremasu.', indonesian: 'Setiap tanggal 25 gaji ditransfer ke rekening bank.' }],
    relatedKanji: ['料', '賃', '銀']
  },
  {
    id: 'k-n3-83', kanji: '料', level: 'N3', meaningId: 'Biaya, Bahan masakan',
    onyomi: ['リョウ'], kunyomi: [], primaryReading: 'りょう',
    cleanOnyomi: 'リョウ', cleanKunyomi: '',
    strokeCount: 10, radical: '斗', radicalName: 'To (Takaran)',
    strokeOrderGuide: ['1-6. Beras (米) di kiri', '7-10. Takaran gayung (斗) di kanan'],
    examples: [
      { word: '料理', reading: 'りょうり (Ryouri)', meaningId: 'Masakan / Memasak' },
      { word: '給料', reading: 'きゅうりょう (Kyuuryou)', meaningId: 'Gaji' },
      { word: '無料', reading: 'むりょう (Muryou)', meaningId: 'Gratis / Tanpa biaya' }
    ],
    sentences: [{ japanese: 'この寮は水道代と電気代が毎月定額の料金です。', furigana: 'この りょう は すいどうだい と でんきだい が まいつき ていがく の りょうきん です。', romaji: 'Kono ryou wa suidoudai to denkidai ga maitsuki teigaku no ryoukin desu.', indonesian: 'Di asrama ini biaya air dan listrik dikenakan tarif tetap setiap bulan.' }],
    relatedKanji: ['給', '理', '無']
  },
  {
    id: 'k-n3-84', kanji: '賃', level: 'N3', meaningId: 'Upah, Sewa',
    onyomi: ['チン'], kunyomi: [], primaryReading: 'ちん',
    cleanOnyomi: 'チン', cleanKunyomi: '',
    strokeCount: 13, radical: '貝', radicalName: 'Kai (Kerang/Uang)',
    strokeOrderGuide: ['1-6. Tugas/tanggung jawab (任) di atas', '7-13. Kerang (貝) di bawah'],
    examples: [
      { word: '家賃', reading: 'やちん (Yachin)', meaningId: 'Uang sewa rumah/apartemen' },
      { word: '賃金', reading: 'ちんぎん (Chingin)', meaningId: 'Upah pekerja' },
      { word: '運賃', reading: 'うんちん (Unchin)', meaningId: 'Tarif ongkos transportasi' }
    ],
    sentences: [{ japanese: '駅に近くて家賃が安いアパートを探しています。', furigana: 'えき に ちかくて やちん が やすい アパート を さがして います。', romaji: 'Eki ni chikakute yachin ga yasui apaato o sagashite imasu.', indonesian: 'Saya sedang mencari apartemen yang dekat stasiun dan sewa rumahnya murah.' }],
    relatedKanji: ['給', '家', '金']
  },
  {
    id: 'k-n3-85', kanji: '賞', level: 'N3', meaningId: 'Penghargaan, Hadiah, Bonus',
    onyomi: ['ショウ'], kunyomi: [], primaryReading: 'しょう',
    cleanOnyomi: 'ショウ', cleanKunyomi: '',
    strokeCount: 15, radical: '貝', radicalName: 'Kai (Kerang/Uang)',
    strokeOrderGuide: ['1-8. Masih/menghargai (尚) di atas', '9-15. Kerang (貝) di bawah'],
    examples: [
      { word: '賞与', reading: 'しょうよ (Shouyo)', meaningId: 'Bonus kerja (Tahunan/Musiman)' },
      { word: '賞金', reading: 'しょうきん (Shoukin)', meaningId: 'Hadiah uang' },
      { word: '受賞', reading: 'じゅしょう (Jushou)', meaningId: 'Menerima penghargaan' }
    ],
    sentences: [{ japanese: '日本の会社では夏と冬に賞与（ボーナス）があります。', furigana: 'にほん の かいしゃ で は なつ と ふゆ に しょうよ が あります。', romaji: 'Nihon no kaisha de wa natsu to fuyu ni shouyo ga arimasu.', indonesian: 'Di perusahaan Jepang ada bonus pada musim panas dan musim dingin.' }],
    relatedKanji: ['給', '金', '賃']
  },
  {
    id: 'k-n3-86', kanji: '税', level: 'N3', meaningId: 'Pajak',
    onyomi: ['ゼイ'], kunyomi: [], primaryReading: 'ぜい',
    cleanOnyomi: 'ゼイ', cleanKunyomi: '',
    strokeCount: 12, radical: '禾', radicalName: 'Nogihen (Padi)',
    strokeOrderGuide: ['1-5. Padi (禾) di kiri', '6-12. Tukar/kata (兌) di kanan'],
    examples: [
      { word: '税金', reading: 'ぜいきん (Zeikin)', meaningId: 'Pajak' },
      { word: '消費税', reading: 'しょうひぜい (Shouhizei)', meaningId: 'Pajak konsumsi (PPN Jepang 10%)' },
      { word: '免税', reading: 'めんぜい (Menzei)', meaningId: 'Bebas pajak (Tax-Free)' }
    ],
    sentences: [{ japanese: '給料からは税金と社会保険料が引かれます。', furigana: 'きゅうりょう から は ぜいきん と しゃかいほけんりょう が ひかれます。', romaji: 'Kyuuryou kara wa zeikin to shakaihokenryou ga hikaremasu.', indonesian: 'Dari gaji dipotong pajak dan iuran asuransi sosial.' }],
    relatedKanji: ['費', '金', '給']
  },
  {
    id: 'k-n3-87', kanji: '費', level: 'N3', meaningId: 'Biaya, Pengeluaran, Menghabiskan',
    onyomi: ['ヒ'], kunyomi: ['つい・やす'], primaryReading: 'ひ',
    cleanOnyomi: 'ヒ', cleanKunyomi: 'ついやす',
    strokeCount: 12, radical: '貝', radicalName: 'Kai (Kerang/Uang)',
    strokeOrderGuide: ['1-5. Bukan/tidak (弗) di atas', '6-12. Kerang (貝) di bawah'],
    examples: [
      { word: '交通費', reading: 'こうつうひ (Koutsuuhi)', meaningId: 'Biaya transportasi' },
      { word: '生活費', reading: 'せいかつひ (Seikatsuhi)', meaningId: 'Biaya hidup' },
      { word: '消費', reading: 'しょうひ (Shouhi)', meaningId: 'Konsumsi / Pemakaian' }
    ],
    sentences: [{ japanese: '通勤の交通費は全額会社から支給されます。', furigana: 'つうきん の こうつうひ は ぜんがく かいしゃ から しきゅう されます。', romaji: 'Tsuukin no koutsuuhi wa zengaku kaisha kara shikyuu saremasu.', indonesian: 'Biaya transportasi pulang-pergi kerja ditanggung penuh oleh perusahaan.' }],
    relatedKanji: ['税', '額', '料']
  },
  {
    id: 'k-n3-88', kanji: '価', level: 'N3', meaningId: 'Harga, Nilai, Mutu',
    onyomi: ['カ'], kunyomi: ['あたい'], primaryReading: 'か',
    cleanOnyomi: 'カ', cleanKunyomi: 'あたい',
    strokeCount: 8, radical: '人', radicalName: 'Ninben (Orang)',
    strokeOrderGuide: ['1-2. Radikal orang (亻) di kiri', '3-8. Barat (西) di kanan'],
    examples: [
      { word: '価格', reading: 'かかく (Kakaku)', meaningId: 'Harga jual' },
      { word: '価値', reading: 'かち (Kachi)', meaningId: 'Nilai guna / Nilai berharga' },
      { word: '評価', reading: 'ひょうか (Hyouka)', meaningId: 'Penilaian / Evaluasi' }
    ],
    sentences: [{ japanese: 'このスーパーは野菜の価格が安くて助かります。', furigana: 'この スーパー は やさい の かかく が やすくて たすかります。', romaji: 'Kono suupaa wa yasai no kakaku ga yasukute tasukarimasu.', indonesian: 'Supermarket ini harga sayurannya murah sehingga sangat membantu.' }],
    relatedKanji: ['値', '評', '西']
  },
  {
    id: 'k-n3-89', kanji: '額', level: 'N3', meaningId: 'Nominal uang, Jumlah total, Bingkai',
    onyomi: ['ガク'], kunyomi: ['ひたい'], primaryReading: 'がく',
    cleanOnyomi: 'ガク', cleanKunyomi: 'ひたい',
    strokeCount: 18, radical: '頁', radicalName: 'Oogai (Kepala)',
    strokeOrderGuide: ['1-9. Tamu (客) di kiri', '10-18. Kepala (頁) di kanan'],
    examples: [
      { word: '金額', reading: 'きんがく (Kingaku)', meaningId: 'Jumlah uang / Nominal' },
      { word: '合計金額', reading: 'ごうけいきんがく (Goukei kingaku)', meaningId: 'Total jumlah pembayaran' },
      { word: '半額', reading: 'はんがく (Hangaku)', meaningId: 'Setengah harga / Diskon 50%' }
    ],
    sentences: [{ japanese: '夕方のスーパーはお弁当が半額になります。', furigana: 'ゆうがた の スーパー は おべんとう が はんがく に なります。', romaji: 'Yuugata no suupaa wa obentou ga hangaku ni narimasu.', indonesian: 'Pada sore hari kotak bekal di supermarket menjadi setengah harga.' }],
    relatedKanji: ['価', '金', '半']
  },
  {
    id: 'k-n3-90', kanji: '値', level: 'N3', meaningId: 'Harga, Nilai, Angka',
    onyomi: ['チ'], kunyomi: ['ね', 'あたい'], primaryReading: 'ね',
    cleanOnyomi: 'チ', cleanKunyomi: 'ね、あたい',
    strokeCount: 10, radical: '人', radicalName: 'Ninben (Orang)',
    strokeOrderGuide: ['1-2. Radikal orang (亻) di kiri', '3-10. Lurus (直) di kanan'],
    examples: [
      { word: '値段', reading: 'ねだん (Nedan)', meaningId: 'Harga' },
      { word: '価値', reading: 'かち (Kachi)', meaningId: 'Nilai' },
      { word: '値下げ', reading: 'ねさげ (Nesage)', meaningId: 'Penurunan / Potongan harga' }
    ],
    sentences: [{ japanese: 'レジへ行く前に商品の値段を確かめます。', furigana: 'レジ へ いく まえ に しょうひん の ねだん を たしかめます。', romaji: 'Reji e iku mae ni shouhin no nedan o tashikamemasu.', indonesian: 'Sebelum ke kasir pastikan dahulu harga barangnya.' }],
    relatedKanji: ['段', '価', '直']
  },
  {
    id: 'k-n3-91', kanji: '益', level: 'N3', meaningId: 'Keuntungan, Manfaat',
    onyomi: ['エキ', 'ヤク'], kunyomi: [], primaryReading: 'えき',
    cleanOnyomi: 'エキ、ヤク', cleanKunyomi: '',
    strokeCount: 10, radical: '皿', radicalName: 'Sara (Piring)',
    strokeOrderGuide: ['1-5. Titik dan delapan terbalik di atas', '6-10. Wadah piring (皿) di bawah'],
    examples: [
      { word: '利益', reading: 'りえき (Rieki)', meaningId: 'Keuntungan / Laba usaha' },
      { word: '有益', reading: 'ゆうえき (Yuueki)', meaningId: 'Bermanfaat / Berguna' }
    ],
    sentences: [{ japanese: 'コストを減らして会社の利益を増やします。', furigana: 'コスト を へらして かいしゃ の りえき を ふやします。', romaji: 'Kosuto o herashite kaisha no rieki o fuyashimasu.', indonesian: 'Mengurangi biaya untuk meningkatkan keuntungan perusahaan.' }],
    relatedKanji: ['損', '利', '有']
  },
  {
    id: 'k-n3-92', kanji: '損', level: 'N3', meaningId: 'Rugi, Kerugian, Kerusakan',
    onyomi: ['ソン'], kunyomi: ['そこ・なう', 'そこ・ねる'], primaryReading: 'そん',
    cleanOnyomi: 'ソン', cleanKunyomi: 'そこなう、そこねる',
    strokeCount: 13, radical: '手', radicalName: 'Tehen (Tangan)',
    strokeOrderGuide: ['1-3. Radikal tangan (扌) di kiri', '4-13. Anggota (員) di kanan'],
    examples: [
      { word: '損', reading: 'そん (Son)', meaningId: 'Rugi' },
      { word: '損害', reading: 'そんがい (Songai)', meaningId: 'Kerugian materi' },
      { word: '破損', reading: 'はそん (Hason)', meaningId: 'Kerusakan barang/kemasan' }
    ],
    sentences: [{ japanese: '運ぶ途中で荷物を破損しないように気をつけます。', furigana: 'はこぶ とちゅう で にもつ を はそん しない よう に き を つけます。', romaji: 'Hakobu tochuu de nimotsu o hason shinai you ni ki o tsukemasu.', indonesian: 'Berhati-hatilah agar paket tidak rusak selama proses pengangkutan.' }],
    relatedKanji: ['益', '破', '員']
  },
  {
    id: 'k-n3-93', kanji: '株', level: 'N3', meaningId: 'Saham, Perseroan (KK), Tunggul pohon',
    onyomi: ['シュ'], kunyomi: ['かぶ'], primaryReading: 'かぶ',
    cleanOnyomi: 'シュ', cleanKunyomi: 'かぶ',
    strokeCount: 10, radical: '木', radicalName: 'Kihen (Pohon)',
    strokeOrderGuide: ['1-4. Pohon (木) di kiri', '5-10. Merah marun (朱) di kanan'],
    examples: [
      { word: '株式会社', reading: 'かぶしきがいしゃ (Kabushiki gaisha)', meaningId: 'Perusahaan Terbatas (PT / Co., Ltd.)' },
      { word: '株価', reading: 'かぶか (Kabuka)', meaningId: 'Harga saham' }
    ],
    sentences: [{ japanese: '私が働いている会社は東京の株式会社です。', furigana: 'わたし が はたらいて いる かいしゃ は とうきょう の かぶしきがいしゃ です。', romaji: 'Watashi ga hataraite iru kaisha wa Toukyou no kabushiki gaisha desu.', indonesian: 'Perusahaan tempat saya bekerja adalah perseroan terbatas di Tokyo.' }],
    relatedKanji: ['社', '会', '木']
  },
  {
    id: 'k-n3-94', kanji: '資', level: 'N3', meaningId: 'Sumber daya, Modal, Dokumen/Data',
    onyomi: ['シ'], kunyomi: [], primaryReading: 'し',
    cleanOnyomi: 'シ', cleanKunyomi: '',
    strokeCount: 13, radical: '貝', radicalName: 'Kai (Kerang/Uang)',
    strokeOrderGuide: ['1-6. Berikutnya (次) di atas', '7-13. Kerang (貝) di bawah'],
    examples: [
      { word: '資料', reading: 'しりょう (Shiryou)', meaningId: 'Materi rapat / Dokumen referensi' },
      { word: '資格', reading: 'しかく (Shikaku)', meaningId: 'Sertifikasi / Kualifikasi profesi' },
      { word: '資源', reading: 'しげん (Shigen)', meaningId: 'Sumber daya alam' }
    ],
    sentences: [{ japanese: '明日の会議で使う資料を十部印刷しました。', furigana: 'あした の かいぎ で つかう しりょう を じゅうぶ いんさつ しました。', romaji: 'Ashita no kaigi de tsukau shiryou o juubu insatsu shimashita.', indonesian: 'Saya mencetak sepuluh rangkap materi untuk rapat besok.' }],
    relatedKanji: ['料', '源', '次']
  },
  {
    id: 'k-n3-95', kanji: '財', level: 'N3', meaningId: 'Harta, Kekayaan, Dompet',
    onyomi: ['ザイ', 'サイ'], kunyomi: [], primaryReading: 'ざい',
    cleanOnyomi: 'ザイ、サイ', cleanKunyomi: '',
    strokeCount: 10, radical: '貝', radicalName: 'Kaihen (Kerang)',
    strokeOrderGuide: ['1-7. Kerang (貝) di kiri', '8-10. Bakat (才) di kanan'],
    examples: [
      { word: '財布', reading: 'さいふ (Saifu)', meaningId: 'Dompet' },
      { word: '財産', reading: 'ざいさん (Zaisan)', meaningId: 'Harta kekayaan / Aset' },
      { word: 'お財布', reading: 'おさいふ (Osaifu)', meaningId: 'Dompet (Sopan)' }
    ],
    sentences: [{ japanese: 'お財布の中に在留カードが入っています。', furigana: 'おさいふ の なか に ざいりゅう カード が はいって います。', romaji: 'Osaifu no naka ni zairyuu kaado ga haitte imasu.', indonesian: 'Di dalam dompet tersimpan kartu izin tinggal (Zairyu Card).' }],
    relatedKanji: ['資', '才', '貝']
  },
  {
    id: 'k-n3-96', kanji: '富', level: 'N3', meaningId: 'Kaya raya, Melimpah, Gunung Fuji',
    onyomi: ['フ', 'フウ'], kunyomi: ['と・む', 'とみ'], primaryReading: 'とみ',
    cleanOnyomi: 'フ、フウ', cleanKunyomi: 'とむ、とみ',
    strokeCount: 12, radical: '宀', radicalName: 'Ukanmuri (Atap)',
    strokeOrderGuide: ['1-3. Atap rumah (宀)', '4. Satu horizontal', '5-7. Mulut (口)', '8-12. Sawah (田)'],
    examples: [
      { word: '富士山', reading: 'ふじさん (Fujisan)', meaningId: 'Gunung Fuji' },
      { word: '豊富', reading: 'ほうふ (Houfu)', meaningId: 'Melimpah / Kaya pengalaman' }
    ],
    sentences: [{ japanese: '日本一高い山は静岡県と山梨県にある富士山です。', furigana: 'にほんいち たかい やま は しずおかけん と やまなしけん に ある ふじさん です。', romaji: 'Nihon-ichi takai yama wa Shizuoka-ken to Yamanashi-ken ni aru Fujisan desu.', indonesian: 'Gunung tertinggi di Jepang adalah Gunung Fuji di Prefektur Shizuoka dan Yamanashi.' }],
    relatedKanji: ['山', '財', '貧']
  },
  {
    id: 'k-n3-97', kanji: '貧', level: 'N3', meaningId: 'Miskin, Kekurangan',
    onyomi: ['ヒン', 'ビン'], kunyomi: ['まず・しい'], primaryReading: 'まずしい',
    cleanOnyomi: 'ヒン、ビン', cleanKunyomi: 'まずしい',
    strokeCount: 11, radical: '貝', radicalName: 'Kai (Kerang/Uang)',
    strokeOrderGuide: ['1-4. Membagi (分) di atas', '5-11. Kerang (貝) di bawah'],
    examples: [
      { word: '貧しい', reading: 'まずしい (Mazushii)', meaningId: 'Miskin / Kekurangan' },
      { word: '貧血', reading: 'ひんけつ (Hinketsu)', meaningId: 'Anemia / Kurang darah' }
    ],
    sentences: [{ japanese: '貧血を防ぐために鉄分が多い食事をとります。', furigana: 'ひんけつ を ふせぐ ため に てつぶん が おおい しょくじ を とります。', romaji: 'Hinketsu o fusegu tame ni tetsubun ga ooi shokuji o torimasu.', indonesian: 'Untuk mencegah anemia, konsumsilah makanan yang kaya zat besi.' }],
    relatedKanji: ['富', '血', '分']
  },
  {
    id: 'k-n3-98', kanji: '貿', level: 'N3', meaningId: 'Perdagangan, Ekspor-Impor',
    onyomi: ['ボウ'], kunyomi: [], primaryReading: 'ぼう',
    cleanOnyomi: 'ボウ', cleanKunyomi: '',
    strokeCount: 12, radical: '貝', radicalName: 'Kai (Kerang/Uang)',
    strokeOrderGuide: ['1-5. Komponen menukar atas (卯)', '6-12. Kerang (貝) di bawah'],
    examples: [
      { word: '貿易', reading: 'ぼうえき (Boueki)', meaningId: 'Perdagangan internasional' },
      { word: '貿易会社', reading: 'ぼうえきがいしゃ (Boueki gaisha)', meaningId: 'Perusahaan ekspor-impor' }
    ],
    sentences: [{ japanese: '日本とインドネシアの貿易はとても盛んです。', furigana: 'にほん と インドネシア の ぼうえき は とても さかん です。', romaji: 'Nihon to Indoneshia no boueki wa totemo sakan desu.', indonesian: 'Perdagangan antara Jepang dan Indonesia sangat aktif.' }],
    relatedKanji: ['易', '輸', '商']
  },
  {
    id: 'k-n3-99', kanji: '輸', level: 'N3', meaningId: 'Mengangkut, Ekspor, Impor',
    onyomi: ['ユ'], kunyomi: [], primaryReading: 'ゆ',
    cleanOnyomi: 'ユ', cleanKunyomi: '',
    strokeCount: 16, radical: '車', radicalName: 'Kurumahen (Kendaraan)',
    strokeOrderGuide: ['1-7. Kendaraan (車) di kiri', '8-16. Manusia dan pisau/perahu (俞) di kanan'],
    examples: [
      { word: '輸出', reading: 'ゆしゅつ (Yushutsu)', meaningId: 'Ekspor (Mengirim keluar negeri)' },
      { word: '輸入', reading: 'ゆにゅう (Yunyuu)', meaningId: 'Impor (Memasukkan dari luar negeri)' },
      { word: '輸送', reading: 'ゆそう (Yusou)', meaningId: 'Transportasi logistik kargo' }
    ],
    sentences: [{ japanese: '日本は自動車を世界中の国へ輸出しています。', furigana: 'にほん は じどうしゃ を せかいじゅう の くに へ ゆしゅつ して います。', romaji: 'Nihon wa jidousha o sekaijuu no kuni e yushutsu shite imasu.', indonesian: 'Jepang mengekspor mobil ke berbagai negara di seluruh dunia.' }],
    relatedKanji: ['車', '出', '入']
  },
  {
    id: 'k-n3-100', kanji: '営', level: 'N3', meaningId: 'Mengelola usaha, Operasional bisnis',
    onyomi: ['エイ'], kunyomi: ['いとな・む'], primaryReading: 'えい',
    cleanOnyomi: 'エイ', cleanKunyomi: 'いとなむ',
    strokeCount: 12, radical: '口', radicalName: 'Kuchi (Mulut)',
    strokeOrderGuide: ['1-5. Tiga titik dan atap (⺍+冖)', '6-12. Dua kotak mulut bersambung (呂)'],
    examples: [
      { word: '営業', reading: 'えいぎょう (Eigyou)', meaningId: 'Operasional toko/kantor / Pemasaran (Sales)' },
      { word: '営業時間', reading: 'えいぎょうじかん (Eigyou jikan)', meaningId: 'Jam buka operasional' },
      { word: '経営', reading: 'けいえい (Keiei)', meaningId: 'Manajemen perusahaan' }
    ],
    sentences: [{ japanese: 'このお店の営業時間は午前九時から午後九時までです。', furigana: 'この おみせ の えいぎょう じかん は ごぜん くじ から ごご くじ まで です。', romaji: 'Kono omise no eigyou jikan wa gozen kuji kara gogo kuji made desu.', indonesian: 'Jam buka toko ini dari pukul sembilan pagi hingga sembilan malam.' }],
    relatedKanji: ['業', '経', '店']
  },
  {
    id: 'k-n3-101', kanji: '商', level: 'N3', meaningId: 'Berdagang, Bisnis, Barang dagang',
    onyomi: ['ショウ'], kunyomi: ['あきな・う'], primaryReading: 'しょう',
    cleanOnyomi: 'ショウ', cleanKunyomi: 'あきなう',
    strokeCount: 11, radical: '口', radicalName: 'Kuchi (Mulut)',
    strokeOrderGuide: ['1-4. Berdiri atas (亠+八)', '5-6. Bingkai bawah', '7-11. Delapan dan mulut di dalam'],
    examples: [
      { word: '商品', reading: 'しょうひん (Shouhin)', meaningId: 'Barang dagangan / Produk' },
      { word: '商社', reading: 'しょうしゃ (Shousha)', meaningId: 'Perusahaan perdagangan (Trading house)' },
      { word: '商店街', reading: 'しょうてんがい (Shoutengai)', meaningId: 'Kawasan pertokoan' }
    ],
    sentences: [{ japanese: '棚の商品の在庫を数えて補充します。', furigana: 'たな の しょうひん の ざいこ を かぞえて ほじゅう します。', romaji: 'Tana no shouhin no zaiko o kazoete hojuu shimasu.', indonesian: 'Hitung stok barang dagangan di rak dan isi ulang.' }],
    relatedKanji: ['品', '店', '売']
  },
  {
    id: 'k-n3-102', kanji: '労', level: 'N3', meaningId: 'Tenaga kerja, Bekerja keras',
    onyomi: ['ロウ'], kunyomi: [], primaryReading: 'ろう',
    cleanOnyomi: 'ロウ', cleanKunyomi: '',
    strokeCount: 7, radical: '力', radicalName: 'Chikara (Tenaga)',
    strokeOrderGuide: ['1-5. Tiga titik dan atap (⺍+冖)', '6-7. Tenaga (力) di bawah'],
    examples: [
      { word: '労働', reading: 'ろうどう (Roudou)', meaningId: 'Tenaga kerja / Ketenagakerjaan' },
      { word: '疲労', reading: 'ひろう (Hirou)', meaningId: 'Kelelahan kerja' },
      { word: 'ご苦労様', reading: 'ごくろうさま (Gokurousama)', meaningId: 'Terima kasih atas kerja kerasnya' }
    ],
    sentences: [{ japanese: '日本の労働基準法では働く時間が決められています。', furigana: 'にほん の ろうどう きじゅんほう で は はたらく じかん が きめられて います。', romaji: 'Nihon no roudou kijunhou de wa hataraku jikan ga kimerarete imasu.', indonesian: 'Dalam Undang-Undang Standar Ketenagakerjaan Jepang jam kerja telah ditetapkan.' }],
    relatedKanji: ['働', '務', '力']
  },
  {
    id: 'k-n3-103', kanji: '務', level: 'N3', meaningId: 'Tugas, Kewajiban kerja, Melayani',
    onyomi: ['ム'], kunyomi: ['つと・める'], primaryReading: 'つとめる',
    cleanOnyomi: 'ム', cleanKunyomi: 'つとめる',
    strokeCount: 11, radical: '力', radicalName: 'Chikara (Tenaga)',
    strokeOrderGuide: ['1-5. Tombak/予 di kiri atas', '6-9. Langkah dan tenaga kiri bawah', '10-11. Ketuk (攵) kanan atas'],
    examples: [
      { word: '業務', reading: 'ぎょうむ (Gyoumu)', meaningId: 'Tugas operasional kerja' },
      { word: '勤務', reading: 'きんむ (Kinmu)', meaningId: 'Shift kerja / Dinas kerja' },
      { word: '事務所', reading: 'じむしょ (Jimusho)', meaningId: 'Kantor administrasi' }
    ],
    sentences: [{ japanese: '次のシフトのスタッフに業務を引き継ぎます。', furigana: 'つぎ の シフト の スタッフ に ぎょうむ を ひきつぎます。', romaji: 'Tsugi no shifuto no sutaffu ni gyoumu o hikitsugimasu.', indonesian: 'Serah terimakan tugas kerja kepada staf shift berikutnya.' }],
    relatedKanji: ['業', '事', '労']
  },
  {
    id: 'k-n3-104', kanji: '法', level: 'N3', meaningId: 'Hukum, Metode, Cara',
    onyomi: ['ホウ'], kunyomi: [], primaryReading: 'ほう',
    cleanOnyomi: 'ホウ', cleanKunyomi: '',
    strokeCount: 8, radical: '水', radicalName: 'Sanzui (Air)',
    strokeOrderGuide: ['1-3. Tiga titik air (氵) di kiri', '4-8. Pergi/lalu (去) di kanan'],
    examples: [
      { word: '方法', reading: 'ほうほう (Houhou)', meaningId: 'Cara / Metode' },
      { word: '法律', reading: 'ほうりつ (Houritsu)', meaningId: 'Hukum / Undang-undang' },
      { word: '文法', reading: 'ぶんぽう (Bunpou)', meaningId: 'Tata bahasa (Grammar)' }
    ],
    sentences: [{ japanese: '新しい機械の使い方の方法をメモしました。', furigana: 'あたらしい きかい の つかいかた の ほうほう を メモ しました。', romaji: 'Atarashii kikai no tsukaikata no houhou o memo shimashita.', indonesian: 'Saya mencatat cara penggunaan mesin yang baru.' }],
    relatedKanji: ['律', '文', '去']
  },
  {
    id: 'k-n3-105', kanji: '律', level: 'N3', meaningId: 'Hukum, Aturan, Disiplin',
    onyomi: ['リツ', 'リチ'], kunyomi: [], primaryReading: 'りつ',
    cleanOnyomi: 'リツ、リチ', cleanKunyomi: '',
    strokeCount: 9, radical: '彳', radicalName: 'Gyou-ninben (Langkah)',
    strokeOrderGuide: ['1-3. Langkah kiri (彳)', '4-9. Kuas (聿) di kanan'],
    examples: [
      { word: '法律', reading: 'ほうりつ (Houritsu)', meaningId: 'Undang-undang / Hukum' },
      { word: '規律', reading: 'きりつ (Kiritsu)', meaningId: 'Disiplin / Tata tertib' }
    ],
    sentences: [{ japanese: '外国人も日本の法律を守って生活します。', furigana: 'がいこくじん も にほん の ほうりつ を まもって せいかつ します。', romaji: 'Gaikokujin mo Nihon no houritsu o mamotte seikatsu shimasu.', indonesian: 'Warga asing pun menjalani hidup di Jepang dengan mematuhi hukum Jepang.' }],
    relatedKanji: ['法', '規', '則']
  },
  {
    id: 'k-n3-106', kanji: '令', level: 'N3', meaningId: 'Perintah, Aturan, Reiwa',
    onyomi: ['レイ'], kunyomi: [], primaryReading: 'れい',
    cleanOnyomi: 'レイ', cleanKunyomi: '',
    strokeCount: 5, radical: '人', radicalName: 'Hito-yane (Atap)',
    strokeOrderGuide: ['1-2. Atap manusia (人)', '3. Titik tengah', '4. Garis siku kiri bawah', '5. Titik bawah'],
    examples: [
      { word: '令和', reading: 'れいわ (Reiwa)', meaningId: 'Era Reiwa (Era Jepang saat ini)' },
      { word: '命令', reading: 'めいれい (Meirei)', meaningId: 'Perintah / Instruksi atasan' }
    ],
    sentences: [{ japanese: '今は日本の令和の時代です。', furigana: 'いま は にほん の れいわ の じだい です。', romaji: 'Ima wa Nihon no Reiwa no jidai desu.', indonesian: 'Sekarang adalah era Reiwa di Jepang.' }],
    relatedKanji: ['冷', '和', '法']
  },
  {
    id: 'k-n3-107', kanji: '憲', level: 'N3', meaningId: 'Konstitusi, Undang-Undang Dasar',
    onyomi: ['ケン'], kunyomi: [], primaryReading: 'けん',
    cleanOnyomi: 'ケン', cleanKunyomi: '',
    strokeCount: 16, radical: '心', radicalName: 'Kokoro (Hati)',
    strokeOrderGuide: ['1-3. Atap rumah (宀)', '4-7. Tanah dan dua garis horizontal', '8-12. Mata jaring (罒)', '13-16. Hati (心)'],
    examples: [
      { word: '憲法', reading: 'けんぽう (Kenpou)', meaningId: 'Konstitusi / UUD' }
    ],
    sentences: [{ japanese: '憲法で国民の基本的な権利が守られています。', furigana: 'けんぽう で こくみん の きほんてき な けんり が まもられて います。', romaji: 'Kenpou de kokumin no kihonteki na kenri ga mamorarete imasu.', indonesian: 'Hak-hak dasar warga negara dilindungi oleh konstitusi.' }],
    relatedKanji: ['法', '心', '政']
  },
  {
    id: 'k-n3-108', kanji: '政', level: 'N3', meaningId: 'Politik, Pemerintahan',
    onyomi: ['セイ', 'ショウ'], kunyomi: ['まつりごと'], primaryReading: 'せい',
    cleanOnyomi: 'セイ、ショウ', cleanKunyomi: 'まつりごと',
    strokeCount: 9, radical: '攴', radicalName: 'Bokuzukuri (Ketuk)',
    strokeOrderGuide: ['1-5. Benar (正) di kiri', '6-9. Ketuk (攵) di kanan'],
    examples: [
      { word: '政治', reading: 'せいじ (Seiji)', meaningId: 'Politik' },
      { word: '政府', reading: 'せいふ (Seifu)', meaningId: 'Pemerintah' },
      { word: '行政', reading: 'ぎょうせい (Gyousei)', meaningId: 'Administrasi pemerintahan' }
    ],
    sentences: [{ japanese: 'ニュースで日本の経済と政治について聞きました。', furigana: 'ニュース で にほん の けいざい と せいじ に ついて ききました。', romaji: 'Nyuusu de Nihon no keizai to seiji ni tsuite kikimashita.', indonesian: 'Saya mendengar berita tentang ekonomi dan politik Jepang.' }],
    relatedKanji: ['府', '治', '正']
  },
  {
    id: 'k-n3-109', kanji: '挙', level: 'N3', meaningId: 'Mengangkat (Tangan), Mencalonkan, Contoh',
    onyomi: ['キョ'], kunyomi: ['あ・げる', 'あ・がる'], primaryReading: 'あげる',
    cleanOnyomi: 'キョ', cleanKunyomi: 'あげる、あがる',
    strokeCount: 10, radical: '手', radicalName: 'Te (Tangan)',
    strokeOrderGuide: ['1-3. Tiga titik atas', '4-5. Atap/satu', '6-7. Atap lebar', '8-10. Tangan (手) di bawah'],
    examples: [
      { word: '選挙', reading: 'せんきょ (Senkyo)', meaningId: 'Pemilihan umum' },
      { word: '挙げる', reading: 'あげる (Ageru)', meaningId: 'Mengangkat tangan / Memberi contoh' }
    ],
    sentences: [{ japanese: '質問がある人は手を挙げてください。', furigana: 'しつもん が ある ひと は て を あげて ください。', romaji: 'Shitsumon ga aru hito wa te o agete kudasai.', indonesian: 'Bagi yang memiliki pertanyaan silakan angkat tangan.' }],
    relatedKanji: ['選', '手', '政']
  },
  {
    id: 'k-n3-110', kanji: '議', level: 'N3', meaningId: 'Rapat, Musyawarah, Diskusi',
    onyomi: ['ギ'], kunyomi: [], primaryReading: 'ぎ',
    cleanOnyomi: 'ギ', cleanKunyomi: '',
    strokeCount: 20, radical: '言', radicalName: 'Gonben (Kata)',
    strokeOrderGuide: ['1-7. Radikal kata (言) di kiri', '8-20. Keadilan (義) di kanan'],
    examples: [
      { word: '会議', reading: 'かいぎ (Kaigi)', meaningId: 'Rapat / Meeting' },
      { word: '会議室', reading: 'かいぎしつ (Kaigishitsu)', meaningId: 'Ruang rapat' },
      { word: '議論', reading: 'ぎろん (Giron)', meaningId: 'Diskusi / Debat' }
    ],
    sentences: [{ japanese: '朝の九時から二階の会議室でミーティングがあります。', furigana: 'あさ の くじ から にかい の かいぎしつ で ミーティング が あります。', romaji: 'Asa no kuji kara nikai no kaigishitsu de miitingu ga arimasu.', indonesian: 'Mulai pukul sembilan pagi ada rapat di ruang rapat lantai dua.' }],
    relatedKanji: ['会', '室', '論']
  },
  {
    id: 'k-n3-111', kanji: '討', level: 'N3', meaningId: 'Mendiskusikan, Menginvestigasi',
    onyomi: ['トウ'], kunyomi: ['う・つ'], primaryReading: 'とう',
    cleanOnyomi: 'トウ', cleanKunyomi: 'うつ',
    strokeCount: 10, radical: '言', radicalName: 'Gonben (Kata)',
    strokeOrderGuide: ['1-7. Radikal kata (言) di kiri', '8-10. Ukuran tangan (寸) di kanan'],
    examples: [
      { word: '検討', reading: 'けんとう (Kentou)', meaningId: 'Pertimbangan / Kajian mendalam' },
      { word: '討論', reading: 'とうろん (Touron)', meaningId: 'Diskusi / Debat resmi' }
    ],
    sentences: [{ japanese: '新しい提案についてチーム全員で検討します。', furigana: 'あたらしい ていあん に ついて チーム ぜんいん で けんとう します。', romaji: 'Atarashii teian ni tsuite chiimu zen-in de kentou shimasu.', indonesian: 'Seluruh tim mengkaji usulan baru tersebut bersama-sama.' }],
    relatedKanji: ['議', '論', '案']
  },
  {
    id: 'k-n3-112', kanji: '論', level: 'N3', meaningId: 'Teori, Argumen, Membahas',
    onyomi: ['ロン'], kunyomi: [], primaryReading: 'ろん',
    cleanOnyomi: 'ロン', cleanKunyomi: '',
    strokeCount: 15, radical: '言', radicalName: 'Gonben (Kata)',
    strokeOrderGuide: ['1-7. Radikal kata (言) di kiri', '8-15. Gulungan buku (侖) di kanan'],
    examples: [
      { word: 'もちろん / 勿論', reading: 'もちろん (Mochiron)', meaningId: 'Tentu saja' },
      { word: '議論', reading: 'ぎろん (Giron)', meaningId: 'Diskusi / Pembahasan' },
      { word: '結論', reading: 'けつろん (Ketsuron)', meaningId: 'Kesimpulan' }
    ],
    sentences: [{ japanese: 'みんなで意見を出し合って結論を出しました。', furigana: 'みんな で いけん を だしあって けつろん を だしました。', romaji: 'Minna de iken o dashiatte ketsuron o dashimashita.', indonesian: 'Semua orang saling menyampaikan pendapat lalu menarik kesimpulan.' }],
    relatedKanji: ['議', '討', '結']
  },
  {
    id: 'k-n3-113', kanji: '説', level: 'N3', meaningId: 'Menjelaskan, Teori/Pendapat',
    onyomi: ['セツ', 'ゼイ'], kunyomi: ['と・く'], primaryReading: 'せつ',
    cleanOnyomi: 'セツ、ゼイ', cleanKunyomi: 'とく',
    strokeCount: 14, radical: '言', radicalName: 'Gonben (Kata)',
    strokeOrderGuide: ['1-7. Radikal kata (言) di kiri', '8-14. Menukar (兌) di kanan'],
    examples: [
      { word: '説明', reading: 'せつめい (Setsumei)', meaningId: 'Penjelasan' },
      { word: '説明書', reading: 'せつめいしょ (Setsumeisho)', meaningId: 'Buku panduan (Manual book)' },
      { word: '小説', reading: 'しょうせつ (Shousetsu)', meaningId: 'Novel' }
    ],
    sentences: [{ japanese: '新しい機械を使う前に説明書を読みます。', furigana: 'あたらしい きかい を つかう まえ に せつめいしょ を よみます。', romaji: 'Atarashii kikai o tsukau mae ni setsumeisho o yomimasu.', indonesian: 'Sebelum memakai mesin baru saya membaca buku panduannya.' }],
    relatedKanji: ['明', '書', '言']
  },
  {
    id: 'k-n3-114', kanji: '賛', level: 'N3', meaningId: 'Setuju, Mendukung, Memuji',
    onyomi: ['サン'], kunyomi: [], primaryReading: 'さん',
    cleanOnyomi: 'サン', cleanKunyomi: '',
    strokeCount: 15, radical: '貝', radicalName: 'Kai (Kerang)',
    strokeOrderGuide: ['1-8. Dua kali suami/suami kembar (夫+夫) di atas', '9-15. Kerang (貝) di bawah'],
    examples: [
      { word: '賛成', reading: 'さんせい (Sansei)', meaningId: 'Setuju / Mendukung' },
      { word: '賛否', reading: 'さんぴ (Sanpi)', meaningId: 'Pro dan kontra' }
    ],
    sentences: [{ japanese: '私はその改善案に大賛成です。', furigana: 'わたし は その かいぜんあん に だいさんせい です。', romaji: 'Watashi wa sono kaizen-an ni daisansei desu.', indonesian: 'Saya sangat setuju dengan usulan perbaikan tersebut.' }],
    relatedKanji: ['否', '成', '案']
  },
  {
    id: 'k-n3-115', kanji: '否', level: 'N3', meaningId: 'Tidak, Menolak, Negatif',
    onyomi: ['ヒ'], kunyomi: ['いな'], primaryReading: 'ひ',
    cleanOnyomi: 'ヒ', cleanKunyomi: 'いな',
    strokeCount: 7, radical: '口', radicalName: 'Kuchi (Mulut)',
    strokeOrderGuide: ['1-4. Tidak (不) di atas', '5-7. Kotak mulut (口) di bawah'],
    examples: [
      { word: '否定', reading: 'ひてい (Hitei)', meaningId: 'Penolakan / Penyangkalan' },
      { word: '賛否', reading: 'さんぴ (Sanpi)', meaningId: 'Setuju dan tidak setuju (Pro-kontra)' },
      { word: '可否', reading: 'かひ (Kahi)', meaningId: 'Boleh tidaknya / Kelayakan' }
    ],
    sentences: [{ japanese: 'どんな意見でも最初から否定してはいけません。', furigana: 'どんな いけん でも さいしょ から ひてい して は いけません。', romaji: 'Donna iken demo saisho kara hitei shite wa ikemasen.', indonesian: 'Pendapat apa pun tidak boleh langsung ditolak sejak awal.' }],
    relatedKanji: ['賛', '不', '定']
  },
  {
    id: 'k-n3-116', kanji: '希', level: 'N3', meaningId: 'Harapan, Keinginan, Langka',
    onyomi: ['キ'], kunyomi: ['まれ'], primaryReading: 'き',
    cleanOnyomi: 'キ', cleanKunyomi: 'まれ',
    strokeCount: 7, radical: '巾', radicalName: 'Haba (Kain)',
    strokeOrderGuide: ['1-2. Silang atas (メ)', '3. Sapuan miring kiri', '4. Horizontal', '5-7. Kain (巾) di bawah'],
    examples: [
      { word: '希望', reading: 'きぼう (Kibou)', meaningId: 'Harapan / Keinginan' },
      { word: '希望休', reading: 'きぼうきゅう (Kiboukyuu)', meaningId: 'Pengajuan hari libur yang diinginkan (Shift)' }
    ],
    sentences: [{ japanese: '面接で日本へ来て働きたい希望を話しました。', furigana: 'めんせつ で にほん へ きて はたらきたい きぼう を はなしました。', romaji: 'Mensetsu de Nihon e kite hatarakitai kibou o hanashimashita.', indonesian: 'Saat wawancara saya menyampaikan harapan ingin datang dan bekerja di Jepang.' }],
    relatedKanji: ['望', '願', '休']
  },
  {
    id: 'k-n3-117', kanji: '望', level: 'N3', meaningId: 'Berharap, Memandang jauh',
    onyomi: ['ボウ', 'モウ'], kunyomi: ['のぞ・む'], primaryReading: 'のぞむ',
    cleanOnyomi: 'ボウ、モウ', cleanKunyomi: 'のぞむ',
    strokeCount: 11, radical: '月', radicalName: 'Tsuki (Bulan)',
    strokeOrderGuide: ['1-3. Hilang (亡) kiri atas', '4-7. Bulan (月) kanan atas', '8-11. Raja (王) di bawah'],
    examples: [
      { word: '希望', reading: 'きぼう (Kibou)', meaningId: 'Harapan / Keinginan' },
      { word: '展望台', reading: 'てんぼうだい (Tenboudai)', meaningId: 'Dek observasi pemandangan' },
      { word: '望む', reading: 'のぞむ (Nozomu)', meaningId: 'Mengharapkan' }
    ],
    sentences: [{ japanese: '来月の希望休をシフト表に書きました。', furigana: 'らいげつ の きぼうきゅう を シフトひょう に かきました。', romaji: 'Raigetsu no kiboukyuu o shifutohyou ni kakimashita.', indonesian: 'Saya menulis permohonan hari libur bulan depan di tabel shift.' }],
    relatedKanji: ['希', '王', '台']
  },
  {
    id: 'k-n3-118', kanji: '期', level: 'N3', meaningId: 'Periode, Masa, Batas waktu, Berharap',
    onyomi: ['キ', 'ゴ'], kunyomi: [], primaryReading: 'き',
    cleanOnyomi: 'キ、ゴ', cleanKunyomi: '',
    strokeCount: 12, radical: '月', radicalName: 'Tsuki (Bulan)',
    strokeOrderGuide: ['1-8. Itu/dasar (其) di kiri', '9-12. Bulan (月) di kanan'],
    examples: [
      { word: '期待', reading: 'きたい (Kitai)', meaningId: 'Harapan / Ekspektasi' },
      { word: '期限', reading: 'きげん (Kigen)', meaningId: 'Batas waktu / Masa berlaku' },
      { word: '長期', reading: 'ちょうき (Chouki)', meaningId: 'Jangka panjang' }
    ],
    sentences: [{ japanese: '食品の賞味期限を毎日チェックしています。', furigana: 'しょくひん の しょうみきげん を まいにち チェック して います。', romaji: 'Shokuhin no shoumi kigen o mainichi chekku shite imasu.', indonesian: 'Saya mengecek tanggal kedaluwarsa makanan setiap hari.' }],
    relatedKanji: ['待', '短', '長']
  },
  {
    id: 'k-n3-119', kanji: '謝', level: 'N3', meaningId: 'Meminta maaf, Berterima kasih',
    onyomi: ['シャ'], kunyomi: ['あやま・る'], primaryReading: 'あやまる',
    cleanOnyomi: 'シャ', cleanKunyomi: 'あやまる',
    strokeCount: 17, radical: '言', radicalName: 'Gonben (Kata)',
    strokeOrderGuide: ['1-7. Radikal kata (言) di kiri', '8-14. Tubuh (身) di tengah', '15-17. Ukuran tangan (寸) di kanan'],
    examples: [
      { word: '感謝', reading: 'かんしゃ (Kansha)', meaningId: 'Rasa terima kasih mendalam' },
      { word: '謝る', reading: 'あやまる (Ayamaru)', meaningId: 'Meminta maaf' },
      { word: '謝罪', reading: 'しゃざい (Shazai)', meaningId: 'Permintaan maaf resmi' }
    ],
    sentences: [{ japanese: 'ミスをした時は素直に謝ることが大切です。', furigana: 'ミス を した とき は すなお に あやまる こと が たいせつ です。', romaji: 'Misu o shita toki wa sunao ni ayamaru koto ga taisetsu desu.', indonesian: 'Saat berbuat salah penting untuk segera meminta maaf dengan jujur.' }],
    relatedKanji: ['感', '言', '礼']
  },
  {
    id: 'k-n3-120', kanji: '信', level: 'N3', meaningId: 'Percaya, Kepercayaan, Sinyal/Pesan',
    onyomi: ['シン'], kunyomi: ['しん・じる'], primaryReading: 'しんじる',
    cleanOnyomi: 'シン', cleanKunyomi: 'しんじる',
    strokeCount: 9, radical: '人', radicalName: 'Ninben (Orang)',
    strokeOrderGuide: ['1-2. Radikal orang (亻) di kiri', '3-9. Perkataan (言) di kanan'],
    examples: [
      { word: '信じる', reading: 'しんじる (Shinjiru)', meaningId: 'Mempercayai' },
      { word: '信号', reading: 'しんごう (Shingou)', meaningId: 'Lampu lalu lintas' },
      { word: '自信', reading: 'じしん (Jishin)', meaningId: 'Percaya diri' }
    ],
    sentences: [{ japanese: '自分の力を信じて試験を受けます。', furigana: 'じぶん の ちから を しんじて しけん を うけます。', romaji: 'Jibun no chikara o shinjite shiken o ukemasu.', indonesian: 'Saya percaya pada kemampuan diri sendiri saat mengikuti ujian.' }],
    relatedKanji: ['頼', '言', '号']
  },
  {
    id: 'k-n3-121', kanji: '頼', level: 'N3', meaningId: 'Meminta tolong, Mengandalkan',
    onyomi: ['ライ'], kunyomi: ['たの・む', 'たよ・る'], primaryReading: 'たのむ',
    cleanOnyomi: 'ライ', cleanKunyomi: 'たのむ、たよる',
    strokeCount: 16, radical: '頁', radicalName: 'Oogai (Kepala)',
    strokeOrderGuide: ['1-7. Ikat (束) di kiri', '8-16. Kepala (頁) di kanan'],
    examples: [
      { word: '頼む', reading: 'たのむ (Tanomu)', meaningId: 'Meminta tolong / Memesan' },
      { word: '信頼', reading: 'しんらい (Shinrai)', meaningId: 'Kepercayaan (Trust)' },
      { word: '依頼', reading: 'いらい (Irai)', meaningId: 'Permintaan kerja / Order' }
    ],
    sentences: [{ japanese: '約束を守ることで職場の人からの信頼を得ます。', furigana: 'やくそく を まもる こと で しょくば の ひと から の しんらい を えます。', romaji: 'Yakusoku o mamoru koto de shokuba no hito kara no shinrai o emasu.', indonesian: 'Dengan menepati janji, kita memperoleh kepercayaan dari orang-orang di tempat kerja.' }],
    relatedKanji: ['信', '願', '束']
  },
  {
    id: 'k-n3-122', kanji: '努', level: 'N3', meaningId: 'Berusaha keras, Upaya',
    onyomi: ['ド'], kunyomi: ['つと・める'], primaryReading: 'ど',
    cleanOnyomi: 'ド', cleanKunyomi: 'つとめる',
    strokeCount: 7, radical: '力', radicalName: 'Chikara (Tenaga)',
    strokeOrderGuide: ['1-3. Wanita (女) kiri atas', '4-5. Tangan kanan (又) kanan atas', '6-7. Tenaga (力) di bawah'],
    examples: [
      { word: '努力', reading: 'どりょく (Doryoku)', meaningId: 'Usaha keras / Upaya' },
      { word: '努める', reading: 'つとめる (Tsutomeru)', meaningId: 'Berusaha sebaik mungkin' }
    ],
    sentences: [{ japanese: '毎日の努力がJLPT合格につながります。', furigana: 'まいにち の どりょく が JLPT ごうかく に つながります。', romaji: 'Mainichi no doryoku ga JLPT goukaku ni tsunagarimasu.', indonesian: 'Usaha keras setiap hari membawa pada kelulusan JLPT.' }],
    relatedKanji: ['力', '務', '働']
  },
  {
    id: 'k-n3-123', kanji: '根', level: 'N3', meaningId: 'Akar, Dasar, Ketekunan',
    onyomi: ['コン'], kunyomi: ['ね'], primaryReading: 'ね',
    cleanOnyomi: 'コン', cleanKunyomi: 'ね',
    strokeCount: 10, radical: '木', radicalName: 'Kihen (Pohon)',
    strokeOrderGuide: ['1-4. Pohon (木) di kiri', '5-10. Baik/berhenti (艮) di kanan'],
    examples: [
      { word: '根気', reading: 'こんき (Konki)', meaningId: 'Kesabaran & ketekunan' },
      { word: '屋根', reading: 'やね (Yane)', meaningId: 'Atap rumah' },
      { word: '根本', reading: 'こんぽん (Konpon)', meaningId: 'Akar masalah / Dasar' }
    ],
    sentences: [{ japanese: '根気よく練習を続ければ必ず上手になります。', furigana: 'こんき よく れんしゅう を つづければ かならず じょうず に なります。', romaji: 'Konki yoku renshuu o tsuzukereba kanarazu jouzu ni narimasu.', indonesian: 'Jika terus berlatih dengan tekun dan sabar, pasti akan menjadi mahir.' }],
    relatedKanji: ['本', '木', '屋']
  },
  {
    id: 'k-n3-124', kanji: '成', level: 'N3', meaningId: 'Menjadi, Berhasil, Tercapai',
    onyomi: ['セイ', 'ジョウ'], kunyomi: ['な・る', 'な・す'], primaryReading: 'せい',
    cleanOnyomi: 'セイ、ジョウ', cleanKunyomi: 'なる、なす',
    strokeCount: 6, radical: '戈', radicalName: 'Hoko (Tombak)',
    strokeOrderGuide: ['1. Horizontal atas', '2. Sapuan kiri', '3. Siku kait dalam', '4. Tombak panjang ke kanan bawah', '5. Sapuan miring kanan', '6. Titik atas kanan'],
    examples: [
      { word: '成功', reading: 'せいこう (Seikou)', meaningId: 'Keberhasilan / Sukses' },
      { word: '賛成', reading: 'さんせい (Sansei)', meaningId: 'Setuju' },
      { word: '成長', reading: 'せいちょう (Seichou)', meaningId: 'Pertumbuhan / Perkembangan diri' }
    ],
    sentences: [{ japanese: '日本での仕事を通じて大きく成長したいです。', furigana: 'にほん で の しごと を つうじて おおきく せいちょう したい です。', romaji: 'Nihon de no shigoto o tsuujite ookiku seichou shitai desu.', indonesian: 'Saya ingin berkembang pesat melalui pekerjaan di Jepang.' }],
    relatedKanji: ['功', '賛', '城']
  },
  {
    id: 'k-n3-125', kanji: '功', level: 'N3', meaningId: 'Prestasi, Jasa, Keberhasilan',
    onyomi: ['コウ', 'ク'], kunyomi: [], primaryReading: 'こう',
    cleanOnyomi: 'コウ、ク', cleanKunyomi: '',
    strokeCount: 5, radical: '力', radicalName: 'Chikara (Tenaga)',
    strokeOrderGuide: ['1-3. Pekerjaan/konstruksi (工) di kiri', '4-5. Tenaga (力) di kanan'],
    examples: [
      { word: '成功', reading: 'せいこう (Seikou)', meaningId: 'Sukses / Berhasil' },
      { word: '功績', reading: 'こうせき (Kouseki)', meaningId: 'Jasa prestasi' }
    ],
    sentences: [{ japanese: 'チームの協力のおかげでプロジェクトが成功しました。', furigana: 'チーム の きょうりょく の おかげ で プロジェクト が せいこう しました。', romaji: 'Chiimu no kyouryoku no okage de purojekuto ga seikou shimashita.', indonesian: 'Berkat kerja sama tim, proyek ini berhasil dengan sukses.' }],
    relatedKanji: ['成', '力', '工']
  }
];
