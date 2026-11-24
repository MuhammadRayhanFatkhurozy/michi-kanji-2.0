import { KanjiItem } from '../../types';

export const KANJI_N4_PART2: KanjiItem[] = [
  {
    id: 'k-n4-51', kanji: '府', level: 'N4', meaningId: 'Prefektur (Osaka/Kyoto), Kantor pemerintahan',
    onyomi: ['フ'], kunyomi: [], primaryReading: 'ふ',
    cleanOnyomi: 'フ', cleanKunyomi: '',
    strokeCount: 8, radical: '广', radicalName: 'Madare (Atap)',
    strokeOrderGuide: ['1-3. Atap luas (广)', '4-8. Menyerahkan/pemerintah (付) di dalam'],
    examples: [
      { word: '大阪府', reading: 'おおさかふ (Oosaka-fu)', meaningId: 'Prefektur Osaka' },
      { word: '京都府', reading: 'きょうとふ (Kyouto-fu)', meaningId: 'Prefektur Kyoto' },
      { word: '政府', reading: 'せいふ (Seifu)', meaningId: 'Pemerintah pusat' }
    ],
    sentences: [{ japanese: '私は来年大阪府の工場で働く予定です。', furigana: 'わたし は らいねん おおさかふ の こうじょう で はたらく よてい です。', romaji: 'Watashi wa rainen Oosaka-fu no koujou de hataraku yotei desu.', indonesian: 'Tahun depan saya berencana bekerja di pabrik di Prefektur Osaka.' }],
    relatedKanji: ['都', '県', '政']
  },
  {
    id: 'k-n4-52', kanji: '区', level: 'N4', meaningId: 'Distrik, Wilayah bagian kota',
    onyomi: ['ク'], kunyomi: [], primaryReading: 'く',
    cleanOnyomi: 'ク', cleanKunyomi: '',
    strokeCount: 4, radical: '匚', radicalName: 'Hakogamae (Kotak)',
    strokeOrderGuide: ['1. Horizontal atas', '2-3. Tanda silang (メ) di dalam', '4. Siku kiri bawah menutup'],
    examples: [
      { word: '区役所', reading: 'くやくしょ (Kuyakusho)', meaningId: 'Kantor kecamatan / Distrik' },
      { word: '新宿区', reading: 'しんじゅくく (Shinjuku-ku)', meaningId: 'Distrik Shinjuku' },
      { word: '区別', reading: 'くべつ (Kubetsu)', meaningId: 'Perbedaan / Klasifikasi' }
    ],
    sentences: [{ japanese: '日本に着いたら区役所で住民登録をします。', furigana: 'にほん に ついたら くやくしょ で じゅうみんとうろく を します。', romaji: 'Nihon ni tsuitara kuyakusho de juumin touroku o shimasu.', indonesian: 'Setelah tiba di Jepang saya mendaftar kependudukan di kantor distrik.' }],
    relatedKanji: ['市', '都', '別']
  },
  {
    id: 'k-n4-53', kanji: '港', level: 'N4', meaningId: 'Pelabuhan',
    onyomi: ['コウ'], kunyomi: ['みなと'], primaryReading: 'みなと',
    cleanOnyomi: 'コウ', cleanKunyomi: 'みなと',
    strokeCount: 12, radical: '水', radicalName: 'Sanzui (Air)',
    strokeOrderGuide: ['1-3. Tiga titik air (氵) di kiri', '4-12. Lorong/bersama (巷) di kanan'],
    examples: [
      { word: '空港', reading: 'くうこう (Kuukou)', meaningId: 'Bandara udara' },
      { word: '港', reading: 'みなと (Minato)', meaningId: 'Pelabuhan laut' },
      { word: '香港', reading: 'ほんこん (Honkon)', meaningId: 'Hong Kong' }
    ],
    sentences: [{ japanese: '羽田空港から電車でホテルへ行きます。', furigana: 'はねだ くうこう から でんしゃ で ホテル へ いきます。', romaji: 'Haneda kuukou kara densha de hoteru e ikimasu.', indonesian: 'Dari Bandara Haneda saya naik kereta ke hotel.' }],
    relatedKanji: ['空', '海', '船']
  },
  {
    id: 'k-n4-54', kanji: '館', level: 'N4', meaningId: 'Gedung publik, Balai, Aula',
    onyomi: ['カン'], kunyomi: ['やかた'], primaryReading: 'かん',
    cleanOnyomi: 'カン', cleanKunyomi: 'やかた',
    strokeCount: 16, radical: '食', radicalName: 'Shokuhen (Makanan)',
    strokeOrderGuide: ['1-8. Radikal makanan (飠) di kiri', '9-16. Pejabat/gedung (官) di kanan'],
    examples: [
      { word: '図書館', reading: 'としょかん (Toshokan)', meaningId: 'Perpustakaan' },
      { word: '映画館', reading: 'えいがかん (Eigakan)', meaningId: 'Bioskop' },
      { word: '旅館', reading: 'りょかん (Ryokan)', meaningId: 'Penginapan tradisional Jepang' }
    ],
    sentences: [{ japanese: '週末に友達と図書館で勉強しました。', furigana: 'しゅうまつ に ともだち と としょかん で べんきょう しました。', romaji: 'Shuumatsu ni tomodachi to toshokan de benkyou shimashita.', indonesian: 'Akhir pekan saya belajar di perpustakaan bersama teman.' }],
    relatedKanji: ['図', '書', '旅']
  },
  {
    id: 'k-n4-55', kanji: '園', level: 'N4', meaningId: 'Taman, Kebun, Tempat pendidikan anak',
    onyomi: ['エン'], kunyomi: ['その'], primaryReading: 'えん',
    cleanOnyomi: 'エン', cleanKunyomi: 'その',
    strokeCount: 13, radical: '囗', radicalName: 'Kunigamae (Batas)',
    strokeOrderGuide: ['1-2. Bingkai kotak luar (囗)', '3-12. Komponen pakaian (袁) di dalam', '13. Garis penutup bawah'],
    examples: [
      { word: '公園', reading: 'こうえん (Kouen)', meaningId: 'Taman umum' },
      { word: '動物園', reading: 'どうぶつえん (Doubutsuen)', meaningId: 'Kebun binatang' },
      { word: '保育園', reading: 'ほいくえん (Hoikuen)', meaningId: 'Tempat penitipan anak / TK' }
    ],
    sentences: [{ japanese: '家の近くの公園で毎朝ジョギングします。', furigana: 'いえ の ちかく の こうえん で まいあさ ジョギング します。', romaji: 'Ie no chikaku no kouen de maiasa jogingu shimasu.', indonesian: 'Setiap pagi saya jogging di taman dekat rumah.' }],
    relatedKanji: ['公', '遊', '国']
  },
  {
    id: 'k-n4-56', kanji: '庁', level: 'N4', meaningId: 'Kantor badan pemerintahan',
    onyomi: ['チョウ'], kunyomi: [], primaryReading: 'ちょう',
    cleanOnyomi: 'チョウ', cleanKunyomi: '',
    strokeCount: 5, radical: '广', radicalName: 'Madare (Atap)',
    strokeOrderGuide: ['1-3. Atap luas (广)', '4. Horizontal dalam', '5. Vertikal berkait (丁)'],
    examples: [
      { word: '都庁', reading: 'とちょう (Tochou)', meaningId: 'Kantor Pemerintah Metropolitan Tokyo' },
      { word: '県庁', reading: 'けんちょう (Kenchou)', meaningId: 'Kantor Gubernur Prefektur' },
      { word: '入管庁', reading: 'にゅうかんちょう (Nyuukanchou)', meaningId: 'Badan Layanan Imigrasi Jepang' }
    ],
    sentences: [{ japanese: '新宿にある東京都庁の展望室は無料です。', furigana: 'しんじゅく に ある とうきょうとちょう の てんぼうしつ は むりょう です。', romaji: 'Shinjuku ni aru Toukyou-tochou no tenboushitsu wa muryou desu.', indonesian: 'Ruang observasi di Gedung Pemerintah Tokyo di Shinjuku gratis.' }],
    relatedKanji: ['都', '県', '官']
  },
  {
    id: 'k-n4-57', kanji: '局', level: 'N4', meaningId: 'Biro, Kantor layanan, Bagian',
    onyomi: ['キョク'], kunyomi: [], primaryReading: 'きょく',
    cleanOnyomi: 'キョク', cleanKunyomi: '',
    strokeCount: 7, radical: '尸', radicalName: 'Shikabane (Atap)',
    strokeOrderGuide: ['1-3. Atap尸', '4. Garis lengkung berkait', '5-7. Kotak mulut (口) di dalam'],
    examples: [
      { word: '郵便局', reading: 'ゆうびんきょく (Yuubinkyoku)', meaningId: 'Kantor pos' },
      { word: '薬局', reading: 'やっきょく (Yakkyoku)', meaningId: 'Apotek' },
      { word: '結局', reading: 'けっきょく (Kekkyoku)', meaningId: 'Pada akhirnya' }
    ],
    sentences: [{ japanese: '郵便局へ行って荷物と手紙を出します。', furigana: 'ゆうびんきょく へ いって にもつ と てがみ を だします。', romaji: 'Yuubinkyoku e itte nimotsu to tegami o dashimasu.', indonesian: 'Saya pergi ke kantor pos untuk mengirim paket dan surat.' }],
    relatedKanji: ['薬', '送', '庁']
  },
  {
    id: 'k-n4-58', kanji: '宮', level: 'N4', meaningId: 'Istana, Kuil Shinto, Miya',
    onyomi: ['キュウ', 'グウ'], kunyomi: ['みや'], primaryReading: 'みや',
    cleanOnyomi: 'キュウ、グウ', cleanKunyomi: 'みや',
    strokeCount: 10, radical: '宀', radicalName: 'Ukanmuri (Atap)',
    strokeOrderGuide: ['1-3. Atap (宀)', '4-6. Kotak atas (口)', '7. Garis penghubung miring', '8-10. Kotak bawah (口)'],
    examples: [
      { word: 'お宮', reading: 'おみや (Omiya)', meaningId: 'Kuil Shinto' },
      { word: '明治神宮', reading: 'めいじじんぐう (Meiji Jinguu)', meaningId: 'Kuil Agung Meiji' },
      { word: '宮殿', reading: 'きゅうでん (Kyuuden)', meaningId: 'Istana kerajaan' }
    ],
    sentences: [{ japanese: 'お正月にみんなで明治神宮へ初詣に行きました。', furigana: 'おしょうがつ に みんな で めいじじんぐう へ はつもうで に いきました。', romaji: 'Oshougatsu ni minna de Meiji Jinguu e hatsumoude ni ikimashita.', indonesian: 'Pada Tahun Baru kami semua pergi kunjungan kuil pertama ke Kuil Meiji.' }],
    relatedKanji: ['寺', '神', '王']
  },
  {
    id: 'k-n4-59', kanji: '城', level: 'N4', meaningId: 'Kastil, Benteng',
    onyomi: ['ジョウ'], kunyomi: ['しろ'], primaryReading: 'しろ',
    cleanOnyomi: 'ジョウ', cleanKunyomi: 'しろ',
    strokeCount: 9, radical: '土', radicalName: 'Tsuchihen (Tanah)',
    strokeOrderGuide: ['1-3. Tanah (土) di kiri', '4-9. Menjadi/selesai (成) di kanan'],
    examples: [
      { word: 'お城', reading: 'おしろ (Oshiro)', meaningId: 'Kastil / Istana benteng' },
      { word: '大阪城', reading: 'おおさかじょう (Oosakajou)', meaningId: 'Kastil Osaka' },
      { word: '姫路城', reading: 'ひめじじょう (Himejijou)', meaningId: 'Kastil Himeji' }
    ],
    sentences: [{ japanese: '桜の季節の大阪城はとても綺麗です。', furigana: 'さくら の きせつ の おおさかじょう は とても きれい です。', romaji: 'Sakura no kisetsu no Oosakajou wa totemo kirei desu.', indonesian: 'Kastil Osaka pada musim sakura sangatlah indah.' }],
    relatedKanji: ['府', '宮', '土']
  },
  {
    id: 'k-n4-60', kanji: '岸', level: 'N4', meaningId: 'Pantai, Tepi laut/sungai',
    onyomi: ['ガン'], kunyomi: ['きし'], primaryReading: 'きし',
    cleanOnyomi: 'ガン', cleanKunyomi: 'きし',
    strokeCount: 8, radical: '山', radicalName: 'Yama (Gunung)',
    strokeOrderGuide: ['1-3. Gunung (山) di atas', '4-5. Tebing miring (厂)', '6-8. Kering/palang (干) di dalam'],
    examples: [
      { word: '海岸', reading: 'かいがん (Kaigan)', meaningId: 'Pantai / Pesisir laut' },
      { word: '向こう岸', reading: 'むこうぎし (Mukougishi)', meaningId: 'Seberang tepi sungai' }
    ],
    sentences: [{ japanese: '海岸を歩きながら夕日を見ました。', furigana: 'かいがん を あるきながら ゆうひ を みました。', romaji: 'Kaigan o arukinagara yuuhi o mimashita.', indonesian: 'Saya melihat matahari terbenam sambil berjalan di tepi pantai.' }],
    relatedKanji: ['海', '山', '川']
  },
  {
    id: 'k-n4-61', kanji: '坂', level: 'N4', meaningId: 'Tanjakan, Lereng',
    onyomi: ['ハン'], kunyomi: ['さか'], primaryReading: 'さか',
    cleanOnyomi: 'ハン', cleanKunyomi: 'さか',
    strokeCount: 7, radical: '土', radicalName: 'Tsuchihen (Tanah)',
    strokeOrderGuide: ['1-3. Tanah (土) di kiri', '4-7. Terbalik/lereng (反) di kanan'],
    examples: [
      { word: '坂', reading: 'さか (Saka)', meaningId: 'Tanjakan / Turunan' },
      { word: '坂道', reading: 'さかみち (Sakamichi)', meaningId: 'Jalan menanjak / menurun' },
      { word: '上り坂', reading: 'のぼりざか (Noborizaka)', meaningId: 'Jalan tanjakan' }
    ],
    sentences: [{ japanese: 'この坂を上ると学校が見えます。', furigana: 'この さか を のぼる と がっこう が みえます。', romaji: 'Kono saka o noboru to gakkou ga miemasu.', indonesian: 'Jika menaiki tanjakan ini sekolah akan terlihat.' }],
    relatedKanji: ['土', '道', '反']
  },
  {
    id: 'k-n4-62', kanji: '谷', level: 'N4', meaningId: 'Lembah',
    onyomi: ['コク'], kunyomi: ['たに'], primaryReading: 'たに',
    cleanOnyomi: 'コク', cleanKunyomi: 'たに',
    strokeCount: 7, radical: '谷', radicalName: 'Tani (Lembah)',
    strokeOrderGuide: ['1-2. Dua sapuan bukit kiri kanan atas', '3-4. Atap sungai (人) di tengah', '5-7. Mulut lembah (口) di bawah'],
    examples: [
      { word: '谷', reading: 'たに (Tani)', meaningId: 'Lembah' },
      { word: '渋谷', reading: 'しぶや (Shibuya)', meaningId: 'Shibuya (Area Tokyo)' },
      { word: '渓谷', reading: 'けいこく (Keikoku)', meaningId: 'Ngarai / Lembah sungai' }
    ],
    sentences: [{ japanese: '山と山の間に深い谷があります。', furigana: 'やま と やま の あいだ に ふかい たに が あります。', romaji: 'Yama to yama no aida ni fukai tani ga arimasu.', indonesian: 'Di antara gunung dan gunung terdapat lembah yang dalam.' }],
    relatedKanji: ['山', '川', '村']
  },
  {
    id: 'k-n4-63', kanji: '野', level: 'N4', meaningId: 'Padang rumput, Lapangan, Liar',
    onyomi: ['ヤ'], kunyomi: ['の'], primaryReading: 'の',
    cleanOnyomi: 'ヤ', cleanKunyomi: 'の',
    strokeCount: 11, radical: '里', radicalName: 'Satohen (Desa)',
    strokeOrderGuide: ['1-7. Desa (里) di kiri', '8-11. Memberi/tombak (予) di kanan'],
    examples: [
      { word: '野菜', reading: 'やさい (Yasai)', meaningId: 'Sayuran' },
      { word: '野球', reading: 'やきゅう (Yakyuu)', meaningId: 'Bisbol' },
      { word: '分野', reading: 'ぶんや (Bun-ya)', meaningId: 'Bidang keahlian' }
    ],
    sentences: [{ japanese: '健康のために毎日野菜を食べましょう。', furigana: 'けんこう の ため に まいにち やさい を たべましょう。', romaji: 'Kenkou no tame ni mainichi yasai o tabemashou.', indonesian: 'Demi kesehatan, ayo makan sayuran setiap hari.' }],
    relatedKanji: ['原', '里', '食']
  },
  {
    id: 'k-n4-64', kanji: '原', level: 'N4', meaningId: 'Asal, Lapangan luas, Dataran',
    onyomi: ['ゲン'], kunyomi: ['はら'], primaryReading: 'はら',
    cleanOnyomi: 'ゲン', cleanKunyomi: 'はら',
    strokeCount: 10, radical: '厂', radicalName: 'Gandare (Tebing)',
    strokeOrderGuide: ['1-2. Tebing kiri (厂)', '3-7. Putih/sumber (白)', '8-10. Kecil (小) di bawah'],
    examples: [
      { word: '原因', reading: 'げんいん (Gen-in)', meaningId: 'Penyebab / Alasan' },
      { word: '原宿', reading: 'はらじゅく (Harajuku)', meaningId: 'Harajuku (Tokyo)' },
      { word: '草原', reading: 'そうげん (Sougen)', meaningId: 'Padang rumput luas' }
    ],
    sentences: [{ japanese: '機械が止まった原因を調べています。', furigana: 'きかい が とまった げんいん を しらべて います。', romaji: 'Kikai ga tomatta gen-in o shirabete imasu.', indonesian: 'Kami sedang menyelidiki penyebab mesin berhenti.' }],
    relatedKanji: ['因', '野', '願']
  },
  {
    id: 'k-n4-65', kanji: '里', level: 'N4', meaningId: 'Desa asal, Kampung halaman',
    onyomi: ['リ'], kunyomi: ['さと'], primaryReading: 'さと',
    cleanOnyomi: 'リ', cleanKunyomi: 'さと',
    strokeCount: 7, radical: '里', radicalName: 'Sato (Desa)',
    strokeOrderGuide: ['1-5. Sawah (田) di atas', '6-7. Tanah (土) di bawah menembus vertikal'],
    examples: [
      { word: '故郷/里帰り', reading: 'さとがえり (Satogaeri)', meaningId: 'Pulang kampung halaman' },
      { word: '千里', reading: 'せんり (Senri)', meaningId: 'Seribu ri (Jarak jauh)' }
    ],
    sentences: [{ japanese: 'お正月は家族で田舎へ里帰りします。', furigana: 'おしょうがつ は かぞく で いなか へ さとがえり します。', romaji: 'Oshougatsu wa kazoku de inaka e satogaeri shimasu.', indonesian: 'Saat Tahun Baru saya pulang kampung ke desa bersama keluarga.' }],
    relatedKanji: ['野', '村', '田']
  },
  {
    id: 'k-n4-66', kanji: '界', level: 'N4', meaningId: 'Dunia, Batas, Lingkungan',
    onyomi: ['カイ'], kunyomi: [], primaryReading: 'かい',
    cleanOnyomi: 'カイ', cleanKunyomi: '',
    strokeCount: 9, radical: '田', radicalName: 'Ta (Sawah)',
    strokeOrderGuide: ['1-5. Sawah (田) di atas', '6-9. Perantara/batas (介) di bawah'],
    examples: [
      { word: '世界', reading: 'せかい (Sekai)', meaningId: 'Dunia' },
      { word: '世界中の人', reading: 'せかいじゅうのひと (Sekaijuu no hito)', meaningId: 'Orang-orang di seluruh dunia' },
      { word: '限界', reading: 'げんかい (Genkai)', meaningId: 'Batas maksimal' }
    ],
    sentences: [{ japanese: '世界中の観光客が日本を訪れています。', furigana: 'せかいじゅう の かんこうきゃく が にほん を おとずれて います。', romaji: 'Sekaijuu no kankoukyaku ga Nihon o otozurete imasu.', indonesian: 'Wisatawan dari seluruh dunia sedang mengunjungi Jepang.' }],
    relatedKanji: ['世', '介', '国']
  },
  {
    id: 'k-n4-67', kanji: '洋', level: 'N4', meaningId: 'Samudra, Gaya Barat/Asing',
    onyomi: ['ヨウ'], kunyomi: [], primaryReading: 'よう',
    cleanOnyomi: 'ヨウ', cleanKunyomi: '',
    strokeCount: 9, radical: '水', radicalName: 'Sanzui (Air)',
    strokeOrderGuide: ['1-3. Tiga titik air (氵) di kiri', '4-9. Domba (羊) di kanan'],
    examples: [
      { word: '洋服', reading: 'ようふく (Youfuku)', meaningId: 'Pakaian gaya Barat / Baju sehari-hari' },
      { word: '洋食', reading: 'ようしょく (Youshoku)', meaningId: 'Makanan Barat' },
      { word: '太平洋', reading: 'たいへいよう (Taiheiyou)', meaningId: 'Samudra Pasifik' }
    ],
    sentences: [{ japanese: 'デパートで新しい洋服を買いました。', furigana: 'デパート で あたらしい ようふく を かいました。', romaji: 'Depaato de atarashii youfuku o kaimashita.', indonesian: 'Saya membeli pakaian baru di department store.' }],
    relatedKanji: ['和', '海', '服']
  },
  {
    id: 'k-n4-68', kanji: '洲', level: 'N4', meaningId: 'Benua, Pulau pasir',
    onyomi: ['シュウ'], kunyomi: ['す'], primaryReading: 'しゅう',
    cleanOnyomi: 'シュウ', cleanKunyomi: 'す',
    strokeCount: 9, radical: '水', radicalName: 'Sanzui (Air)',
    strokeOrderGuide: ['1-3. Tiga titik air (氵) di kiri', '4-9. Negara bagian/pulau (州) di kanan'],
    examples: [
      { word: '本州', reading: 'ほんしゅう (Honshuu)', meaningId: 'Pulau Honshu (jika pakai 州) / Wilayah' },
      { word: '三角洲', reading: 'さんかくす (Sankakusu)', meaningId: 'Delta sungai' },
      { word: '豊洲', reading: 'とよす (Toyosu)', meaningId: 'Toyosu (Pasar ikan Tokyo)' }
    ],
    sentences: [{ japanese: '朝早く東京の豊洲市場へ行きました。', furigana: 'あさ はやく とうきょう の とよす しじょう へ いきました。', romaji: 'Asa hayaku Toukyou no Toyosu shijou e ikimashita.', indonesian: 'Pagi-pagi sekali saya pergi ke Pasar Toyosu di Tokyo.' }],
    relatedKanji: ['海', '島', '市']
  },
  {
    id: 'k-n4-69', kanji: '自', level: 'N4', meaningId: 'Diri sendiri, Otomatis',
    onyomi: ['ジ', 'シ'], kunyomi: ['みずか・ら'], primaryReading: 'じ',
    cleanOnyomi: 'ジ、シ', cleanKunyomi: 'みずから',
    strokeCount: 6, radical: '自', radicalName: 'Mizukara (Diri sendiri)',
    strokeOrderGuide: ['1. Titik pendek atas', '2. Vertikal kiri', '3. Siku kanan', '4-5. Dua garis horizontal dalam', '6. Garis penutup bawah'],
    examples: [
      { word: '自分', reading: 'じぶん (Jibun)', meaningId: 'Diri sendiri' },
      { word: '自転車', reading: 'じてんしゃ (Jitensha)', meaningId: 'Sepeda' },
      { word: '自動車', reading: 'じどうしゃ (Jidousha)', meaningId: 'Mobil' }
    ],
    sentences: [{ japanese: '毎日自転車で会社へ通っています。', furigana: 'まいにち じてんしゃ で かいしゃ へ かよって います。', romaji: 'Mainichi jitensha de kaisha e kayotte imasu.', indonesian: 'Setiap hari saya pergi ke kantor naik sepeda.' }],
    relatedKanji: ['他', '車', '分']
  },
  {
    id: 'k-n4-70', kanji: '他', level: 'N4', meaningId: 'Lain, Orang lain',
    onyomi: ['タ'], kunyomi: ['ほか'], primaryReading: 'ほか',
    cleanOnyomi: 'タ', cleanKunyomi: 'ほか',
    strokeCount: 5, radical: '人', radicalName: 'Ninben (Orang)',
    strokeOrderGuide: ['1-2. Radikal orang (亻) di kiri', '3-5. Juga (也) di kanan'],
    examples: [
      { word: '他の', reading: 'ほかの (Hoka no)', meaningId: 'Yang lain' },
      { word: '他人', reading: 'たにん (Tanin)', meaningId: 'Orang lain' },
      { word: 'その他', reading: 'そのた (Sonota)', meaningId: 'Lain-lain / Dan sebagainya' }
    ],
    sentences: [{ japanese: '他に質問はありませんか。', furigana: 'ほか に しつもん は ありません か。', romaji: 'Hoka ni shitsumon wa arimasen ka.', indonesian: 'Apakah ada pertanyaan lain?' }],
    relatedKanji: ['自', '外', '人']
  },
  {
    id: 'k-n4-71', kanji: '民', level: 'N4', meaningId: 'Rakyat, Warga, Masyarakat',
    onyomi: ['ミン'], kunyomi: ['たみ'], primaryReading: 'みん',
    cleanOnyomi: 'ミン', cleanKunyomi: 'たみ',
    strokeCount: 5, radical: '氏', radicalName: 'Uji (Marga)',
    strokeOrderGuide: ['1. Horizontal siku pendek', '2. Horizontal tutup', '3. Vertikal berkait kiri bawah', '4. Horizontal tengah', '5. Garis lengkung miring berkait kanan'],
    examples: [
      { word: '住民', reading: 'じゅうみん (Juumin)', meaningId: 'Penduduk / Warga' },
      { word: '国民', reading: 'こくみん (Kokumin)', meaningId: 'Warga negara' },
      { word: '市民', reading: 'しみん (Shimin)', meaningId: 'Warga kota' }
    ],
    sentences: [{ japanese: '市民会館で地域のイベントが開かれます。', furigana: 'しみんかいかん で ちいき の イベント が ひらかれます。', romaji: 'Shiminkaikan de chiiki no ibento ga hirakaremasu.', indonesian: 'Acara komunitas daerah diadakan di balai warga kota.' }],
    relatedKanji: ['衆', '国', '住']
  },
  {
    id: 'k-n4-72', kanji: '衆', level: 'N4', meaningId: 'Orang banyak, Publik, Massa',
    onyomi: ['シュウ', 'シュ'], kunyomi: [], primaryReading: 'しゅう',
    cleanOnyomi: 'シュウ、シュ', cleanKunyomi: '',
    strokeCount: 12, radical: '血', radicalName: 'Chi (Darah)',
    strokeOrderGuide: ['1-6. Komponen darah (血) di atas', '7-12. Tiga orang bergandengan di bawah'],
    examples: [
      { word: '公衆電話', reading: 'こうしゅうでんわ (Koushuu denwa)', meaningId: 'Telepon umum' },
      { word: '大衆', reading: 'たいしゅう (Taishuu)', meaningId: 'Masyarakat luas / Umum' },
      { word: '聴衆', reading: 'ちょうしゅう (Choushuu)', meaningId: 'Hadirin / Penonton' }
    ],
    sentences: [{ japanese: '駅の近くにまだ公衆電話があります。', furigana: 'えき の ちかく に まだ こうしゅうでんわ が あります。', romaji: 'Eki no chikaku ni mada koushuudenwa ga arimasu.', indonesian: 'Di dekat stasiun masih ada telepon umum.' }],
    relatedKanji: ['民', '公', '血']
  },
  {
    id: 'k-n4-73', kanji: '王', level: 'N4', meaningId: 'Raja, Penguasa',
    onyomi: ['オウ'], kunyomi: [], primaryReading: 'おう',
    cleanOnyomi: 'オウ', cleanKunyomi: '',
    strokeCount: 4, radical: '玉', radicalName: 'Tama (Permata/Raja)',
    strokeOrderGuide: ['1. Horizontal atas', '2. Vertikal tengah', '3. Horizontal tengah pendek', '4. Horizontal dasar panjang'],
    examples: [
      { word: '王様', reading: 'おうさま (Ousama)', meaningId: 'Raja' },
      { word: '王子', reading: 'おうじ (Ouji)', meaningId: 'Pangeran' },
      { word: '王国', reading: 'おうこく (Oukoku)', meaningId: 'Kerajaan' }
    ],
    sentences: [{ japanese: '日本の子供たちはこの物語の王様が好きです。', furigana: 'にほん の こどもたち は この ものがたり の おうさま が すき です。', romaji: 'Nihon no kodomotachi wa kono monogatari no ousama ga suki desu.', indonesian: 'Anak-anak Jepang menyukai raja dalam cerita ini.' }],
    relatedKanji: ['国', '主', '公']
  },
  {
    id: 'k-n4-74', kanji: '公', level: 'N4', meaningId: 'Umum, Publik, Resmi',
    onyomi: ['コウ'], kunyomi: ['おおやけ'], primaryReading: 'こう',
    cleanOnyomi: 'コウ', cleanKunyomi: 'おおやけ',
    strokeCount: 4, radical: '八', radicalName: 'Hachi-gashira (Delapan)',
    strokeOrderGuide: ['1. Sapuan miring kiri atas', '2. Sapuan miring kanan atas', '3. Siku tengah (ム)', '4. Titik kanan bawah'],
    examples: [
      { word: '公園', reading: 'こうえん (Kouen)', meaningId: 'Taman umum' },
      { word: '公務員', reading: 'こうむいん (Koumuin)', meaningId: 'Pegawai negeri (PNS)' },
      { word: '公式', reading: 'こうしき (Koushiki)', meaningId: 'Resmi / Rumus' }
    ],
    sentences: [{ japanese: '日曜日に家族と大きい公園へピクニックに行きます。', furigana: 'にちようび に かぞく と おおきい こうえん へ ピクニック に いきます。', romaji: 'Nichiyoubi ni kazoku to ookii kouen e pikunikku ni ikimasu.', indonesian: 'Hari Minggu saya pergi piknik ke taman besar bersama keluarga.' }],
    relatedKanji: ['園', '衆', '共']
  },
  {
    id: 'k-n4-75', kanji: '世', level: 'N4', meaningId: 'Dunia, Generasi, Masyarakat',
    onyomi: ['セイ', 'セ'], kunyomi: ['よ'], primaryReading: 'せ',
    cleanOnyomi: 'セイ、セ', cleanKunyomi: 'よ',
    strokeCount: 5, radical: '一', radicalName: 'Ichi (Satu)',
    strokeOrderGuide: ['1. Horizontal melintang', '2. Vertikal tengah', '3. Vertikal kanan turun lalu kiri', '4. Horizontal tutup tengah', '5. Vertikal siku alas bawah'],
    examples: [
      { word: '世界', reading: 'せかい (Sekai)', meaningId: 'Dunia' },
      { word: 'お世話になります', reading: 'おせわになります (Osewa ni narimasu)', meaningId: 'Terima kasih atas bimbingan/bantuannya' },
      { word: '世代', reading: 'せだい (Sedai)', meaningId: 'Generasi' }
    ],
    sentences: [{ japanese: '先輩、いつも大変お世話になっております。', furigana: 'せんぱい、いつも たいへん おせわ に なって おります。', romaji: 'Senpai, itsumo taihen osewa ni natte orimasu.', indonesian: 'Senior, terima kasih banyak selalu membimbing saya.' }],
    relatedKanji: ['界', '代', '話']
  },
  {
    id: 'k-n4-76', kanji: '神', level: 'N4', meaningId: 'Dewa, Tuhan, Roh suci',
    onyomi: ['シン', 'ジン'], kunyomi: ['かみ'], primaryReading: 'かみ',
    cleanOnyomi: 'シン、ジン', cleanKunyomi: 'かみ',
    strokeCount: 9, radical: '示', radicalName: 'Shimesu-hen (Altar)',
    strokeOrderGuide: ['1-4. Radikal altar (礻) di kiri', '5-9. Menyatakan/lurus (申) di kanan'],
    examples: [
      { word: '神社', reading: 'じんじゃ (Jinja)', meaningId: 'Kuil Shinto' },
      { word: '神様', reading: 'かみさま (Kamisama)', meaningId: 'Tuhan / Dewa' },
      { word: '神戸', reading: 'こうべ (Koube)', meaningId: 'Kota Kobe' }
    ],
    sentences: [{ japanese: '家の近くにある神社で写真を撮りました。', furigana: 'いえ の ちかく に ある じんじゃ で しゃしん を とりました。', romaji: 'Ie no chikaku ni aru jinja de shashin o torimashita.', indonesian: 'Saya berfoto di kuil Shinto yang ada di dekat rumah.' }],
    relatedKanji: ['社', '仏', '礼']
  },
  {
    id: 'k-n4-77', kanji: '仏', level: 'N4', meaningId: 'Buddha, Prancis',
    onyomi: ['ブツ', 'フツ'], kunyomi: ['ほとけ'], primaryReading: 'ほとけ',
    cleanOnyomi: 'ブツ、フツ', cleanKunyomi: 'ほとけ',
    strokeCount: 4, radical: '人', radicalName: 'Ninben (Orang)',
    strokeOrderGuide: ['1-2. Radikal orang (亻) di kiri', '3. Garis siku (ム)', '4. Titik penutup'],
    examples: [
      { word: '仏教', reading: 'ぶっきょう (Bukkyou)', meaningId: 'Agama Buddha' },
      { word: '大仏', reading: 'だいぶつ (Daibutsu)', meaningId: 'Patung Buddha Raksasa' },
      { word: '仏像', reading: 'ぶつぞう (Butsuzou)', meaningId: 'Arca Buddha' }
    ],
    sentences: [{ japanese: '奈良と鎌倉には有名な大仏があります。', furigana: 'なら と かまくら に は ゆうめい な だいぶつ が あります。', romaji: 'Nara to Kamakura ni wa yuumei na Daibutsu ga arimasu.', indonesian: 'Di Nara dan Kamakura terdapat patung Buddha raksasa yang terkenal.' }],
    relatedKanji: ['神', '寺', '教']
  },
  {
    id: 'k-n4-78', kanji: '顔', level: 'N4', meaningId: 'Wajah, Muka, Ekspresi',
    onyomi: ['ガン'], kunyomi: ['かお'], primaryReading: 'かお',
    cleanOnyomi: 'ガン', cleanKunyomi: 'かお',
    strokeCount: 18, radical: '頁', radicalName: 'Oogai (Kepala)',
    strokeOrderGuide: ['1-9. Komponen berdiri dan garis hias (彦) di kiri', '10-18. Kepala (頁) di kanan'],
    examples: [
      { word: '顔', reading: 'かお (Kao)', meaningId: 'Wajah / Muka' },
      { word: '笑顔', reading: 'えがお (Egao)', meaningId: 'Senyuman wajah' },
      { word: '顔色', reading: 'かおいろ (Kaoiro)', meaningId: 'Rona wajah (Indikator kesehatan)' }
    ],
    sentences: [{ japanese: '朝起きてすぐに顔を洗います。', furigana: 'あさ おきて すぐ に かお を あらいます。', romaji: 'Asa okite sugu ni kao o araimasu.', indonesian: 'Setelah bangun pagi saya langsung mencuci muka.' }],
    relatedKanji: ['頭', '目', '笑']
  },
  {
    id: 'k-n4-79', kanji: '頭', level: 'N4', meaningId: 'Kepala, Bagian atas, Cerdas',
    onyomi: ['トウ', 'ズ'], kunyomi: ['あたま', 'かしら'], primaryReading: 'あたま',
    cleanOnyomi: 'トウ、ズ', cleanKunyomi: 'あたま、かしら',
    strokeCount: 16, radical: '頁', radicalName: 'Oogai (Kepala)',
    strokeOrderGuide: ['1-7. Kacang (豆) di kiri', '8-16. Kepala (頁) di kanan'],
    examples: [
      { word: '頭', reading: 'あたま (Atama)', meaningId: 'Kepala' },
      { word: '頭痛', reading: 'ずつう (Zutsuu)', meaningId: 'Sakit kepala' },
      { word: '頭がいい', reading: 'あたまがいい (Atama ga ii)', meaningId: 'Pintar / Cerdas' }
    ],
    sentences: [{ japanese: '昨日から少し頭が痛いです。', furigana: 'きのう から すこし あたま が いたい です。', romaji: 'Kinou kara sukoshi atama ga itai desu.', indonesian: 'Sejak kemarin kepala saya agak sakit.' }],
    relatedKanji: ['顔', '首', '痛']
  },
  {
    id: 'k-n4-80', kanji: '首', level: 'N4', meaningId: 'Leher, Kepala, Pemimpin',
    onyomi: ['シュ'], kunyomi: ['くび'], primaryReading: 'くび',
    cleanOnyomi: 'シュ', cleanKunyomi: 'くび',
    strokeCount: 9, radical: '首', radicalName: 'Kubi (Leher)',
    strokeOrderGuide: ['1-2. Dua titik atas', '3. Garis horizontal atas', '4-9. Diri sendiri (自) di bawah'],
    examples: [
      { word: '首', reading: 'くび (Kubi)', meaningId: 'Leher' },
      { word: '手首', reading: 'てくび (Tekubi)', meaningId: 'Pergelangan tangan' },
      { word: '首相', reading: 'しゅしょう (Shushou)', meaningId: 'Perdana Menteri' }
    ],
    sentences: [{ japanese: '寒いので首にマフラーを巻きます。', furigana: 'さむい ので くび に マフラー を まきます。', romaji: 'Samui node kubi ni mafuraa o makimasu.', indonesian: 'Karena dingin saya melilitkan syal di leher.' }],
    relatedKanji: ['頭', '手', '足']
  },
  {
    id: 'k-n4-81', kanji: '声', level: 'N4', meaningId: 'Suara (Makhluk hidup)',
    onyomi: ['セイ'], kunyomi: ['こえ'], primaryReading: 'こえ',
    cleanOnyomi: 'セイ', cleanKunyomi: 'こえ',
    strokeCount: 7, radical: '士', radicalName: 'Samurai (Prajurit)',
    strokeOrderGuide: ['1-3. Samurai/tanah (士) di atas', '4-6. Bendera kotak (尸) tengah', '7. Sapuan kiri bawah'],
    examples: [
      { word: '声', reading: 'こえ (Koe)', meaningId: 'Suara' },
      { word: '大声', reading: 'おおごえ (Oogoe)', meaningId: 'Suara keras' },
      { word: '音声', reading: 'おんせい (Onsei)', meaningId: 'Audio suara' }
    ],
    sentences: [{ japanese: '後ろの人にも聞こえるように大きな声で話します。', furigana: 'うしろ の ひと に も きこえる よう に おおきな こえ で はなします。', romaji: 'Ushiro no hito ni mo kikoeru you ni ookina koe de hanashimasu.', indonesian: 'Saya berbicara dengan suara lantang agar terdengar hingga orang di belakang.' }],
    relatedKanji: ['音', '歌', '口']
  },
  {
    id: 'k-n4-82', kanji: '心', level: 'N4', meaningId: 'Hati, Pikiran, Jiwa',
    onyomi: ['シン'], kunyomi: ['こころ'], primaryReading: 'こころ',
    cleanOnyomi: 'シン', cleanKunyomi: 'こころ',
    strokeCount: 4, radical: '心', radicalName: 'Kokoro (Hati)',
    strokeOrderGuide: ['1. Titik kiri', '2. Garis lengkung mendatar berkait', '3. Titik tengah atas', '4. Titik kanan atas'],
    examples: [
      { word: '心', reading: 'こころ (Kokoro)', meaningId: 'Hati / Perasaan' },
      { word: '安心', reading: 'あんしん (Anshin)', meaningId: 'Lega / Tenang' },
      { word: '心配', reading: 'しんぱい (Shinpai)', meaningId: 'Khawatir / Cemas' }
    ],
    sentences: [{ japanese: '日本での生活は最初は少し心配でした。', furigana: 'にほん で の せいかつ は さいしょ は すこし しんぱい でした。', romaji: 'Nihon de no seikatsu wa saisho wa sukoshi shinpai deshita.', indonesian: 'Awalnya saya agak khawatir mengenai kehidupan di Jepang.' }],
    relatedKanji: ['思', '安', '感']
  },
  {
    id: 'k-n4-83', kanji: '体', level: 'N4', meaningId: 'Tubuh, Badan, Bentuk',
    onyomi: ['タイ', 'テイ'], kunyomi: ['からだ'], primaryReading: 'からだ',
    cleanOnyomi: 'タイ、テイ', cleanKunyomi: 'からだ',
    strokeCount: 7, radical: '人', radicalName: 'Ninben (Orang)',
    strokeOrderGuide: ['1-2. Radikal orang (亻) di kiri', '3-7. Buku/akar (本) di kanan'],
    examples: [
      { word: '体', reading: 'からだ (Karada)', meaningId: 'Tubuh / Badan' },
      { word: '体調', reading: 'たいちょう (Taichou)', meaningId: 'Kondisi tubuh' },
      { word: '体重', reading: 'たいじゅう (Taijuu)', meaningId: 'Berat badan' }
    ],
    sentences: [{ japanese: 'お体に気をつけて頑張ってください。', furigana: 'おからだ に き を つけて がんばって ください。', romaji: 'Okarada ni ki o tsukete ganbatte kudasai.', indonesian: 'Jaga kesehatan tubuh Anda dan tetap semangat.' }],
    relatedKanji: ['本', '重', '健']
  },
  {
    id: 'k-n4-84', kanji: '背', level: 'N4', meaningId: 'Punggung, Tinggi badan',
    onyomi: ['ハイ'], kunyomi: ['せ', 'せい'], primaryReading: 'せ',
    cleanOnyomi: 'ハイ', cleanKunyomi: 'せ、せい',
    strokeCount: 9, radical: '肉', radicalName: 'Nikuzuki (Tubuh)',
    strokeOrderGuide: ['1-5. Utara (北) di atas', '6-9. Tubuh/bulan (月) di bawah'],
    examples: [
      { word: '背が高い', reading: 'せがたかい (Se ga takai)', meaningId: 'Tinggi (Postur badan)' },
      { word: '背中', reading: 'せなか (Senaka)', meaningId: 'Punggung' },
      { word: '背景', reading: 'はいけい (Haikei)', meaningId: 'Latar belakang' }
    ],
    sentences: [{ japanese: '私の弟は私より背が高いです。', furigana: 'わたし の おとうと は わたし より せ が たかい です。', romaji: 'Watashi no otouto wa watashi yori se ga takai desu.', indonesian: 'Adik laki-laki saya lebih tinggi badannya daripada saya.' }],
    relatedKanji: ['体', '北', '高']
  },
  {
    id: 'k-n4-85', kanji: '腹', level: 'N4', meaningId: 'Perut',
    onyomi: ['フク'], kunyomi: ['はら'], primaryReading: 'はら',
    cleanOnyomi: 'フク', cleanKunyomi: 'はら',
    strokeCount: 13, radical: '肉', radicalName: 'Nikuzuki (Tubuh)',
    strokeOrderGuide: ['1-4. Tubuh/bulan (月) di kiri', '5-13. Mengulang (复) di kanan'],
    examples: [
      { word: 'お腹', reading: 'おなか (Onaka)', meaningId: 'Perut' },
      { word: '腹痛', reading: 'ふくつう (Fukutsuu)', meaningId: 'Sakit perut' },
      { word: '空腹', reading: 'くうふく (Kuufuku)', meaningId: 'Perut kosong / Lapar' }
    ],
    sentences: [{ japanese: '朝ご飯を食べていないのでお腹が空きました。', furigana: 'あさごはん を たべて いない ので おなか が すきました。', romaji: 'Asagohan o tabete inai node onaka ga sukimashita.', indonesian: 'Karena belum sarapan, perut saya terasa lapar.' }],
    relatedKanji: ['体', '食', '痛']
  },
  {
    id: 'k-n4-86', kanji: '胸', level: 'N4', meaningId: 'Dada, Perasaan hati',
    onyomi: ['キョウ'], kunyomi: ['むね'], primaryReading: 'むね',
    cleanOnyomi: 'キョウ', cleanKunyomi: 'むね',
    strokeCount: 10, radical: '肉', radicalName: 'Nikuzuki (Tubuh)',
    strokeOrderGuide: ['1-4. Tubuh/bulan (月) di kiri', '5-10. Bingkai dan silang dalam (匈) di kanan'],
    examples: [
      { word: '胸', reading: 'むね (Mune)', meaningId: 'Dada / Hati' },
      { word: '胸ポケット', reading: 'むねポケット (Mune poketto)', meaningId: 'Saku dada baju kerja' }
    ],
    sentences: [{ japanese: '合格の知らせを聞いて胸がいっぱいになりました。', furigana: 'ごうかく の しらせ を きいて むね が いっぱい に なりました。', romaji: 'Goukaku no shirase o kiite mune ga ippai ni narimashita.', indonesian: 'Mendengar kabar kelulusan dada saya dipenuhi rasa haru.' }],
    relatedKanji: ['体', '腹', '背']
  },
  {
    id: 'k-n4-87', kanji: '腰', level: 'N4', meaningId: 'Pinggang, Punggung bawah',
    onyomi: ['ヨウ'], kunyomi: ['こし'], primaryReading: 'こし',
    cleanOnyomi: 'ヨウ', cleanKunyomi: 'こし',
    strokeCount: 13, radical: '肉', radicalName: 'Nikuzuki (Tubuh)',
    strokeOrderGuide: ['1-4. Tubuh/bulan (月) di kiri', '5-13. Penting/pinggang (要) di kanan'],
    examples: [
      { word: '腰', reading: 'こし (Koshi)', meaningId: 'Pinggang' },
      { word: '腰痛', reading: 'ようつう (Youtsuu)', meaningId: 'Sakit pinggang (Umum pada pekerja Kaigo/pabrik)' }
    ],
    sentences: [{ japanese: '重い物を持ち上げる時は腰を痛めないようにします。', furigana: 'おもい もの を もちあげる とき は こし を いためない よう に します。', romaji: 'Omoi mono o mochiageru toki wa koshi o itamenai you ni shimasu.', indonesian: 'Saat mengangkat benda berat usahakan jangan sampai mencederai pinggang.' }],
    relatedKanji: ['体', '要', '痛']
  },
  {
    id: 'k-n4-88', kanji: '肩', level: 'N4', meaningId: 'Bahu, Pundak',
    onyomi: ['ケン'], kunyomi: ['かた'], primaryReading: 'かた',
    cleanOnyomi: 'ケン', cleanKunyomi: 'かた',
    strokeCount: 8, radical: '肉', radicalName: 'Nikuzuki (Tubuh)',
    strokeOrderGuide: ['1-4. Pintu atas (戸)', '5-8. Tubuh/bulan (月) di bawah'],
    examples: [
      { word: '肩', reading: 'かた (Kata)', meaningId: 'Bahu / Pundak' },
      { word: '肩こり', reading: 'かたこり (Katakori)', meaningId: 'Pegal / Kaku pada bahu' }
    ],
    sentences: [{ japanese: 'ずっとパソコンを見ていたので肩が凝りました。', furigana: 'ずっと パソコン を みて いた ので かた が こりました。', romaji: 'Zutto pasokon o mite ita node kata ga korimashita.', indonesian: 'Karena terus melihat komputer, bahu saya menjadi pegal.' }],
    relatedKanji: ['体', '背', '腰']
  },
  {
    id: 'k-n4-89', kanji: '腕', level: 'N4', meaningId: 'Lengan, Kemampuan/Keterampilan',
    onyomi: ['ワン'], kunyomi: ['うで'], primaryReading: 'うで',
    cleanOnyomi: 'ワン', cleanKunyomi: 'うで',
    strokeCount: 12, radical: '肉', radicalName: 'Nikuzuki (Tubuh)',
    strokeOrderGuide: ['1-4. Tubuh/bulan (月) di kiri', '5-12. Menggulung/ujung (宛) di kanan'],
    examples: [
      { word: '腕', reading: 'うで (Ude)', meaningId: 'Lengan / Kemahiran' },
      { word: '腕時計', reading: 'うでどけい (Udedokei)', meaningId: 'Jam tangan' }
    ],
    sentences: [{ japanese: '母の誕生日に綺麗な腕時計をプレゼントしました。', furigana: 'はは の たんじょうび に きれい な うでどけい を プレゼント しました。', romaji: 'Haha no tanjoubi ni kirei na udedokei o purezento shimashita.', indonesian: 'Di hari ulang tahun ibu, saya menghadiahkan jam tangan yang cantik.' }],
    relatedKanji: ['手', '時', '体']
  },
  {
    id: 'k-n4-90', kanji: '膝', level: 'N4', meaningId: 'Lutut',
    onyomi: ['シツ'], kunyomi: ['ひざ'], primaryReading: 'ひざ',
    cleanOnyomi: 'シツ', cleanKunyomi: 'ひざ',
    strokeCount: 15, radical: '肉', radicalName: 'Nikuzuki (Tubuh)',
    strokeOrderGuide: ['1-4. Tubuh/bulan (月) di kiri', '5-15. Pohon pernis/lutut (桼) di kanan'],
    examples: [
      { word: '膝', reading: 'ひざ (Hiza)', meaningId: 'Lutut' },
      { word: '膝掛け', reading: 'ひざかけ (Hizakake)', meaningId: 'Selimut penutup lutut (Kaigo)' }
    ],
    sentences: [{ japanese: '介護の際は膝を曲げて低い姿勢で持ち上げます。', furigana: 'かいご の さい は ひざ を まげて ひくい しせい で もちあげます。', romaji: 'Kaigo no sai wa hiza o magete hikui shisei de mochiagemasu.', indonesian: 'Saat merawat pasien, tekuk lutut dalam posisi rendah saat mengangkat.' }],
    relatedKanji: ['足', '腰', '体']
  },
  {
    id: 'k-n4-91', kanji: '骨', level: 'N4', meaningId: 'Tulang, Rangka',
    onyomi: ['コツ'], kunyomi: ['ほね'], primaryReading: 'ほね',
    cleanOnyomi: 'コツ', cleanKunyomi: 'ほね',
    strokeCount: 10, radical: '骨', radicalName: 'Hone (Tulang)',
    strokeOrderGuide: ['1-6. Sendi tengkorak atas', '7-10. Tubuh/bulan (月) di bawah'],
    examples: [
      { word: '骨', reading: 'ほね (Hone)', meaningId: 'Tulang' },
      { word: '骨折', reading: 'こっせつ (Kossetsu)', meaningId: 'Patah tulang' }
    ],
    sentences: [{ japanese: '転倒して足の骨を折ってしまいました。', furigana: 'てんとう して あし の ほね を おって しまいました。', romaji: 'Tentou shite ashi no hone o otte shimaimashita.', indonesian: 'Saya terjatuh dan tulang kaki mengalami patah.' }],
    relatedKanji: ['体', '肉', '折']
  },
  {
    id: 'k-n4-92', kanji: '血', level: 'N4', meaningId: 'Darah',
    onyomi: ['ケツ'], kunyomi: ['ち'], primaryReading: 'ち',
    cleanOnyomi: 'ケツ', cleanKunyomi: 'ち',
    strokeCount: 6, radical: '血', radicalName: 'Chi (Darah)',
    strokeOrderGuide: ['1. Titik miring kiri atas', '2-5. Piring wadah kotak (皿)', '6. Garis dasar panjang'],
    examples: [
      { word: '血', reading: 'ち (Chi)', meaningId: 'Darah' },
      { word: '血圧', reading: 'けつあつ (Ketsuatsu)', meaningId: 'Tekanan darah' },
      { word: '血液型', reading: 'けつえきがた (Ketsuekigata)', meaningId: 'Golongan darah' }
    ],
    sentences: [{ japanese: '毎朝病院で血圧を測ってもらいます。', furigana: 'まいあさ びょういん で けつあつ を はかって もらいます。', romaji: 'Maiasa byouin de ketsuatsu o hakatte moraimasu.', indonesian: 'Setiap pagi saya diukur tekanan darahnya di rumah sakit.' }],
    relatedKanji: ['体', '病', '院']
  },
  {
    id: 'k-n4-93', kanji: '集', level: 'N4', meaningId: 'Berkumpul, Mengumpulkan',
    onyomi: ['シュウ'], kunyomi: ['あつ・まる', 'あつ・める'], primaryReading: 'あつめる',
    cleanOnyomi: 'シュウ', cleanKunyomi: 'あつまる、あつめる',
    strokeCount: 12, radical: '隹', radicalName: 'Furutori (Burung pendek)',
    strokeOrderGuide: ['1-8. Burung (隹) di atas', '9-12. Pohon (木) di bawah'],
    examples: [
      { word: '集める', reading: 'あつめる (Atsumeru)', meaningId: 'Mengumpulkan' },
      { word: '集まる', reading: 'あつまる (Atsumaru)', meaningId: 'Berkumpul' },
      { word: '集合', reading: 'しゅうごう (Shuugou)', meaningId: 'Berkumpul bersama' }
    ],
    sentences: [{ japanese: '日本の切手を集めるのが私の趣味です。', furigana: 'にほん の きって を あつめる の が わたし の しゅみ です。', romaji: 'Nihon no kitte o atsumeru no ga watashi no shumi desu.', indonesian: 'Mengumpulkan prangko Jepang adalah hobi saya.' }],
    relatedKanji: ['散', '合', '木']
  },
  {
    id: 'k-n4-94', kanji: '散', level: 'N4', meaningId: 'Tersebar, Gugur, Jalan-jalan',
    onyomi: ['サン'], kunyomi: ['ち・る', 'ち・らす'], primaryReading: 'さん',
    cleanOnyomi: 'サン', cleanKunyomi: 'ちる、ちらす',
    strokeCount: 12, radical: '攴', radicalName: 'Bokuzukuri (Ketuk)',
    strokeOrderGuide: ['1-8. Komponen atas dan bulan (月) di kiri', '9-12. Radikal ketuk (攵) di kanan'],
    examples: [
      { word: '散歩', reading: 'さんぽ (Sanpo)', meaningId: 'Jalan-jalan santai' },
      { word: '散る', reading: 'ちる (Chiru)', meaningId: 'Berguguran (Bunga)' },
      { word: '解散', reading: 'かいさん (Kaisan)', meaningId: 'Bubar / Pembubaran' }
    ],
    sentences: [{ japanese: '夕方、犬と一緒に公園を散歩します。', furigana: 'ゆうがた、いぬ と いっしょ に こうえん を さんぽ します。', romaji: 'Yuugata, inu to issho ni kouen o sanpo shimasu.', indonesian: 'Di sore hari saya berjalan santai di taman bersama anjing.' }],
    relatedKanji: ['歩', '集', '花']
  },
  {
    id: 'k-n4-95', kanji: '増', level: 'N4', meaningId: 'Bertambah, Meningkat',
    onyomi: ['ゾウ'], kunyomi: ['ふ・える', 'ふ・やす'], primaryReading: 'ふえる',
    cleanOnyomi: 'ゾウ', cleanKunyomi: 'ふえる、ふやす',
    strokeCount: 14, radical: '土', radicalName: 'Tsuchihen (Tanah)',
    strokeOrderGuide: ['1-3. Tanah (土) di kiri', '4-14. Bertingkat (曽) di kanan'],
    examples: [
      { word: '増える', reading: 'ふえる (Fueru)', meaningId: 'Bertambah (Intransitif)' },
      { word: '増やす', reading: 'ふやす (Fuyasu)', meaningId: 'Menambah (Transitif)' },
      { word: '増加', reading: 'ぞうか (Zouka)', meaningId: 'Peningkatan / Kenaikan' }
    ],
    sentences: [{ japanese: '最近日本に来る観光客が増えています。', furigana: 'さいきん にほん に くる かんこうきゃく が ふえて います。', romaji: 'Saikin Nihon ni kuru kankoukyaku ga fuete imasu.', indonesian: 'Akhir-akhir ini wisatawan yang datang ke Jepang terus bertambah.' }],
    relatedKanji: ['減', '多', '土']
  },
  {
    id: 'k-n4-96', kanji: '減', level: 'N4', meaningId: 'Berkurang, Menurun',
    onyomi: ['ゲン'], kunyomi: ['へ・る', 'へ・らす'], primaryReading: 'へる',
    cleanOnyomi: 'ゲン', cleanKunyomi: 'へる、へらす',
    strokeCount: 12, radical: '水', radicalName: 'Sanzui (Air)',
    strokeOrderGuide: ['1-3. Tiga titik air (氵) di kiri', '4-12. Semua/mengurangi (咸) di kanan'],
    examples: [
      { word: '減る', reading: 'へる (Heru)', meaningId: 'Berkurang / Lapar' },
      { word: '減らす', reading: 'へらす (Herasu)', meaningId: 'Mengurangi' },
      { word: '減少', reading: 'げんしょう (Genshou)', meaningId: 'Penurunan jumlah' }
    ],
    sentences: [{ japanese: 'ゴミを減らすためにマイバッグを持っています。', furigana: 'ゴミ を へらす ため に マイバッグ を もって います。', romaji: 'Gomi o herasu tame ni maibaggu o motte imasu.', indonesian: 'Untuk mengurangi sampah, saya selalu membawa tas belanja sendiri.' }],
    relatedKanji: ['増', '少', '水']
  },
  {
    id: 'k-n4-97', kanji: '変', level: 'N4', meaningId: 'Berubah, Aneh',
    onyomi: ['ヘン'], kunyomi: ['か・わる', 'か・える'], primaryReading: 'かわる',
    cleanOnyomi: 'ヘン', cleanKunyomi: 'かわる、かえる',
    strokeCount: 9, radical: '夂', radicalName: 'Natsuashi (Langkah)',
    strokeOrderGuide: ['1-6. Atas 亦 (tutup, vertikal ganda, titik)', '7-9. Langkah bawah (夂)'],
    examples: [
      { word: '変わる', reading: 'かわる (Kawaru)', meaningId: 'Berubah' },
      { word: '変える', reading: 'かえる (Kaeru)', meaningId: 'Mengubah' },
      { word: '大変', reading: 'たいへん (Taihen)', meaningId: 'Berat / Sulit / Sangat' }
    ],
    sentences: [{ japanese: '日本の生活は最初は大変ですがすぐ慣れます。', furigana: 'にほん の せいかつ は さいしょ は たいへん です が すぐ なれます。', romaji: 'Nihon no seikatsu wa saisho wa taihen desu ga sugu naremasu.', indonesian: 'Kehidupan di Jepang awalnya berat tetapi akan segera terbiasa.' }],
    relatedKanji: ['化', '大', '違']
  },
  {
    id: 'k-n4-98', kanji: '直', level: 'N4', meaningId: 'Lurus, Langsung, Memperbaiki',
    onyomi: ['チョク', 'ジキ'], kunyomi: ['なお・す', 'ただ・ちに'], primaryReading: 'なおす',
    cleanOnyomi: 'チョク、ジキ', cleanKunyomi: 'なおす、ただちに',
    strokeCount: 8, radical: '目', radicalName: 'Me (Mata)',
    strokeOrderGuide: ['1-2. Sepuluh (十) di atas', '3-7. Mata (目) di tengah', '8. L siku bawah'],
    examples: [
      { word: '直す', reading: 'なおす (Naosu)', meaningId: 'Memperbaiki' },
      { word: '直る', reading: 'なおる (Naoru)', meaningId: 'Diperbaiki / Pulih' },
      { word: '直接', reading: 'ちょくせつ (Chokusetsu)', meaningId: 'Secara langsung' }
    ],
    sentences: [{ japanese: '壊れたエアコンを専門の人に直してもらいました。', furigana: 'こわれた エアコン を せんもん の ひと に なおして もらいました。', romaji: 'Kowareta eakon o senmon no hito ni naoshite moraimashita.', indonesian: 'AC yang rusak sudah diperbaiki oleh ahlinya.' }],
    relatedKanji: ['治', '正', '置']
  },
  {
    id: 'k-n4-99', kanji: '治', level: 'N4', meaningId: 'Sembuh, Mengobati, Mengatur negara',
    onyomi: ['ジ', 'チ'], kunyomi: ['なお・る', 'おさ・める'], primaryReading: 'なおる',
    cleanOnyomi: 'ジ、チ', cleanKunyomi: 'なおる、おさめる',
    strokeCount: 8, radical: '水', radicalName: 'Sanzui (Air)',
    strokeOrderGuide: ['1-3. Tiga titik air (氵) di kiri', '4-8. Panggung (台) di kanan'],
    examples: [
      { word: '治る', reading: 'なおる (Naoru)', meaningId: 'Sembuh (Penyakit/luka)' },
      { word: '治す', reading: 'なおす (Naosu)', meaningId: 'Menyembuhkan' },
      { word: '治療', reading: 'ちりょう (Chiryou)', meaningId: 'Pengobatan / Terapi medis' }
    ],
    sentences: [{ japanese: '薬を飲んでよく休めば風邪は早く治ります。', furigana: 'くすり を のんで よく やすめば かぜ は はやく なおります。', romaji: 'Kusuri o nonde yoku yasumeba kaze wa hayaku naorimasu.', indonesian: 'Jika minum obat dan banyak istirahat, flu akan cepat sembuh.' }],
    relatedKanji: ['直', '療', '病']
  },
  {
    id: 'k-n4-100', kanji: '決', level: 'N4', meaningId: 'Memutuskan, Terputus/Tetap',
    onyomi: ['ケツ'], kunyomi: ['き・める', 'き・まる'], primaryReading: 'きめる',
    cleanOnyomi: 'ケツ', cleanKunyomi: 'きめる、きまる',
    strokeCount: 7, radical: '水', radicalName: 'Sanzui (Air)',
    strokeOrderGuide: ['1-3. Tiga titik air (氵) di kiri', '4-7. Terbuka (夬) di kanan'],
    examples: [
      { word: '決める', reading: 'きめる (Kimeru)', meaningId: 'Memutuskan' },
      { word: '決まる', reading: 'きまる (Kimaru)', meaningId: 'Diputuskan / Ditetapkan' },
      { word: '決定', reading: 'けってい (Kettei)', meaningId: 'Keputusan resmi' }
    ],
    sentences: [{ japanese: '来週の予定をみんなで相談して決めましょう。', furigana: 'らいしゅう の よてい を みんな で そうだん して きめましょう。', romaji: 'Raishuu no yotei o minna de soudan shite kimemashou.', indonesian: 'Mari kita putuskan jadwal minggu depan dengan berdiskusi bersama.' }],
    relatedKanji: ['定', '選', '解']
  },
  {
    id: 'k-n4-101', kanji: '選', level: 'N4', meaningId: 'Memilih, Seleksi',
    onyomi: ['セン'], kunyomi: ['えら・ぶ'], primaryReading: 'えらぶ',
    cleanOnyomi: 'セン', cleanKunyomi: 'えらぶ',
    strokeCount: 15, radical: '⻌', radicalName: 'Shinnyou (Jalan)',
    strokeOrderGuide: ['1-12. Dua diri di atas bersama (巽) di kanan atas', '13-15. Radikal jalan (⻌) di kiri bawah'],
    examples: [
      { word: '選ぶ', reading: 'えらぶ (Erabu)', meaningId: 'Memilih' },
      { word: '選手', reading: 'せんしゅ (Senshu)', meaningId: 'Atlet / Pemain' },
      { word: '選挙', reading: 'せんきょ (Senkyo)', meaningId: 'Pemilihan umum' }
    ],
    sentences: [{ japanese: '好きなメニューを一つ選んでください。', furigana: 'すき な メニュー を ひとつ えらんで ください。', romaji: 'Suki na menyuu o hitotsu erande kudasai.', indonesian: 'Silakan pilih satu menu yang Anda suka.' }],
    relatedKanji: ['決', '手', '挙']
  },
  {
    id: 'k-n4-102', kanji: '続', level: 'N4', meaningId: 'Melanjutkan, Berlanjut',
    onyomi: ['ゾク'], kunyomi: ['つづ・く', 'つづ・ける'], primaryReading: 'つづける',
    cleanOnyomi: 'ゾク', cleanKunyomi: 'つづく、つづける',
    strokeCount: 13, radical: '糸', radicalName: 'Itohen (Benang)',
    strokeOrderGuide: ['1-6. Radikal benang (糸) di kiri', '7-13. Menjual (売) di kanan'],
    examples: [
      { word: '続ける', reading: 'つづける (Tsuzukeru)', meaningId: 'Melanjutkan' },
      { word: '続く', reading: 'つづく (Tsuzuku)', meaningId: 'Berlanjut' },
      { word: '手続き', reading: 'てつづき (Tetsuzuki)', meaningId: 'Prosedur / Pengurusan dokumen' }
    ],
    sentences: [{ japanese: '毎日少しずつ日本語の勉強を続けています。', furigana: 'まいにち すこしずつ にほんご の べんきょう を つづけて います。', romaji: 'Mainichi sukoshizutsu nihongo no benkyou o tsuzukete imasu.', indonesian: 'Setiap hari saya terus melanjutkan belajar bahasa Jepang sedikit demi sedikit.' }],
    relatedKanji: ['売', '手', '継']
  },
  {
    id: 'k-n4-103', kanji: '進', level: 'N4', meaningId: 'Maju, Berkembang',
    onyomi: ['シン'], kunyomi: ['すす・む', 'すす・める'], primaryReading: 'すすむ',
    cleanOnyomi: 'シン', cleanKunyomi: 'すすむ、すすめる',
    strokeCount: 11, radical: '⻌', radicalName: 'Shinnyou (Jalan)',
    strokeOrderGuide: ['1-8. Burung ekor pendek (隹) di kanan atas', '9-11. Radikal jalan (⻌) di kiri bawah'],
    examples: [
      { word: '進む', reading: 'すすむ (Susumu)', meaningId: 'Maju / Melangkah maju' },
      { word: '進歩', reading: 'しんぽ (Shinpo)', meaningId: 'Kemajuan / Progres' },
      { word: '進学', reading: 'しんがく (Shingaku)', meaningId: 'Melanjutkan pendidikan tinggi' }
    ],
    sentences: [{ japanese: '計画通りに作業が順調に進んでいます。', furigana: 'けいかく どおり に さぎょう が じゅんちょう に すすんで います。', romaji: 'Keikaku doori ni sagyou ga junchou ni susunde imasu.', indonesian: 'Pekerjaan berjalan maju dengan lancar sesuai rencana.' }],
    relatedKanji: ['退', '歩', '行']
  },
  {
    id: 'k-n4-104', kanji: '退', level: 'N4', meaningId: 'Mundur, Keluar (RS/Kerja)',
    onyomi: ['タイ'], kunyomi: ['しりぞ・く', 'ひ・く'], primaryReading: 'たい',
    cleanOnyomi: 'タイ', cleanKunyomi: 'しりぞく、ひく',
    strokeCount: 9, radical: '⻌', radicalName: 'Shinnyou (Jalan)',
    strokeOrderGuide: ['1-6. Baik/berhenti (艮) di kanan atas', '7-9. Radikal jalan (⻌) di kiri bawah'],
    examples: [
      { word: '退院', reading: 'たいいん (Taiin)', meaningId: 'Keluar dari rumah sakit' },
      { word: '退職', reading: 'たいしょく (Taishoku)', meaningId: 'Mengundurkan diri / Pensiun' },
      { word: '退社', reading: 'たいしゃ (Taisha)', meaningId: 'Pulang meninggalkan kantor' }
    ],
    sentences: [{ japanese: '祖父は来週の月曜日に退院する予定です。', furigana: 'そふ は らいしゅう の げつようび に たいいん する よてい です。', romaji: 'Sofu wa raishuu no getsuyoubi ni taiin suru yotei desu.', indonesian: 'Kakek dijadwalkan keluar dari rumah sakit hari Senin depan.' }],
    relatedKanji: ['進', '院', '職']
  },
  {
    id: 'k-n4-105', kanji: '守', level: 'N4', meaningId: 'Menjaga, Mematuhi, Melindungi',
    onyomi: ['シュ', 'ス'], kunyomi: ['まも・る'], primaryReading: 'まもる',
    cleanOnyomi: 'シュ、ス', cleanKunyomi: 'まもる',
    strokeCount: 6, radical: '宀', radicalName: 'Ukanmuri (Atap)',
    strokeOrderGuide: ['1-3. Atap rumah (宀) di atas', '4-6. Ukuran tangan (寸) di bawah'],
    examples: [
      { word: '守る', reading: 'まもる (Mamoru)', meaningId: 'Mematuhi / Melindungi' },
      { word: 'お守り', reading: 'おまもり (Omamori)', meaningId: 'Jimat keberuntungan kuil' },
      { word: '留守番', reading: 'るすばん (Rusuban)', meaningId: 'Menjaga rumah' }
    ],
    sentences: [{ japanese: '職場のルールと時間を必ず守りましょう。', furigana: 'しょくば の ルール と じかん を かならず まもりましょう。', romaji: 'Shokuba no ruuru to jikan o kanarazu mamorimashou.', indonesian: 'Mari selalu patuhi aturan dan ketepatan waktu di tempat kerja.' }],
    relatedKanji: ['護', '保', '安']
  },
  {
    id: 'k-n4-106', kanji: '破', level: 'N4', meaningId: 'Robek, Pecah, Melanggar',
    onyomi: ['ハ'], kunyomi: ['やぶ・る', 'やぶ・れる'], primaryReading: 'やぶる',
    cleanOnyomi: 'ハ', cleanKunyomi: 'やぶる、やぶれる',
    strokeCount: 10, radical: '石', radicalName: 'Ishihen (Batu)',
    strokeOrderGuide: ['1-5. Batu (石) di kiri', '6-10. Kulit (皮) di kanan'],
    examples: [
      { word: '破る', reading: 'やぶる (Yaburu)', meaningId: 'Merobek / Melanggar aturan' },
      { word: '破れる', reading: 'やぶれる (Yabureru)', meaningId: 'Sobek / Robek' },
      { word: '破損', reading: 'はそん (Hason)', meaningId: 'Kerusakan barang' }
    ],
    sentences: [{ japanese: '袋が破れてしまったので新しいのに換えます。', furigana: 'ふくろ が やぶれて しまった ので あたらしい の に かえます。', romaji: 'Fukuro ga yaburete shimatta node atarashii no ni kaemasu.', indonesian: 'Karena kantongnya robek, saya ganti dengan yang baru.' }],
    relatedKanji: ['守', '石', '壊']
  },
  {
    id: 'k-n4-107', kanji: '失', level: 'N4', meaningId: 'Hilang, Kehilangan, Kesalahan',
    onyomi: ['シツ'], kunyomi: ['うしな・う'], primaryReading: 'うしなう',
    cleanOnyomi: 'シツ', cleanKunyomi: 'うしなう',
    strokeCount: 5, radical: '大', radicalName: 'Dai (Besar)',
    strokeOrderGuide: ['1. Miring kiri pendek', '2. Horizontal atas', '3. Horizontal panjang', '4. Sapuan miring kiri tengah', '5. Sapuan kanan bawah'],
    examples: [
      { word: '失礼します', reading: 'しつれいします (Shitsurei shimasu)', meaningId: 'Permisi / Maaf lancang' },
      { word: '失敗', reading: 'しっぱい (Shippai)', meaningId: 'Kegagalan' },
      { word: '失う', reading: 'うしなう (Ushinau)', meaningId: 'Kehilangan' }
    ],
    sentences: [{ japanese: '会議室に入る時は「失礼します」と言います。', furigana: 'かいぎしつ に はいる とき は「しつれい します」と いいます。', romaji: 'Kaigishitsu ni hairu toki wa "shitsurei shimasu" to iimasu.', indonesian: 'Saat masuk ke ruang rapat kita mengucapkan "permisi" (shitsurei shimasu).' }],
    relatedKanji: ['礼', '敗', '得']
  },
  {
    id: 'k-n4-108', kanji: '得', level: 'N4', meaningId: 'Memperoleh, Untung, Ahli',
    onyomi: ['トク'], kunyomi: ['え・る', 'う・る'], primaryReading: 'とく',
    cleanOnyomi: 'トク', cleanKunyomi: 'える、うる',
    strokeCount: 11, radical: '彳', radicalName: 'Gyou-ninben (Langkah)',
    strokeOrderGuide: ['1-3. Langkah kiri (彳)', '4-7. Matahari (日) kanan atas', '8-11. Satu dan ukuran tangan (寸)'],
    examples: [
      { word: '得意', reading: 'とくい (Tokui)', meaningId: 'Mahir / Jago / Keahlian' },
      { word: '納得', reading: 'なっとく (Nattoku)', meaningId: 'Paham dan setuju' },
      { word: '得る', reading: 'える (Eru)', meaningId: 'Mendapatkan / Memperoleh' }
    ],
    sentences: [{ japanese: '私はパソコンを使う仕事が得意です。', furigana: 'わたし は パソコン を つかう しごと が とくい です。', romaji: 'Watashi wa pasokon o tsukau shigoto ga tokui desu.', indonesian: 'Saya mahir dalam pekerjaan yang menggunakan komputer.' }],
    relatedKanji: ['失', '損', '待']
  },
  {
    id: 'k-n4-109', kanji: '勝', level: 'N4', meaningId: 'Menang, Unggul',
    onyomi: ['ショウ'], kunyomi: ['か・つ', 'まさ・る'], primaryReading: 'かつ',
    cleanOnyomi: 'ショウ', cleanKunyomi: 'かつ、まさる',
    strokeCount: 12, radical: '力', radicalName: 'Chikara (Tenaga)',
    strokeOrderGuide: ['1-4. Bulan/tubuh (月) di kiri', '5-10. Atas gulungan', '11-12. Tenaga (力) kanan bawah'],
    examples: [
      { word: '勝つ', reading: 'かつ (Katsu)', meaningId: 'Menang' },
      { word: '勝負', reading: 'しょうぶ (Shoubu)', meaningId: 'Pertandingan / Menang-kalah' },
      { word: '優勝', reading: 'ゆうしょう (Yuushou)', meaningId: 'Juara pertama' }
    ],
    sentences: [{ japanese: '昨日のサッカーの試合で日本チームが勝ちました。', furigana: 'きのう の サッカー の しあい で にほん チーム が かちました。', romaji: 'Kinou no sakkaa no shiai de Nihon chiimu ga kachimashita.', indonesian: 'Dalam pertandingan sepak bola kemarin tim Jepang menang.' }],
    relatedKanji: ['負', '戦', '力']
  },
  {
    id: 'k-n4-110', kanji: '負', level: 'N4', meaningId: 'Kalah, Menanggung beban, Negatif',
    onyomi: ['フ'], kunyomi: ['ま・ける', 'お・う'], primaryReading: 'まける',
    cleanOnyomi: 'フ', cleanKunyomi: 'まける、おう',
    strokeCount: 9, radical: '貝', radicalName: 'Kai (Kerang)',
    strokeOrderGuide: ['1-2. Kepala miring (𠂊) atas', '3-9. Kerang (貝) bawah'],
    examples: [
      { word: '負ける', reading: 'まける (Makeru)', meaningId: 'Kalah / Menurunkan harga' },
      { word: '負担', reading: 'ふたん (Futan)', meaningId: 'Beban tanggung jawab' },
      { word: '勝負', reading: 'しょうぶ (Shoubu)', meaningId: 'Laga / Pertandingan' }
    ],
    sentences: [{ japanese: '試合には負けましたが、いい経験になりました。', furigana: 'しあい に は まけました が、いい けいけん に なりました。', romaji: 'Shiai ni wa makemashita ga, ii keiken ni narimashita.', indonesian: 'Meski kalah dalam pertandingan, itu menjadi pengalaman yang berharga.' }],
    relatedKanji: ['勝', '担', '貝']
  },
  {
    id: 'k-n4-111', kanji: '戦', level: 'N4', meaningId: 'Perang, Pertarungan, Berjuang',
    onyomi: ['セン'], kunyomi: ['たたか・う', 'いくさ'], primaryReading: 'たたかう',
    cleanOnyomi: 'セン', cleanKunyomi: 'たたかう、いくさ',
    strokeCount: 13, radical: '戈', radicalName: 'Hoko (Tombak)',
    strokeOrderGuide: ['1-9. Tunggal (単) di kiri', '10-13. Tombak (戈) di kanan'],
    examples: [
      { word: '戦う', reading: 'たたかう (Tatakau)', meaningId: 'Bertarung / Berjuang' },
      { word: '挑戦', reading: 'ちょうせん (Chousen)', meaningId: 'Tantangan' },
      { word: '戦争', reading: 'せんそう (Sensou)', meaningId: 'Peperangan' }
    ],
    sentences: [{ japanese: '新しい目標に向かって挑戦し続けます。', furigana: 'あたらしい もくひょう に むかって ちょうせん しつづけます。', romaji: 'Atarashii mokuhyou ni mukatte chousen shitsuzukemasu.', indonesian: 'Saya terus menantang diri menuju target baru.' }],
    relatedKanji: ['勝', '負', '競']
  },
  {
    id: 'k-n4-112', kanji: '競', level: 'N4', meaningId: 'Bersaing, Berkompetisi',
    onyomi: ['キョウ'], kunyomi: ['きそ・う', 'せ・る'], primaryReading: 'きそう',
    cleanOnyomi: 'キョウ', cleanKunyomi: 'きそう、せる',
    strokeCount: 20, radical: '立', radicalName: 'Tatsu (Berdiri)',
    strokeOrderGuide: ['1-10. Saudara berdiri kiri (立+兄)', '11-20. Saudara berdiri kanan (立+兄)'],
    examples: [
      { word: '競争', reading: 'きょうそう (Kyousou)', meaningId: 'Persaingan / Kompetisi' },
      { word: '競う', reading: 'きそう (Kisou)', meaningId: 'Bersaing' },
      { word: '競技', reading: 'きょうぎ (Kyougi)', meaningId: 'Cabang olahraga / Lomba' }
    ],
    sentences: [{ japanese: '学生たちは試験でいい点を取るために競争します。', furigana: 'がくせいたち は しけん で いい てん を とる ため に きょうそう します。', romaji: 'Gakuseitachi wa shiken de ii ten o toru tame ni kyousou shimasu.', indonesian: 'Para siswa berkompetisi untuk mendapatkan nilai bagus dalam ujian.' }],
    relatedKanji: ['走', '立', '兄']
  },
  {
    id: 'k-n4-113', kanji: '比', level: 'N4', meaningId: 'Membandingkan, Rasio',
    onyomi: ['ヒ'], kunyomi: ['くら・べる'], primaryReading: 'くらべる',
    cleanOnyomi: 'ヒ', cleanKunyomi: 'くらべる',
    strokeCount: 4, radical: '比', radicalName: 'Kuraberu (Banding)',
    strokeOrderGuide: ['1-2. Sendok kiri (匕)', '3-4. Sendok kanan melengkung berkait'],
    examples: [
      { word: '比べる', reading: 'くらべる (Kuraberu)', meaningId: 'Membandingkan' },
      { word: '比較', reading: 'ひかく (Hikaku)', meaningId: 'Perbandingan' },
      { word: '比例', reading: 'ひれい (Hirei)', meaningId: 'Proporsi sebanding' }
    ],
    sentences: [{ japanese: '去年と比べると日本語がずっと上手になりました。', furigana: 'きょねん と くらべる と にほんご が ずっと じょうず に なりました。', romaji: 'Kyonen to kuraberu to nihongo ga zutto jouzu ni narimashita.', indonesian: 'Dibandingkan tahun lalu, bahasa Jepang saya menjadi jauh lebih mahir.' }],
    relatedKanji: ['北', '較', '差']
  },
  {
    id: 'k-n4-114', kanji: '数', level: 'N4', meaningId: 'Angka, Jumlah, Menghitung',
    onyomi: ['スウ', 'ス'], kunyomi: ['かず', 'かぞ・える'], primaryReading: 'かず',
    cleanOnyomi: 'スウ、ス', cleanKunyomi: 'かず、かぞえる',
    strokeCount: 13, radical: '攴', radicalName: 'Bokuzukuri (Ketuk)',
    strokeOrderGuide: ['1-6. Beras (米) kiri atas', '7-9. Wanita (女) kiri bawah', '10-13. Ketuk (攵) di kanan'],
    examples: [
      { word: '数学', reading: 'すうがく (Suugaku)', meaningId: 'Matematika' },
      { word: '数える', reading: 'かぞえる (Kazoeru)', meaningId: 'Menghitung jumlah' },
      { word: '人数', reading: 'にんずう (Ninzuu)', meaningId: 'Jumlah orang' }
    ],
    sentences: [{ japanese: '箱の中にある商品の数を数えてください。', furigana: 'はこ の なか に ある しょうひん の かず を かぞえて ください。', romaji: 'Hako no naka ni aru shouhin no kazu o kazoete kudasai.', indonesian: 'Tolong hitung jumlah barang yang ada di dalam kotak.' }],
    relatedKanji: ['算', '計', '多']
  },
  {
    id: 'k-n4-115', kanji: '計', level: 'N4', meaningId: 'Mengukur, Merencanakan, Alat ukur',
    onyomi: ['ケイ'], kunyomi: ['はか・る', 'はか・らう'], primaryReading: 'けい',
    cleanOnyomi: 'ケイ', cleanKunyomi: 'はかる、はからう',
    strokeCount: 9, radical: '言', radicalName: 'Gonben (Kata)',
    strokeOrderGuide: ['1-7. Radikal kata (言) di kiri', '8-9. Sepuluh (十) di kanan'],
    examples: [
      { word: '時計', reading: 'とけい (Tokei)', meaningId: 'Jam' },
      { word: '計画', reading: 'けいかく (Keikaku)', meaningId: 'Rencana' },
      { word: '合計', reading: 'ごうけい (Goukei)', meaningId: 'Total keseluruhan' }
    ],
    sentences: [{ japanese: '夏休みの旅行の計画を立てています。', furigana: 'なつやすみ の りょこう の けいかく を たてて います。', romaji: 'Natsuyasumi no ryokou no keikaku o tatete imasu.', indonesian: 'Saya sedang menyusun rencana wisata liburan musim panas.' }],
    relatedKanji: ['時', '測', '算']
  },
  {
    id: 'k-n4-116', kanji: '測', level: 'N4', meaningId: 'Mengukur (Suhu/Panjang/Tekanan)',
    onyomi: ['ソク'], kunyomi: ['はか・る'], primaryReading: 'はかる',
    cleanOnyomi: 'ソク', cleanKunyomi: 'はかる',
    strokeCount: 12, radical: '水', radicalName: 'Sanzui (Air)',
    strokeOrderGuide: ['1-3. Tiga titik air (氵) di kiri', '4-12. Aturan (則) di kanan'],
    examples: [
      { word: '測る', reading: 'はかる (Hakaru)', meaningId: 'Mengukur' },
      { word: '測定', reading: 'そくてい (Sokutei)', meaningId: 'Pengukuran (Medis/Teknis)' },
      { word: '予測', reading: 'よそく (Yosoku)', meaningId: 'Prediksi / Perkiraan' }
    ],
    sentences: [{ japanese: '熱がありそうなので体温計で熱を測ります。', furigana: 'ねつ が ありそう な ので たいおんけい で ねつ を はかります。', romaji: 'Netsu ga arisou na node taionkei de netsu o hakarimasu.', indonesian: 'Sepertinya demam, jadi saya mengukur suhu tubuh dengan termometer.' }],
    relatedKanji: ['計', '量', '則']
  },
  {
    id: 'k-n4-117', kanji: '量', level: 'N4', meaningId: 'Kuantitas, Volume, Menimbang',
    onyomi: ['リョウ'], kunyomi: ['はか・る'], primaryReading: 'りょう',
    cleanOnyomi: 'リョウ', cleanKunyomi: 'はかる',
    strokeCount: 12, radical: '里', radicalName: 'Sato (Desa)',
    strokeOrderGuide: ['1-4. Matahari (日) di atas', '5. Horizontal tengah panjang', '6-12. Desa (里) di bawah'],
    examples: [
      { word: '量', reading: 'りょう (Ryou)', meaningId: 'Jumlah / Kuantitas / Takaran' },
      { word: '少量', reading: 'しょうりょう (Shouryou)', meaningId: 'Jumlah sedikit' },
      { word: '重量', reading: 'じゅうりょう (Juuryou)', meaningId: 'Berat muatan' }
    ],
    sentences: [{ japanese: '塩の量はレシピ通り正確に測ってください。', furigana: 'しお の りょう は レシピ どおり せいかく に はかって ください。', romaji: 'Shio no ryou wa reshipi doori seikaku ni hakatte kudasai.', indonesian: 'Takaran garam harap ditimbang secara akurat sesuai resep.' }],
    relatedKanji: ['測', '重', '計']
  },
  {
    id: 'k-n4-118', kanji: '図', level: 'N4', meaningId: 'Gambar, Diagram, Peta',
    onyomi: ['ズ', 'ト'], kunyomi: ['はか・る'], primaryReading: 'ず',
    cleanOnyomi: 'ズ、ト', cleanKunyomi: 'はかる',
    strokeCount: 7, radical: '囗', radicalName: 'Kunigamae (Bingkai)',
    strokeOrderGuide: ['1-2. Bingkai luar (囗)', '3-6. Titik-titik dan silang di dalam', '7. Penutup bawah'],
    examples: [
      { word: '地図', reading: 'ちず (Chizu)', meaningId: 'Peta' },
      { word: '図書館', reading: 'としょかん (Toshokan)', meaningId: 'Perpustakaan' },
      { word: '合図', reading: 'あいず (Aizu)', meaningId: 'Sinyal / Aba-aba' }
    ],
    sentences: [{ japanese: 'スマホの地図を見ながら駅へ向かいます。', furigana: 'スマホ の ちず を みながら えき へ むかいます。', romaji: 'Sumaho no chizu o minagara eki e mukaimasu.', indonesian: 'Saya menuju stasiun sambil melihat peta di smartphone.' }],
    relatedKanji: ['画', '館', '地']
  },
  {
    id: 'k-n4-119', kanji: '画', level: 'N4', meaningId: 'Lukisan, Gambar, Rencana, Goresan',
    onyomi: ['ガ', 'カク'], kunyomi: [], primaryReading: 'が',
    cleanOnyomi: 'ガ、カク', cleanKunyomi: '',
    strokeCount: 8, radical: '田', radicalName: 'Ta (Sawah)',
    strokeOrderGuide: ['1. Horizontal atas', '2-6. Sawah (田) di tengah', '7-8. Kotak terbuka bawah (凵)'],
    examples: [
      { word: '映画', reading: 'えいが (Eiga)', meaningId: 'Film' },
      { word: '計画', reading: 'けいかく (Keikaku)', meaningId: 'Rencana' },
      { word: '画面', reading: 'がめん (Gamen)', meaningId: 'Layar monitor / HP' }
    ],
    sentences: [{ japanese: '週末に新しい日本の映画を見に行きます。', furigana: 'しゅうまつ に あたらしい にほん の えいが を み に いきます。', romaji: 'Shuumatsu ni atarashii Nihon no eiga o mi ni ikimasu.', indonesian: 'Pada akhir pekan saya pergi menonton film Jepang yang baru.' }],
    relatedKanji: ['映', '図', '計']
  },
  {
    id: 'k-n4-120', kanji: '映', level: 'N4', meaningId: 'Memantulkan, Menayangkan',
    onyomi: ['エイ'], kunyomi: ['うつ・る', 'うつ・す'], primaryReading: 'えい',
    cleanOnyomi: 'エイ', cleanKunyomi: 'うつる、うつす',
    strokeCount: 9, radical: '日', radicalName: 'Hihen (Matahari)',
    strokeOrderGuide: ['1-4. Matahari (日) di kiri', '5-9. Pusat (央) di kanan'],
    examples: [
      { word: '映画', reading: 'えいが (Eiga)', meaningId: 'Film bioskop' },
      { word: '映画館', reading: 'えいがかん (Eigakan)', meaningId: 'Gedung bioskop' },
      { word: '映る', reading: 'うつる (Utsuru)', meaningId: 'Tertangkap layar / Tercermin' }
    ],
    sentences: [{ japanese: 'スクリーンに綺麗な景色が映りました。', furigana: 'スクリーン に きれい な けしき が うつりました。', romaji: 'Sukuriin ni kirei na keshiki ga utsurimashita.', indonesian: 'Pemandangan yang indah tertayang di layar.' }],
    relatedKanji: ['画', '館', '写']
  },
  {
    id: 'k-n4-121', kanji: '建', level: 'N4', meaningId: 'Membangun, Bangunan',
    onyomi: ['ケン', 'コン'], kunyomi: ['た・てる', 'た・つ'], primaryReading: 'たてる',
    cleanOnyomi: 'ケン、コン', cleanKunyomi: 'たてる、たつ',
    strokeCount: 9, radical: '廴', radicalName: 'Ennyou (Langkah panjang)',
    strokeOrderGuide: ['1-6. Kuas (聿) di kanan atas', '7-9. Langkah panjang (廴) di kiri bawah'],
    examples: [
      { word: '建てる', reading: 'たてる (Tateru)', meaningId: 'Membangun (Gedung)' },
      { word: '建物', reading: 'たてもの (Tatemono)', meaningId: 'Bangunan / Gedung' },
      { word: '建設', reading: 'けんせつ (Kensetsu)', meaningId: 'Konstruksi pembangunan' }
    ],
    sentences: [{ japanese: '駅前に新しい大きい建物が建ちました。', furigana: 'えきまえ に あたらしい おおきい たてもの が たちました。', romaji: 'Ekimae ni atarashii ookii tatemono ga tachimashita.', indonesian: 'Di depan stasiun telah berdiri bangunan baru yang besar.' }],
    relatedKanji: ['造', '設', '物']
  },
  {
    id: 'k-n4-122', kanji: '壊', level: 'N4', meaningId: 'Rusak, Hancur, Merusak',
    onyomi: ['カイ'], kunyomi: ['こわ・す', 'こわ・れる'], primaryReading: 'こわれる',
    cleanOnyomi: 'カイ', cleanKunyomi: 'こわす、こわれる',
    strokeCount: 16, radical: '土', radicalName: 'Tsuchihen (Tanah)',
    strokeOrderGuide: ['1-3. Tanah (土) di kiri', '4-16. Komponen memeluk/rusak di kanan'],
    examples: [
      { word: '壊れる', reading: 'こわれる (Kowareru)', meaningId: 'Rusak (Dengan sendirinya)' },
      { word: '壊す', reading: 'こわす (Kowasu)', meaningId: 'Merusak / Memecahkan' },
      { word: '故障', reading: 'こしょう (Koshou)', meaningId: 'Kerusakan mesin' }
    ],
    sentences: [{ japanese: '昨日使っていた携帯電話が壊れました。', furigana: 'きのう つかって いた けいたいでんわ が こわれました。', romaji: 'Kinou tsukatte ita keitaidenwa ga kowaremashita.', indonesian: 'Ponsel yang saya pakai kemarin rusak.' }],
    relatedKanji: ['修', '直', '破']
  },
  {
    id: 'k-n4-123', kanji: '造', level: 'N4', meaningId: 'Membuat, Memproduksi, Struktur',
    onyomi: ['ゾウ'], kunyomi: ['つく・る'], primaryReading: 'つくる',
    cleanOnyomi: 'ゾウ', cleanKunyomi: 'つくる',
    strokeCount: 10, radical: '⻌', radicalName: 'Shinnyou (Jalan)',
    strokeOrderGuide: ['1-7. Memberi tahu (告) di kanan atas', '8-10. Radikal jalan (⻌) di kiri bawah'],
    examples: [
      { word: '製造', reading: 'せいぞう (Seizou)', meaningId: 'Manufaktur / Produksi' },
      { word: '構造', reading: 'こうぞう (Kouzou)', meaningId: 'Struktur konstruksi' },
      { word: '造る', reading: 'つくる (Tsukuru)', meaningId: 'Membangun / Memproduksi skala besar' }
    ],
    sentences: [{ japanese: 'この工場では毎日自動車の部品を製造しています。', furigana: 'この こうじょう で は まいにち じどうしゃ の ぶひん を せいぞう して います。', romaji: 'Kono koujou de wa mainichi jidousha no buhin o seizou shite imasu.', indonesian: 'Di pabrik ini setiap hari memproduksi suku cadang mobil.' }],
    relatedKanji: ['製', '作', '建']
  },
  {
    id: 'k-n4-124', kanji: '修', level: 'N4', meaningId: 'Memperbaiki, Mempelajari, Melatih',
    onyomi: ['シュウ'], kunyomi: ['おさ・める'], primaryReading: 'しゅう',
    cleanOnyomi: 'シュウ', cleanKunyomi: 'おさめる',
    strokeCount: 10, radical: '人', radicalName: 'Ninben (Orang)',
    strokeOrderGuide: ['1-2. Radikal orang (亻) di kiri', '3. Vertikal pendek', '4-7. Langkah (攵) di kanan atas', '8-10. Tiga sapuan (彡) bawah'],
    examples: [
      { word: '修理', reading: 'しゅうり (Shuuri)', meaningId: 'Perbaikan / Servis' },
      { word: '研修', reading: 'けんしゅう (Kenshuu)', meaningId: 'Pelatihan / Magang kerja' },
      { word: '修正', reading: 'しゅうせい (Shuusei)', meaningId: 'Revisi / Koreksi' }
    ],
    sentences: [{ japanese: '来週から東京の本社で一週間の研修を受けます。', furigana: 'らいしゅう から とうきょう の ほんしゃ で いっしゅうかん の けんしゅう を うけます。', romaji: 'Raishuu kara Toukyou no honsha de isshuukan no kenshuu o ukemasu.', indonesian: 'Mulai minggu depan saya mengikuti pelatihan satu minggu di kantor pusat Tokyo.' }],
    relatedKanji: ['研', '理', '直']
  },
  {
    id: 'k-n4-125', kanji: '整', level: 'N4', meaningId: 'Merapikan, Menata, Menyesuaikan',
    onyomi: ['セイ'], kunyomi: ['ととの・える', 'ととの・う'], primaryReading: 'せい',
    cleanOnyomi: 'セイ', cleanKunyomi: 'ととのえる、ととのう',
    strokeCount: 16, radical: '攴', radicalName: 'Bokuzukuri (Ketuk)',
    strokeOrderGuide: ['1-7. Ikat (束) kiri atas', '8-11. Ketuk (攵) kanan atas', '12-16. Benar (正) di bawah'],
    examples: [
      { word: '整理', reading: 'せいり (Seiri)', meaningId: 'Merapikan / Pemilahan (5S)' },
      { word: '整頓', reading: 'せいとん (Seiton)', meaningId: 'Penataan rapi (5S: Seiri Seiton)' },
      { word: '整備', reading: 'せいび (Seibi)', meaningId: 'Pemeliharaan / Perawatan mesin' }
    ],
    sentences: [{ japanese: '仕事が終わったら道具の整理整頓をします。', furigana: 'しごと が おわったら どうぐ の せいりせいとん を します。', romaji: 'Shigoto ga owattara dougu no seiri seiton o shimasu.', indonesian: 'Setelah pekerjaan selesai, lakukan perapian dan penataan peralatan (5S).' }],
    relatedKanji: ['理', '備', '正']
  }
];
