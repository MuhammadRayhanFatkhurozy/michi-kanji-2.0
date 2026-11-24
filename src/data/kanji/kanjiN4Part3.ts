import { KanjiItem } from '../../types';

export const KANJI_N4_PART3: KanjiItem[] = [
  {
    id: 'k-n4-126', kanji: '落', level: 'N4', meaningId: 'Jatuh, Menjatuhkan, Tenang',
    onyomi: ['ラク'], kunyomi: ['お・ちる', 'お・とす'], primaryReading: 'おちる',
    cleanOnyomi: 'ラク', cleanKunyomi: 'おちる、おとす',
    strokeCount: 12, radical: '艸', radicalName: 'Kusakammuri (Rumput)',
    strokeOrderGuide: ['1-3. Rumput (艹) di atas', '4-12. Masing-masing di air (洛) di bawah'],
    examples: [
      { word: '落ちる', reading: 'おちる (Ochiru)', meaningId: 'Jatuh / Gagal ujian' },
      { word: '落とす', reading: 'おとす (Otosu)', meaningId: 'Menjatuhkan / Menghilangkan' },
      { word: '落ち着く', reading: 'おちつく (Ochitsuku)', meaningId: 'Tenang / Tidak panik' }
    ],
    sentences: [{ japanese: '財布を落としたのですぐ交番へ行きました。', furigana: 'さいふ を おとした ので すぐ こうばん へ いきました。', romaji: 'Saifu o otoshita node sugu kouban e ikimashita.', indonesian: 'Karena menjatuhkan dompet, saya segera pergi ke pos polisi.' }],
    relatedKanji: ['拾', '捨', '葉']
  },
  {
    id: 'k-n4-127', kanji: '拾', level: 'N4', meaningId: 'Memungut, Mengambil',
    onyomi: ['シュウ', 'ジュウ'], kunyomi: ['ひろ・う'], primaryReading: 'ひろう',
    cleanOnyomi: 'シュウ、ジュウ', cleanKunyomi: 'ひろう',
    strokeCount: 9, radical: '手', radicalName: 'Tehen (Tangan)',
    strokeOrderGuide: ['1-3. Radikal tangan (扌) di kiri', '4-9. Cocok/gabung (合) di kanan'],
    examples: [
      { word: '拾う', reading: 'ひろう (Hirou)', meaningId: 'Memungut / Menemukan di jalan' },
      { word: '拾得物', reading: 'しゅうとくぶつ (Shuudokubutsu)', meaningId: 'Barang temuan' }
    ],
    sentences: [{ japanese: '床に落ちていたゴミを拾ってゴミ箱に捨てました。', furigana: 'ゆか に おちて いた ゴミ を ひろって ゴミばこ に すてました。', romaji: 'Yuka ni ochite ita gomi o hirotte gomibako ni sutemashita.', indonesian: 'Saya memungut sampah yang jatuh di lantai lalu membuangnya ke tempat sampah.' }],
    relatedKanji: ['落', '捨', '手']
  },
  {
    id: 'k-n4-128', kanji: '捨', level: 'N4', meaningId: 'Membuang, Meninggalkan',
    onyomi: ['シャ'], kunyomi: ['す・てる'], primaryReading: 'すてる',
    cleanOnyomi: 'シャ', cleanKunyomi: 'すてる',
    strokeCount: 11, radical: '手', radicalName: 'Tehen (Tangan)',
    strokeOrderGuide: ['1-3. Radikal tangan (扌) di kiri', '4-11. Rumah/pondok (舎) di kanan'],
    examples: [
      { word: '捨てる', reading: 'すてる (Suteru)', meaningId: 'Membuang' },
      { word: '燃えるゴミを捨てる', reading: 'もえるゴミをすてる (Moeru gomi o suteru)', meaningId: 'Membuang sampah yang bisa dibakar' }
    ],
    sentences: [{ japanese: '日本ではゴミを分別して捨てなければなりません。', furigana: 'にほん で は ゴミ を ぶんべつ して すてなければ なりません。', romaji: 'Nihon de wa gomi o bunbetsu shite sutenakereba narimasen.', indonesian: 'Di Jepang sampah harus dipilah sebelum dibuang.' }],
    relatedKanji: ['拾', '落', '箱']
  },
  {
    id: 'k-n4-129', kanji: '便', level: 'N4', meaningId: 'Praktis, Nyaman, Surat/Kabar, Penerbangan',
    onyomi: ['ベン', 'ビン'], kunyomi: ['たよ・り'], primaryReading: 'べん',
    cleanOnyomi: 'ベン、ビン', cleanKunyomi: 'たより',
    strokeCount: 9, radical: '人', radicalName: 'Ninben (Orang)',
    strokeOrderGuide: ['1-2. Radikal orang (亻) di kiri', '3-9. Lebih/mengubah (更) di kanan'],
    examples: [
      { word: '便利', reading: 'べんり (Benri)', meaningId: 'Praktis / Nyaman' },
      { word: '不便', reading: 'ふべん (Fuben)', meaningId: 'Tidak praktis / Merepotkan' },
      { word: '郵便局', reading: 'ゆうびんきょく (Yuubinkyoku)', meaningId: 'Kantor pos' }
    ],
    sentences: [{ japanese: '駅の近くに住んでいるのでとても便利です。', furigana: 'えき の ちかく に すんで いる ので とても べんり です。', romaji: 'Eki no chikaku ni sunde iru node totemo benri desu.', indonesian: 'Karena tinggal dekat stasiun, hidup terasa sangat praktis.' }],
    relatedKanji: ['利', '不', '局']
  },
  {
    id: 'k-n4-130', kanji: '利', level: 'N4', meaningId: 'Keuntungan, Manfaat, Berguna',
    onyomi: ['リ'], kunyomi: ['き・く'], primaryReading: 'り',
    cleanOnyomi: 'リ', cleanKunyomi: 'きく',
    strokeCount: 7, radical: '刀', radicalName: 'Rittou (Pisau)',
    strokeOrderGuide: ['1-5. Padi (禾) di kiri', '6-7. Pisau (刂) di kanan'],
    examples: [
      { word: '便利', reading: 'べんり (Benri)', meaningId: 'Praktis / Berguna' },
      { word: '利用', reading: 'りよう (Riyou)', meaningId: 'Memanfaatkan / Menggunakan fasilitas' },
      { word: '利益', reading: 'りえき (Rieki)', meaningId: 'Keuntungan / Laba' }
    ],
    sentences: [{ japanese: '会社の寮の食堂を毎日利用しています。', furigana: 'かいしゃ の りょう の しょくどう を まいにち りよう して います。', romaji: 'Kaisha no ryou no shokudou o mainichi riyou shite imasu.', indonesian: 'Saya setiap hari menggunakan kantin asrama perusahaan.' }],
    relatedKanji: ['便', '用', '益']
  },
  {
    id: 'k-n4-131', kanji: '不', level: 'N4', meaningId: 'Tidak, Kurang, Negatif (Prefiks)',
    onyomi: ['フ', 'ブ'], kunyomi: [], primaryReading: 'ふ',
    cleanOnyomi: 'フ、ブ', cleanKunyomi: '',
    strokeCount: 4, radical: '一', radicalName: 'Ichi (Satu)',
    strokeOrderGuide: ['1. Horizontal atas', '2. Sapuan miring kiri tengah', '3. Vertikal tengah', '4. Titik kanan'],
    examples: [
      { word: '不便', reading: 'ふべん (Fuben)', meaningId: 'Tidak praktis' },
      { word: '不安', reading: 'ふあん (Fuan)', meaningId: 'Cemas / Gelisah' },
      { word: '不足', reading: 'ふそく (Fusoku)', meaningId: 'Kekurangan' }
    ],
    sentences: [{ japanese: '日本へ行く前は言葉のことが少し不安でした。', furigana: 'にほん へ いく まえ は ことば の こと が すこし ふあん でした。', romaji: 'Nihon e iku mae wa kotoba no koto ga sukoshi fuan deshita.', indonesian: 'Sebelum berangkat ke Jepang saya agak cemas soal bahasa.' }],
    relatedKanji: ['無', '非', '安']
  },
  {
    id: 'k-n4-132', kanji: '無', level: 'N4', meaningId: 'Tidak ada, Tanpa, Gratis',
    onyomi: ['ム', 'ブ'], kunyomi: ['な・い'], primaryReading: 'ない',
    cleanOnyomi: 'ム、ブ', cleanKunyomi: 'ない',
    strokeCount: 12, radical: '火', radicalName: 'Rekka (Api)',
    strokeOrderGuide: ['1-2. Miring kiri dan horizontal', '3-7. Empat vertikal dan horizontal', '8. Horizontal alas', '9-12. Empat titik api (灬)'],
    examples: [
      { word: '無料', reading: 'むりょう (Muryou)', meaningId: 'Gratis / Tanpa biaya' },
      { word: '無理', reading: 'むり (Muri)', meaningId: 'Mustahil / Memaksakan diri' },
      { word: '無事', reading: 'ぶじ (Buji)', meaningId: 'Selamat tanpa cedera' }
    ],
    sentences: [{ japanese: '体のために無理をしないでくださいね。', furigana: 'からだ の ため に むり を しないで ください ね。', romaji: 'Karada no tame ni muri o shinaide kudasai ne.', indonesian: 'Demi kesehatan tubuh Anda, jangan memaksakan diri ya.' }],
    relatedKanji: ['有', '不', '料']
  },
  {
    id: 'k-n4-133', kanji: '有', level: 'N4', meaningId: 'Ada, Memiliki',
    onyomi: ['ユウ', 'ウ'], kunyomi: ['あ・る'], primaryReading: 'ある',
    cleanOnyomi: 'ユウ、ウ', cleanKunyomi: 'ある',
    strokeCount: 6, radical: '月', radicalName: 'Tsuki (Bulan)',
    strokeOrderGuide: ['1. Sapuan miring kiri', '2. Horizontal panjang', '3-6. Bulan (月) di bawah'],
    examples: [
      { word: '有名', reading: 'ゆうめい (Yuumei)', meaningId: 'Terkenal' },
      { word: '有料', reading: 'ゆうりょう (Yuuryou)', meaningId: 'Berbayar' },
      { word: '有給休暇', reading: 'ゆうきゅうきゅうか (Yuukyuu kyuuka)', meaningId: 'Cuti tahunan berbayar' }
    ],
    sentences: [{ japanese: '富士山は世界でとても有名な山です。', furigana: 'ふじさん は せかい で とても ゆうめい な やま です。', romaji: 'Fujisan wa sekai de totemo yuumei na yama desu.', indonesian: 'Gunung Fuji adalah gunung yang sangat terkenal di dunia.' }],
    relatedKanji: ['無', '名', '休']
  },
  {
    id: 'k-n4-134', kanji: '非', level: 'N4', meaningId: 'Bukan, Sangat, Kesalahan/Darurat',
    onyomi: ['ヒ'], kunyomi: [], primaryReading: 'ひ',
    cleanOnyomi: 'ヒ', cleanKunyomi: '',
    strokeCount: 8, radical: '非', radicalName: 'Arazu (Bukan)',
    strokeOrderGuide: ['1-4. Tulang kiri dan tiga sayap', '5-8. Tulang kanan dan tiga sayap'],
    examples: [
      { word: '是非', reading: 'ぜひ (Zehi)', meaningId: 'Pastikan / Sungguh-sungguh' },
      { word: '非常に', reading: 'ひじょうに (Hijou ni)', meaningId: 'Sangat / Luar biasa' },
      { word: '非常口', reading: 'ひじょうぐち (Hijouguchi)', meaningId: 'Pintu darurat' }
    ],
    sentences: [{ japanese: '機会があれば是非インドネシアへ来てください。', furigana: 'きかい が あれば ぜひ インドネシア へ きて ください。', romaji: 'Kikai ga areba zehi Indoneshia e kite kudasai.', indonesian: 'Jika ada kesempatan, pastikan datang ke Indonesia ya.' }],
    relatedKanji: ['不', '無', '常']
  },
  {
    id: 'k-n4-135', kanji: '特', level: 'N4', meaningId: 'Khusus, Spesial, Istimewa',
    onyomi: ['トク'], kunyomi: [], primaryReading: 'とく',
    cleanOnyomi: 'トク', cleanKunyomi: '',
    strokeCount: 10, radical: '牛', radicalName: 'Ushihen (Sapi)',
    strokeOrderGuide: ['1-4. Sapi (牜) di kiri', '5-10. Kuil (寺) di kanan'],
    examples: [
      { word: '特に', reading: 'とくに (Toku ni)', meaningId: 'Terutama / Khususnya' },
      { word: '特別', reading: 'とくべつ (Tokubetsu)', meaningId: 'Spesial / Istimewa' },
      { word: '特定技能', reading: 'とくていぎのう (Tokutei Ginou)', meaningId: 'Visa Pekerja Berketerampilan Khusus (SSW)' }
    ],
    sentences: [{ japanese: '特定技能の試験に合格して日本で働きます。', furigana: 'とくていぎのう の しけん に ごうかく して にほん で はたらきます。', romaji: 'Tokutei Ginou no shiken ni goukaku shite Nihon de hatarakimasu.', indonesian: 'Saya lulus ujian Tokutei Ginou dan bekerja di Jepang.' }],
    relatedKanji: ['別', '定', '能']
  },
  {
    id: 'k-n4-136', kanji: '別', level: 'N4', meaningId: 'Berpisah, Berbeda, Terpisah',
    onyomi: ['ベツ'], kunyomi: ['わか・れる'], primaryReading: 'べつ',
    cleanOnyomi: 'ベツ', cleanKunyomi: 'わかれる',
    strokeCount: 7, radical: '刀', radicalName: 'Rittou (Pisau)',
    strokeOrderGuide: ['1-5. Mulut dan kekuatan melengkung kiri', '6-7. Pisau (刂) di kanan'],
    examples: [
      { word: '特別', reading: 'とくべつ (Tokubetsu)', meaningId: 'Spesial / Khusus' },
      { word: '別に', reading: 'べつに (Betsu ni)', meaningId: 'Tidak juga / Biasa saja' },
      { word: '分別', reading: 'ぶんべつ (Bunbetsu)', meaningId: 'Pemilahan (Sampah)' }
    ],
    sentences: [{ japanese: 'ゴミは燃えるゴミと燃えないゴミに分別します。', furigana: 'ゴミ は もえる ゴミ と もえない ゴミ に ぶんべつ します。', romaji: 'Gomi wa moeru gomi to moenai gomi ni bunbetsu shimasu.', indonesian: 'Sampah dipilah menjadi sampah mudah terbakar dan tidak terbakar.' }],
    relatedKanji: ['特', '分', '区']
  },
  {
    id: 'k-n4-137', kanji: '普', level: 'N4', meaningId: 'Umum, Biasa, Biasanya',
    onyomi: ['フ'], kunyomi: [], primaryReading: 'ふ',
    cleanOnyomi: 'フ', cleanKunyomi: '',
    strokeCount: 12, radical: '日', radicalName: 'Hi (Matahari)',
    strokeOrderGuide: ['1-8. Sejajar/bersama (並) di atas', '9-12. Matahari (日) di bawah'],
    examples: [
      { word: '普通', reading: 'ふつう (Futsuu)', meaningId: 'Biasa / Umum / Kereta lokal' },
      { word: '普段', reading: 'ふだん (Fudan)', meaningId: 'Sehari-hari / Biasanya' },
      { word: '普及', reading: 'ふきゅう (Fukyuu)', meaningId: 'Penyebaran luas' }
    ],
    sentences: [{ japanese: '普通の電車は各駅に止まります。', furigana: 'ふつう の でんしゃ は かくえき に とまります。', romaji: 'Futsuu no densha wa kakueki ni tomarimasu.', indonesian: 'Kereta lokal biasa berhenti di setiap stasiun.' }],
    relatedKanji: ['通', '段', '特']
  },
  {
    id: 'k-n4-138', kanji: '段', level: 'N4', meaningId: 'Tingkat, Tangga, Tahap',
    onyomi: ['ダン'], kunyomi: [], primaryReading: 'だん',
    cleanOnyomi: 'ダン', cleanKunyomi: '',
    strokeCount: 9, radical: '殳', radicalName: 'Rumata (Tombak)',
    strokeOrderGuide: ['1-5. Tiga tangga vertikal di kiri', '6-9. Tombak (殳) di kanan'],
    examples: [
      { word: '階段', reading: 'かいだん (Kaidan)', meaningId: 'Tangga' },
      { word: '値段', reading: 'ねだん (Nedan)', meaningId: 'Harga barang' },
      { word: '普段', reading: 'ふだん (Fudan)', meaningId: 'Keseharian / Biasanya' }
    ],
    sentences: [{ japanese: '階段を上る時は足元に気をつけてください。', furigana: 'かいだん を のぼる とき は あしもと に き を つけて ください。', romaji: 'Kaidan o noboru toki wa ashimoto ni ki o tsukete kudasai.', indonesian: 'Saat menaiki tangga, harap berhati-hati dengan pijakan kaki.' }],
    relatedKanji: ['普', '階', '値']
  },
  {
    id: 'k-n4-139', kanji: '順', level: 'N4', meaningId: 'Urutan, Lancar, Patuh',
    onyomi: ['ジュン'], kunyomi: [], primaryReading: 'じゅん',
    cleanOnyomi: 'ジュン', cleanKunyomi: '',
    strokeCount: 12, radical: '頁', radicalName: 'Oogai (Kepala)',
    strokeOrderGuide: ['1-3. Sungai (川) di kiri', '4-12. Kepala/halaman (頁) di kanan'],
    examples: [
      { word: '順番', reading: 'じゅんばん (Junban)', meaningId: 'Urutan / Giliran' },
      { word: '順調', reading: 'じゅんちょう (Junchou)', meaningId: 'Lancar / Sesuai rencana' },
      { word: '書き順', reading: 'かきじゅん (Kakijun)', meaningId: 'Urutan goresan kanji' }
    ],
    sentences: [{ japanese: '受付で名前を呼ばれたら順番に入ってください。', furigana: 'うけつけ で なまえ を よばれたら じゅんばん に はいって ください。', romaji: 'Uketsuke de namae o yobaretara junban ni haitte kudasai.', indonesian: 'Jika nama dipanggil di resepsionis, silakan masuk sesuai urutan.' }],
    relatedKanji: ['番', '書', '調']
  },
  {
    id: 'k-n4-140', kanji: '調', level: 'N4', meaningId: 'Memeriksa, Menyelidiki, Kondisi, Nada',
    onyomi: ['チョウ'], kunyomi: ['しら・べる', 'ととの・える'], primaryReading: 'しらべる',
    cleanOnyomi: 'チョウ', cleanKunyomi: 'しらべる、ととのえる',
    strokeCount: 15, radical: '言', radicalName: 'Gonben (Kata)',
    strokeOrderGuide: ['1-7. Radikal kata (言) di kiri', '8-15. Keliling (周) di kanan'],
    examples: [
      { word: '調べる', reading: 'しらべる (Shiraberu)', meaningId: 'Memeriksa / Mencari tahu' },
      { word: '体調', reading: 'たいちょう (Taichou)', meaningId: 'Kondisi kesehatan tubuh' },
      { word: '調査', reading: 'ちょうさ (Chousa)', meaningId: 'Survei / Investigasi' }
    ],
    sentences: [{ japanese: '分からない言葉は辞書で調べます。', furigana: 'わからない ことば は じしょ で しらべます。', romaji: 'Wakaranai kotoba wa jisho de shirabemasu.', indonesian: 'Kata yang tidak saya ketahui saya cari tahu di kamus.' }],
    relatedKanji: ['査', '体', '順']
  },
  {
    id: 'k-n4-141', kanji: '味', level: 'N4', meaningId: 'Rasa, Makna, Pengalaman',
    onyomi: ['ミ'], kunyomi: ['あじ', 'あじ・わう'], primaryReading: 'あじ',
    cleanOnyomi: 'ミ', cleanKunyomi: 'あじ、あじわう',
    strokeCount: 8, radical: '口', radicalName: 'Kuchihen (Mulut)',
    strokeOrderGuide: ['1-3. Mulut (口) di kiri', '4-8. Belum (未) di kanan'],
    examples: [
      { word: '味', reading: 'あじ (Aji)', meaningId: 'Rasa makanan' },
      { word: '意味', reading: 'いみ (Imi)', meaningId: 'Arti / Makna' },
      { word: '趣味', reading: 'しゅみ (Shumi)', meaningId: 'Hobi / Kegemaran' }
    ],
    sentences: [{ japanese: 'この漢字の意味を教えていただけませんか。', furigana: 'この かんじ の いみ を おしえて いただけません か。', romaji: 'Kono kanji no imi o oshiete itadakemasen ka.', indonesian: 'Bisakah Anda memberi tahu arti dari kanji ini?' }],
    relatedKanji: ['食', '意', '口']
  },
  {
    id: 'k-n4-142', kanji: '香', level: 'N4', meaningId: 'Harum, Aroma, Dupa',
    onyomi: ['コウ', 'キョウ'], kunyomi: ['かお・り', 'か'], primaryReading: 'かおり',
    cleanOnyomi: 'コウ、キョウ', cleanKunyomi: 'かおり、か',
    strokeCount: 9, radical: '香', radicalName: 'Kaori (Harum)',
    strokeOrderGuide: ['1-5. Padi (禾) di atas', '6-9. Matahari (日) di bawah'],
    examples: [
      { word: '香り', reading: 'かおり (Kaori)', meaningId: 'Aroma / Wewangian' },
      { word: '香水', reading: 'こうすい (Kousui)', meaningId: 'Parfum / Minyak wangi' },
      { word: '香川県', reading: 'かがわけん (Kagawa-ken)', meaningId: 'Prefektur Kagawa' }
    ],
    sentences: [{ japanese: '美味しいコーヒーのいい香りがしますね。', furigana: 'おいしい コーヒー の いい かおり が します ね。', romaji: 'Oishii koohii no ii kaori ga shimasu ne.', indonesian: 'Tercium aroma kopi nikmat yang harum ya.' }],
    relatedKanji: ['味', '花', '水']
  },
  {
    id: 'k-n4-143', kanji: '音', level: 'N4', meaningId: 'Suara (Benda/Alat), Bunyi',
    onyomi: ['オン', 'イン'], kunyomi: ['おと', 'ね'], primaryReading: 'おと',
    cleanOnyomi: 'オン、イン', cleanKunyomi: 'おと、ね',
    strokeCount: 9, radical: '音', radicalName: 'Oto (Bunyi)',
    strokeOrderGuide: ['1-5. Berdiri (立) di atas', '6-9. Matahari (日) di bawah'],
    examples: [
      { word: '音', reading: 'おと (Oto)', meaningId: 'Suara / Bunyi benda' },
      { word: '音楽', reading: 'おんがく (Ongaku)', meaningId: 'Musik' },
      { word: '発音', reading: 'はつおん (Hatsuon)', meaningId: 'Pelafalan / Pengucapan' }
    ],
    sentences: [{ japanese: '毎日日本語の発音を練習しています。', furigana: 'まいにち にほんご の はつおん を れんしゅう して います。', romaji: 'Mainichi nihongo no hatsuon o renshuu shite imasu.', indonesian: 'Setiap hari saya berlatih pelafalan bahasa Jepang.' }],
    relatedKanji: ['声', '楽', '発']
  },
  {
    id: 'k-n4-144', kanji: '静', level: 'N4', meaningId: 'Tenang, Sunyi, Diam',
    onyomi: ['セイ', 'ジョウ'], kunyomi: ['しず・か', 'しず・まる'], primaryReading: 'しずか',
    cleanOnyomi: 'セイ、ジョウ', cleanKunyomi: 'しずか、しずまる',
    strokeCount: 14, radical: '青', radicalName: 'Ao (Biru)',
    strokeOrderGuide: ['1-8. Biru (青) di kiri', '9-14. Berebut/tangan (争) di kanan'],
    examples: [
      { word: '静か', reading: 'しずか (Shizuka)', meaningId: 'Tenang / Sunyi / Sepi' },
      { word: '静岡県', reading: 'しずおかけん (Shizuoka-ken)', meaningId: 'Prefektur Shizuoka' },
      { word: '安静', reading: 'あんせい (Ansei)', meaningId: 'Istirahat total (Medis)' }
    ],
    sentences: [{ japanese: '図書館の中はとても静かです。', furigana: 'としょかん の なか は とても しずか です。', romaji: 'Toshokan no naka wa totemo shizuka desu.', indonesian: 'Di dalam perpustakaan sangat tenang.' }],
    relatedKanji: ['騒', '青', '安']
  },
  {
    id: 'k-n4-145', kanji: '騒', level: 'N4', meaningId: 'Berisik, Gaduh, Heboh',
    onyomi: ['ソウ'], kunyomi: ['さわ・ぐ'], primaryReading: 'さわぐ',
    cleanOnyomi: 'ソウ', cleanKunyomi: 'さわぐ',
    strokeCount: 18, radical: '馬', radicalName: 'Umahen (Kuda)',
    strokeOrderGuide: ['1-10. Kuda (馬) di kiri', '11-18. Tangan dan serangga (蚤) di kanan'],
    examples: [
      { word: '騒ぐ', reading: 'さわぐ (Sawagu)', meaningId: 'Berisik / Membuat gaduh' },
      { word: '騒音', reading: 'そうおん (Souon)', meaningId: 'Kebisingan suara' },
      { word: '大騒ぎ', reading: 'おおさわぎ (Oosawagi)', meaningId: 'Keributan besar' }
    ],
    sentences: [{ japanese: '電車や病院では大きな声で騒がないでください。', furigana: 'でんしゃ や びょういん で は おおきな こえ で さわがないで ください。', romaji: 'Densha ya byouin de wa ookina koe de sawaganaide kudasai.', indonesian: 'Di kereta dan rumah sakit tolong jangan berisik dengan suara keras.' }],
    relatedKanji: ['静', '音', '馬']
  },
  {
    id: 'k-n4-146', kanji: '清', level: 'N4', meaningId: 'Bersih, Murni, Jernih',
    onyomi: ['セイ', 'ショウ'], kunyomi: ['きよ・い'], primaryReading: 'せい',
    cleanOnyomi: 'セイ、ショウ', cleanKunyomi: 'きよい',
    strokeCount: 11, radical: '水', radicalName: 'Sanzui (Air)',
    strokeOrderGuide: ['1-3. Tiga titik air (氵) di kiri', '4-11. Biru (青) di kanan'],
    examples: [
      { word: '清潔', reading: 'せいけつ (Seiketsu)', meaningId: 'Bersih dan higienis (5S)' },
      { word: '清掃', reading: 'せいそう (Seisou)', meaningId: 'Pembersihan ruangan/gedung' },
      { word: '清水寺', reading: 'きよみずでら (Kiyomizudera)', meaningId: 'Kuil Kiyomizu Kyoto' }
    ],
    sentences: [{ japanese: '食品工場では常に清潔を保ちます。', furigana: 'しょくひん こうじょう で は つね に せいけつ を たもちます。', romaji: 'Shokuhin koujou de wa tsuneni seiketsu o tamochimasu.', indonesian: 'Di pabrik makanan kebersihan dan higienitas selalu dijaga.' }],
    relatedKanji: ['汚', '青', '掃']
  },
  {
    id: 'k-n4-147', kanji: '汚', level: 'N4', meaningId: 'Kotor, Tercemar',
    onyomi: ['オ'], kunyomi: ['よご・れる', 'よご・す', 'きたな・い'], primaryReading: 'きたない',
    cleanOnyomi: 'オ', cleanKunyomi: 'よごれる、よごす、きたない',
    strokeCount: 6, radical: '水', radicalName: 'Sanzui (Air)',
    strokeOrderGuide: ['1-3. Tiga titik air (氵) di kiri', '4-6. Lengkungan alas (亏) di kanan'],
    examples: [
      { word: '汚い', reading: 'きたない (Kitanai)', meaningId: 'Kotor / Jorok' },
      { word: '汚れる', reading: 'よごれる (Yogoreru)', meaningId: 'Menjadi kotor' },
      { word: '汚染', reading: 'おせん (Osen)', meaningId: 'Polusi / Pencemaran' }
    ],
    sentences: [{ japanese: 'シャツが汚れたので洗濯機で洗います。', furigana: 'シャツ が よごれた ので せんたくき で あらいます。', romaji: 'Shatsu ga yogoreta node sentakuki de araimasu.', indonesian: 'Karena kemejanya kotor, saya mencucinya di mesin cuci.' }],
    relatedKanji: ['清', '洗', '水']
  },
  {
    id: 'k-n4-148', kanji: '美', level: 'N4', meaningId: 'Indah, Cantik, Bagus',
    onyomi: ['ビ'], kunyomi: ['うつく・しい'], primaryReading: 'うつくしい',
    cleanOnyomi: 'ビ', cleanKunyomi: 'うつくしい',
    strokeCount: 9, radical: '羊', radicalName: 'Hitsuji (Domba)',
    strokeOrderGuide: ['1-6. Domba (羊) di atas', '7-9. Besar (大) di bawah'],
    examples: [
      { word: '美しい', reading: 'うつくしい (Utsukushii)', meaningId: 'Indah / Cantik' },
      { word: '美術館', reading: 'びじゅつかん (Bijutsukan)', meaningId: 'Museum seni' },
      { word: '美味しい', reading: 'おいしい (Oishii)', meaningId: 'Lezat / Enak' }
    ],
    sentences: [{ japanese: '日本の四季の景色はとても美しいです。', furigana: 'にほん の しき の けしき は とても うつくしい です。', romaji: 'Nihon no shiki no keshiki wa totemo utsukushii desu.', indonesian: 'Pemandangan empat musim di Jepang sangatlah indah.' }],
    relatedKanji: ['醜', '味', '館']
  },
  {
    id: 'k-n4-149', kanji: '醜', level: 'N4', meaningId: 'Buruk rupa, Jelek',
    onyomi: ['シュウ'], kunyomi: ['みにく・い'], primaryReading: 'みにくい',
    cleanOnyomi: 'シュウ', cleanKunyomi: 'みにくい',
    strokeCount: 17, radical: '酉', radicalName: 'Hiyomi-no-tori (Arak)',
    strokeOrderGuide: ['1-7. Sake/guci (酉) di kiri', '8-17. Hantu/roh (鬼) di kanan'],
    examples: [
      { word: '醜い', reading: 'みにくい (Minikui)', meaningId: 'Jelek / Buruk rupa' },
      { word: '見苦しい', reading: 'みぐるしい (Migurushii)', meaningId: 'Tidak sedap dipandang' }
    ],
    sentences: [{ japanese: '心の醜い言葉は使わないようにしましょう。', furigana: 'こころ の みにくい ことば は つかわない よう に しましょう。', romaji: 'Kokoro no minikui kotoba wa tsukawanai you ni shimashou.', indonesian: 'Mari berusaha tidak menggunakan kata-kata yang buruk.' }],
    relatedKanji: ['美', '悪', '鬼']
  },
  {
    id: 'k-n4-150', kanji: '難', level: 'N4', meaningId: 'Sulit, Susah, Bencana',
    onyomi: ['ナン'], kunyomi: ['むずか・しい', 'かた・い'], primaryReading: 'むずかしい',
    cleanOnyomi: 'ナン', cleanKunyomi: 'むずかしい、かたい',
    strokeCount: 18, radical: '隹', radicalName: 'Furutori (Burung pendek)',
    strokeOrderGuide: ['1-10. Komponen tanah liat/sulit di kiri', '11-18. Burung ekor pendek (隹) di kanan'],
    examples: [
      { word: '難しい', reading: 'むずかしい (Muzukashii)', meaningId: 'Sulit / Susah' },
      { word: '避難', reading: 'ひなん (Hinan)', meaningId: 'Evakuasi bencana' },
      { word: '困難', reading: 'こんなん (Konnan)', meaningId: 'Kesulitan besar' }
    ],
    sentences: [{ japanese: '漢字は難しいですが毎日書けば覚えられます。', furigana: 'かんじ は むずかしい です が まいにち かけば おぼえられます。', romaji: 'Kanji wa muzukashii desu ga mainichi kakeba oboeraremasu.', indonesian: 'Kanji memang sulit, namun jika ditulis setiap hari bisa dihafalkan.' }],
    relatedKanji: ['易', '訓', '災']
  },
  {
    id: 'k-n4-151', kanji: '易', level: 'N4', meaningId: 'Mudah, Menukar, Ramalan',
    onyomi: ['イ', 'エキ'], kunyomi: ['やさ・しい'], primaryReading: 'やさしい',
    cleanOnyomi: 'イ、エキ', cleanKunyomi: 'やさしい',
    strokeCount: 8, radical: '日', radicalName: 'Hi (Matahari)',
    strokeOrderGuide: ['1-4. Matahari (日) di atas', '5-8. Benda/jangan (勿) di bawah'],
    examples: [
      { word: '易しい', reading: 'やさしい (Yasashii)', meaningId: 'Mudah / Gampang' },
      { word: '貿易', reading: 'ぼうえき (Boueki)', meaningId: 'Perdagangan luar negeri' },
      { word: '安易', reading: 'あんい (An-i)', meaningId: 'Terlalu menggampangkan' }
    ],
    sentences: [{ japanese: 'この入門の本はとても易しくて読みやすいです。', furigana: 'この にゅうもん の ほん は とても やさしくて よみやすい です。', romaji: 'Kono nyuumon no hon wa totemo yasashikute yomiyasui desu.', indonesian: 'Buku pengantar ini sangat mudah dan gampang dibaca.' }],
    relatedKanji: ['難', '貿', '楽']
  },
  {
    id: 'k-n4-152', kanji: '危', level: 'N4', meaningId: 'Bahaya, Kritis',
    onyomi: ['キ'], kunyomi: ['あぶ・ない', 'あや・うい'], primaryReading: 'あぶない',
    cleanOnyomi: 'キ', cleanKunyomi: 'あぶない、あやうい',
    strokeCount: 6, radical: '卩', radicalName: 'Fushizukuri (Segel)',
    strokeOrderGuide: ['1-2. Kepala miring atas', '3-4. Tebing (厂)', '5-6. Segel bengkok bawah (厄)'],
    examples: [
      { word: '危ない', reading: 'あぶない (Abunai)', meaningId: 'Berbahaya!' },
      { word: '危険', reading: 'きけん (Kiken)', meaningId: 'Bahaya / Risiko kerja' },
      { word: '危機', reading: 'きき (Kiki)', meaningId: 'Krisis' }
    ],
    sentences: [{ japanese: 'ここは機械が動いているので大変危険です。', furigana: 'ここ は きかい が うごいて いる ので たいへん きけん です。', romaji: 'Koko wa kikai ga ugoite iru node taihen kiken desu.', indonesian: 'Di sini mesin sedang beroperasi sehingga sangat berbahaya.' }],
    relatedKanji: ['安', '全', '防']
  },
  {
    id: 'k-n4-153', kanji: '全', level: 'N4', meaningId: 'Semua, Seluruh, Aman',
    onyomi: ['ゼン'], kunyomi: ['まった・く', 'すべ・て'], primaryReading: 'ぜん',
    cleanOnyomi: 'ゼン', cleanKunyomi: 'まったく、すべて',
    strokeCount: 6, radical: '入', radicalName: 'Hito-yane (Atap)',
    strokeOrderGuide: ['1-2. Atap manusia (人) di atas', '3-6. Raja (王) di bawah'],
    examples: [
      { word: '安全', reading: 'あんぜん (Anzen)', meaningId: 'Aman / Keselamatan' },
      { word: '全部', reading: 'ぜんぶ (Zenbu)', meaningId: 'Semuanya' },
      { word: '全員', reading: 'ぜんいん (Zen-in)', meaningId: 'Semua anggota' }
    ],
    sentences: [{ japanese: '工場では毎日安全第一で仕事をします。', furigana: 'こうじょう で は まいにち あんぜんだいいち で しごと を します。', romaji: 'Koujou de wa mainichi anzen daiichi de shigoto o shimasu.', indonesian: 'Di pabrik kami bekerja setiap hari dengan prinsip keselamatan nomor satu.' }],
    relatedKanji: ['安', '員', '部']
  },
  {
    id: 'k-n4-154', kanji: '最', level: 'N4', meaningId: 'Paling, Ter-, Tertinggi',
    onyomi: ['サイ'], kunyomi: ['もっと・も'], primaryReading: 'さい',
    cleanOnyomi: 'サイ', cleanKunyomi: 'もっとも',
    strokeCount: 12, radical: '日', radicalName: 'Hi (Matahari)',
    strokeOrderGuide: ['1-4. Matahari (日) di atas', '5-12. Mengambil (取) di bawah'],
    examples: [
      { word: '最近', reading: 'さいきん (Saikin)', meaningId: 'Akhir-akhir ini' },
      { word: '最初', reading: 'さいしょ (Saisho)', meaningId: 'Pertama kali / Awal' },
      { word: '最後', reading: 'さいご (Saigo)', meaningId: 'Terakhir' }
    ],
    sentences: [{ japanese: '最後まで諦めずに頑張りましょう。', furigana: 'さいご まで あきらめず に がんばりましょう。', romaji: 'Saigo made akiramezu ni ganbarimashou.', indonesian: 'Ayo berjuang hingga akhir tanpa menyerah.' }],
    relatedKanji: ['初', '後', '近']
  },
  {
    id: 'k-n4-155', kanji: '初', level: 'N4', meaningId: 'Awal, Pertama kali',
    onyomi: ['ショ'], kunyomi: ['はじ・め', 'はつ'], primaryReading: 'はじめ',
    cleanOnyomi: 'ショ', cleanKunyomi: 'はじめ、はつ',
    strokeCount: 7, radical: '刀', radicalName: 'Katana (Pedang)',
    strokeOrderGuide: ['1-5. Radikal pakaian (衤) di kiri', '6-7. Pedang (刀) di kanan'],
    examples: [
      { word: '初めて', reading: 'はじめて (Hajimete)', meaningId: 'Pertama kalinya' },
      { word: '最初', reading: 'さいしょ (Saisho)', meaningId: 'Awal mula' },
      { word: '初級', reading: 'しょきゅう (Shokyuu)', meaningId: 'Tingkat pemula' }
    ],
    sentences: [{ japanese: '日本へ来たのは今年が初めてです。', furigana: 'にほん へ きた の は ことし が はじめて です。', romaji: 'Nihon e kita no wa kotoshi ga hajimete desu.', indonesian: 'Datang ke Jepang tahun ini adalah pertama kalinya bagi saya.' }],
    relatedKanji: ['最', '末', '始']
  },
  {
    id: 'k-n4-156', kanji: '末', level: 'N4', meaningId: 'Akhir, Ujung',
    onyomi: ['マツ', 'バツ'], kunyomi: ['すえ'], primaryReading: 'まつ',
    cleanOnyomi: 'マツ、バツ', cleanKunyomi: 'すえ',
    strokeCount: 5, radical: '木', radicalName: 'Ki (Pohon)',
    strokeOrderGuide: ['1. Horizontal atas panjang', '2. Horizontal kedua lebih pendek', '3. Vertikal tengah', '4. Sapuan kiri', '5. Sapuan kanan'],
    examples: [
      { word: '週末', reading: 'しゅうまつ (Shuumatsu)', meaningId: 'Akhir pekan' },
      { word: '月末', reading: 'げつまつ (Getsumatsu)', meaningId: 'Akhir bulan' },
      { word: '年末', reading: 'ねんまつ (Nenmatsu)', meaningId: 'Akhir tahun' }
    ],
    sentences: [{ japanese: '週末は部屋を掃除したり買い物をしたりします。', furigana: 'しゅうまつ は へや を そうじ したり かいもの を したり します。', romaji: 'Shuumatsu wa heya o souji shitari kaimono o shitari shimasu.', indonesian: 'Pada akhir pekan saya membersihkan kamar dan berbelanja.' }],
    relatedKanji: ['初', '週', '木']
  },
  {
    id: 'k-n4-157', kanji: '次', level: 'N4', meaningId: 'Berikutnya, Selanjutnya',
    onyomi: ['ジ', 'シ'], kunyomi: ['つぎ', 'つ・ぐ'], primaryReading: 'つぎ',
    cleanOnyomi: 'ジ、シ', cleanKunyomi: 'つぎ、つぐ',
    strokeCount: 6, radical: '欠', radicalName: 'Akubi (Menguap)',
    strokeOrderGuide: ['1-2. Dua titik es (冫) di kiri', '3-6. Menguap (欠) di kanan'],
    examples: [
      { word: '次', reading: 'つぎ (Tsugi)', meaningId: 'Berikutnya / Selanjutnya' },
      { word: '次の日', reading: 'つぎのひ (Tsugi no hi)', meaningId: 'Keesokan harinya' },
      { word: '目次', reading: 'もくじ (Mokuji)', meaningId: 'Daftar isi' }
    ],
    sentences: [{ japanese: '次のバスは十分後に来ます。', furigana: 'つぎ の バス は じゅっぷんご に きます。', romaji: 'Tsugi no basu wa juppungo ni kimasu.', indonesian: 'Bus berikutnya akan datang sepuluh menit lagi.' }],
    relatedKanji: ['前', '後', '日']
  },
  {
    id: 'k-n4-158', kanji: '昔', level: 'N4', meaningId: 'Dahulu kala, Masa lampau',
    onyomi: ['セキ', 'シャク'], kunyomi: ['むかし'], primaryReading: 'むかし',
    cleanOnyomi: 'セキ、シャク', cleanKunyomi: 'むかし',
    strokeCount: 8, radical: '日', radicalName: 'Hi (Matahari)',
    strokeOrderGuide: ['1-4. Rumput/silang atas', '5-8. Matahari (日) di bawah'],
    examples: [
      { word: '昔', reading: 'むかし (Mukashi)', meaningId: 'Zaman dahulu' },
      { word: '昔話', reading: 'むかしばなし (Mukashibanashi)', meaningId: 'Cerita rakyat / Dongeng lama' }
    ],
    sentences: [{ japanese: 'ここは昔とても静かな村でした。', furigana: 'ここ は むかし とても しずか な むら でした。', romaji: 'Koko wa mukashi totemo shizuka na mura deshita.', indonesian: 'Dahulu tempat ini adalah desa yang sangat tenang.' }],
    relatedKanji: ['借', '古', '今']
  },
  {
    id: 'k-n4-159', kanji: '将', level: 'N4', meaningId: 'Masa depan, Jenderal, Pemimpin',
    onyomi: ['ショウ'], kunyomi: [], primaryReading: 'しょう',
    cleanOnyomi: 'ショウ', cleanKunyomi: '',
    strokeCount: 10, radical: '寸', radicalName: 'Sun (Ukuran/Tangan)',
    strokeOrderGuide: ['1-3. Panel kiri (丬)', '4-7. Cakar atas (爫)', '8-10. Ukuran tangan (寸) kanan bawah'],
    examples: [
      { word: '将来', reading: 'しょうらい (Shourai)', meaningId: 'Masa depan' },
      { word: '将棋', reading: 'しょうぎ (Shougi)', meaningId: 'Catur tradisional Jepang (Shogi)' }
    ],
    sentences: [{ japanese: '将来の夢は日本とインドネシアの架け橋になることです。', furigana: 'しょうらい の ゆめ は にほん と インドネシア の かけはし に なる こと です。', romaji: 'Shourai no yume wa Nihon to Indoneshia no kakehashi ni naru koto desu.', indonesian: 'Impian masa depan saya adalah menjadi jembatan antara Jepang dan Indonesia.' }],
    relatedKanji: ['来', '寸', '橋']
  },
  {
    id: 'k-n4-160', kanji: '台', level: 'N4', meaningId: 'Panggung, Alas, Satuan hitung mesin/kendaraan',
    onyomi: ['ダイ', 'タイ'], kunyomi: [], primaryReading: 'だい',
    cleanOnyomi: 'ダイ、タイ', cleanKunyomi: '',
    strokeCount: 5, radical: '口', radicalName: 'Kuchi (Mulut)',
    strokeOrderGuide: ['1-2. Segitiga (ム) di atas', '3-5. Kotak mulut (口) di bawah'],
    examples: [
      { word: '一台', reading: 'いちだい (Ichidai)', meaningId: 'Satu unit (Mobil/mesin/komputer)' },
      { word: '台風', reading: 'たいふう (Taifuu)', meaningId: 'Angin topan / Taifun' },
      { word: '台所', reading: 'だいどころ (Daidokoro)', meaningId: 'Dapur' }
    ],
    sentences: [{ japanese: '明日は大きな台風が来るそうです。', furigana: 'あした は おおきな たいふう が くる そう です。', romaji: 'Ashita wa ookina taifuu ga kuru sou desu.', indonesian: 'Katanya besok akan datang angin topan besar.' }],
    relatedKanji: ['風', '所', '車']
  },
  {
    id: 'k-n4-161', kanji: '番', level: 'N4', meaningId: 'Nomor, Urutan, Giliran jaga',
    onyomi: ['バン'], kunyomi: [], primaryReading: 'ばん',
    cleanOnyomi: 'バン', cleanKunyomi: '',
    strokeCount: 12, radical: '田', radicalName: 'Ta (Sawah)',
    strokeOrderGuide: ['1-7. Sapuan beras atas (釆)', '8-12. Sawah (田) di bawah'],
    examples: [
      { word: '番号', reading: 'ばんごう (Bangou)', meaningId: 'Nomor' },
      { word: '一番', reading: 'いちばん (Ichiban)', meaningId: 'Nomor satu / Paling' },
      { word: '番組', reading: 'ばんぐみ (Bangumi)', meaningId: 'Acara TV/Radio' }
    ],
    sentences: [{ japanese: '一番好きな日本料理はラーメンです。', furigana: 'いちばん すき な にほんりょうり は ラーメン です。', romaji: 'Ichiban suki na nihonryouri wa raamen desu.', indonesian: 'Masakan Jepang yang paling saya suka adalah ramen.' }],
    relatedKanji: ['号', '順', '一']
  },
  {
    id: 'k-n4-162', kanji: '号', level: 'N4', meaningId: 'Nomor, Tanda, Edisi',
    onyomi: ['ゴウ'], kunyomi: [], primaryReading: 'ごう',
    cleanOnyomi: 'ゴウ', cleanKunyomi: '',
    strokeCount: 5, radical: '口', radicalName: 'Kuchi (Mulut)',
    strokeOrderGuide: ['1-3. Mulut (口) di atas', '4. Horizontal panjang', '5. Garis siku lengkung berkait bawah'],
    examples: [
      { word: '番号', reading: 'ばんごう (Bangou)', meaningId: 'Nomor (Telepon/urut)' },
      { word: '信号', reading: 'しんごう (Shingou)', meaningId: 'Lampu lalu lintas / Sinyal' },
      { word: '一号室', reading: 'いちごうしつ (Ichigoushitsu)', meaningId: 'Kamar nomor 1' }
    ],
    sentences: [{ japanese: '受付用紙に電話番号を記入してください。', furigana: 'うけつけ ようし に でんわばんごう を きにゅう して ください。', romaji: 'Uketsuke youshi ni denwa bangou o kinyuu shite kudasai.', indonesian: 'Silakan isi nomor telepon pada formulir pendaftaran.' }],
    relatedKanji: ['番', '電', '信']
  },
  {
    id: 'k-n4-163', kanji: '予', level: 'N4', meaningId: 'Sebelumnya, Rencana awal',
    onyomi: ['ヨ'], kunyomi: ['あらかじ・め'], primaryReading: 'よ',
    cleanOnyomi: 'ヨ', cleanKunyomi: 'あらかじめ',
    strokeCount: 4, radical: '亅', radicalName: 'Hanebou (Garis kait)',
    strokeOrderGuide: ['1. Horizontal siku atas', '2. Titik tengah', '3. Horizontal panjang berkait kiri', '4. Vertikal berkait di bawah'],
    examples: [
      { word: '予定', reading: 'よてい (Yotei)', meaningId: 'Rencana / Jadwal' },
      { word: '予約', reading: 'よやく (Yoyaku)', meaningId: 'Reservasi / Pemesanan' },
      { word: '天気予報', reading: 'てんきよほう (Tenki yohou)', meaningId: 'Prakiraan cuaca' }
    ],
    sentences: [{ japanese: '週末にレストランを予約しました。', furigana: 'しゅうまつ に レストラン を よやく しました。', romaji: 'Shuumatsu ni resutoran o yoyaku shimashita.', indonesian: 'Saya sudah memesan meja restoran untuk akhir pekan.' }],
    relatedKanji: ['定', '約', '報']
  },
  {
    id: 'k-n4-164', kanji: '定', level: 'N4', meaningId: 'Menetapkan, Pasti, Stabil',
    onyomi: ['テイ', 'ジョウ'], kunyomi: ['さだ・める', 'さだ・まる'], primaryReading: 'てい',
    cleanOnyomi: 'テイ、ジョウ', cleanKunyomi: 'さだめる、さだまる',
    strokeCount: 8, radical: '宀', radicalName: 'Ukanmuri (Atap)',
    strokeOrderGuide: ['1-3. Atap rumah (宀) di atas', '4-8. Benar/alas kaki (疋) di bawah'],
    examples: [
      { word: '予定', reading: 'よてい (Yotei)', meaningId: 'Jadwal / Rencana' },
      { word: '決定', reading: 'けってい (Kettei)', meaningId: 'Keputusan' },
      { word: '定員', reading: 'ていいん (Teiin)', meaningId: 'Kapasitas maksimal orang' }
    ],
    sentences: [{ japanese: '明日の予定をカレンダーに書きました。', furigana: 'あした の よてい を カレンダー に かきました。', romaji: 'Ashita no yotei o karendaa ni kakimashita.', indonesian: 'Saya menulis jadwal besok di kalender.' }],
    relatedKanji: ['予', '決', '員']
  },
  {
    id: 'k-n4-165', kanji: '約', level: 'N4', meaningId: 'Janji, Sekitar/Kira-kira, Ringkas',
    onyomi: ['ヤク'], kunyomi: [], primaryReading: 'やく',
    cleanOnyomi: 'ヤク', cleanKunyomi: '',
    strokeCount: 9, radical: '糸', radicalName: 'Itohen (Benang)',
    strokeOrderGuide: ['1-6. Benang (糸) di kiri', '7-9. Sendok/centong (勺) di kanan'],
    examples: [
      { word: '約束', reading: 'やくそく (Yakusoku)', meaningId: 'Janji' },
      { word: '予約', reading: 'よやく (Yoyaku)', meaningId: 'Reservasi' },
      { word: '約十分', reading: 'やくじゅっぷん (Yaku juppun)', meaningId: 'Kira-kira sepuluh menit' }
    ],
    sentences: [{ japanese: '友達と土曜日に会う約束をしました。', furigana: 'ともだち と どようび に あう やくそく を しました。', romaji: 'Tomodachi to doyoubi ni au yakusoku o shimashita.', indonesian: 'Saya membuat janji bertemu dengan teman pada hari Sabtu.' }],
    relatedKanji: ['予', '束', '糸']
  },
  {
    id: 'k-n4-166', kanji: '記', level: 'N4', meaningId: 'Mencatat, Catatan, Kisah',
    onyomi: ['キ'], kunyomi: ['しる・す'], primaryReading: 'き',
    cleanOnyomi: 'キ', cleanKunyomi: 'しるす',
    strokeCount: 10, radical: '言', radicalName: 'Gonben (Kata)',
    strokeOrderGuide: ['1-7. Radikal kata (言) di kiri', '8-10. Diri sendiri (己) di kanan'],
    examples: [
      { word: '日記', reading: 'にっき (Nikki)', meaningId: 'Buku harian / Diary' },
      { word: '記入', reading: 'きにゅう (Kinyuu)', meaningId: 'Pengisian formulir' },
      { word: '記録', reading: 'きろく (Kiroku)', meaningId: 'Rekaman / Catatan log (Kaigo)' }
    ],
    sentences: [{ japanese: '毎日日本語で短い日記を書いています。', furigana: 'まいにち にほんご で みじかい にっき を かいて います。', romaji: 'Mainichi nihongo de mijikai nikki o kaite imasu.', indonesian: 'Setiap hari saya menulis buku harian singkat dalam bahasa Jepang.' }],
    relatedKanji: ['書', '言', '録']
  },
  {
    id: 'k-n4-167', kanji: '伝', level: 'N4', meaningId: 'Menyampaikan, Meneruskan',
    onyomi: ['デン'], kunyomi: ['つた・える', 'つた・わる'], primaryReading: 'つたえる',
    cleanOnyomi: 'デン', cleanKunyomi: 'つたえる、つたわる',
    strokeCount: 6, radical: '人', radicalName: 'Ninben (Orang)',
    strokeOrderGuide: ['1-2. Radikal orang (亻) di kiri', '3-6. Awan/mengalir (云) di kanan'],
    examples: [
      { word: '伝える', reading: 'つたえる (Tsutaeru)', meaningId: 'Menyampaikan (Pesan)' },
      { word: '手伝う', reading: 'てつだう (Tetsudau)', meaningId: 'Membantu' },
      { word: '伝統', reading: 'でんとう (Dentou)', meaningId: 'Tradisi' }
    ],
    sentences: [{ japanese: '忙しい時は同僚の仕事を手伝います。', furigana: 'いそがしい とき は どうりょう の しごと を てつだいます。', romaji: 'Isogashii toki wa douryou no shigoto o tetsudaimasu.', indonesian: 'Saat sibuk saya membantu pekerjaan rekan kerja.' }],
    relatedKanji: ['言', '手', '報']
  },
  {
    id: 'k-n4-168', kanji: '表', level: 'N4', meaningId: 'Permukaan, Tabel, Mengungkapkan',
    onyomi: ['ヒョウ'], kunyomi: ['おもて', 'あらわ・す'], primaryReading: 'ひょう',
    cleanOnyomi: 'ヒョウ', cleanKunyomi: 'おもて、あらわす',
    strokeCount: 8, radical: '衣', radicalName: 'Koromo (Pakaian)',
    strokeOrderGuide: ['1-4. Tiga horizontal dan vertikal tengah', '5-8. Kaki bawah komponen pakaian (衣)'],
    examples: [
      { word: '表', reading: 'おもて (Omote)', meaningId: 'Bagian depan / Permukaan' },
      { word: '発表', reading: 'はっぴょう (Happyou)', meaningId: 'Presentasi / Pengumuman' },
      { word: '時刻表', reading: 'じこくひょう (Jikokuhyou)', meaningId: 'Jadwal keberangkatan kereta' }
    ],
    sentences: [{ japanese: '来週の授業で日本の文化について発表します。', furigana: 'らいしゅう の じゅぎょう で にほん の ぶんか に ついて はっぴょう します。', romaji: 'Raishuu no jugyou de Nihon no bunka ni tsuite happyou shimasu.', indonesian: 'Minggu depan di kelas saya akan mempresentasikan budaya Jepang.' }],
    relatedKanji: ['現', '発', '裏']
  },
  {
    id: 'k-n4-169', kanji: '現', level: 'N4', meaningId: 'Sekarang, Nyata, Muncul',
    onyomi: ['ゲン'], kunyomi: ['あらわ・れる', 'あらわ・す'], primaryReading: 'げん',
    cleanOnyomi: 'ゲン', cleanKunyomi: 'あらわれる、あらわす',
    strokeCount: 11, radical: '玉', radicalName: 'Ouhan (Permata)',
    strokeOrderGuide: ['1-4. Raja/permata (王) di kiri', '5-11. Melihat (見) di kanan'],
    examples: [
      { word: '現在', reading: 'げんざい (Genzai)', meaningId: 'Saat ini / Sekarang' },
      { word: '現金', reading: 'げんきん (Genkin)', meaningId: 'Uang tunai (Cash)' },
      { word: '現場', reading: 'げんば (Genba)', meaningId: 'Lokasi kerja / Lapangan' }
    ],
    sentences: [{ japanese: 'このお店は現金だけでなくカードも使えます。', furigana: 'この おみせ は げんきん だけ で なく カード も つかえます。', romaji: 'Kono omise wa genkin dake de naku kaado mo tsukaemasu.', indonesian: 'Toko ini tidak hanya menerima tunai tetapi juga kartu.' }],
    relatedKanji: ['今', '場', '見']
  },
  {
    id: 'k-n4-170', kanji: '示', level: 'N4', meaningId: 'Menunjukkan, Mengisyaratkan',
    onyomi: ['ジ', 'シ'], kunyomi: ['しめ・す'], primaryReading: 'しめす',
    cleanOnyomi: 'ジ、シ', cleanKunyomi: 'しめす',
    strokeCount: 5, radical: '示', radicalName: 'Shimesu (Menunjukkan)',
    strokeOrderGuide: ['1. Horizontal pendek atas', '2. Horizontal panjang', '3. Vertikal berkait tengah', '4. Titik kiri', '5. Titik kanan'],
    examples: [
      { word: '指示', reading: 'しじ (Shiji)', meaningId: 'Instruksi / Arahan' },
      { word: '示す', reading: 'しめす (Shimesu)', meaningId: 'Menunjukkan' },
      { word: '表示', reading: 'ひょうじ (Hyouji)', meaningId: 'Tampilan / Rambu petunjuk' }
    ],
    sentences: [{ japanese: '先輩の指示をよく聞いてから作業を始めます。', furigana: 'せんぱい の しじ を よく きいて から さぎょう を はじめます。', romaji: 'Senpai no shiji o yoku kiite kara sagyou o hajimemasu.', indonesian: 'Saya memulai pekerjaan setelah mendengarkan instruksi senior dengan baik.' }],
    relatedKanji: ['指', '表', '神']
  },
  {
    id: 'k-n4-171', kanji: '以', level: 'N4', meaningId: 'Mulai dari, Dengan, Dibandingkan',
    onyomi: ['イ'], kunyomi: [], primaryReading: 'い',
    cleanOnyomi: 'イ', cleanKunyomi: '',
    strokeCount: 5, radical: '人', radicalName: 'Hito (Orang)',
    strokeOrderGuide: ['1. Vertikal kiri lalu naik', '2. Titik tengah', '3. Sapuan miring panjang', '4-5. Titik kanan bawah (人)'],
    examples: [
      { word: '以上', reading: 'いじょう (Ijou)', meaningId: 'Lebih dari / Sekian (Penutup)' },
      { word: '以下', reading: 'いか (Ika)', meaningId: 'Kurang dari / Di bawah' },
      { word: '以外', reading: 'いがい (Igai)', meaningId: 'Selain' }
    ],
    sentences: [{ japanese: '試験の時間は六十分以上かかります。', furigana: 'しけん の じかん は ろくじゅっぷん いじょう かかります。', romaji: 'Shiken no jikan wa rokujuppun ijou kakarimasu.', indonesian: 'Waktu ujian memakan waktu lebih dari enam puluh menit.' }],
    relatedKanji: ['上', '下', '外']
  },
  {
    id: 'k-n4-172', kanji: '代', level: 'N4', meaningId: 'Mengganti, Biaya/Ongkos, Generasi',
    onyomi: ['ダイ', 'タイ'], kunyomi: ['か・わる', 'よ', 'しろ'], primaryReading: 'だい',
    cleanOnyomi: 'ダイ、タイ', cleanKunyomi: 'かわる、よ、しろ',
    strokeCount: 5, radical: '人', radicalName: 'Ninben (Orang)',
    strokeOrderGuide: ['1-2. Radikal orang (亻) di kiri', '3-5. Tombak pendek (弋) di kanan'],
    examples: [
      { word: '時代', reading: 'じだい (Jidai)', meaningId: 'Zaman / Era' },
      { word: '電気代', reading: 'でんきだい (Denkidai)', meaningId: 'Tagihan biaya listrik' },
      { word: '代わり', reading: 'かわり (Kawari)', meaningId: 'Pengganti' }
    ],
    sentences: [{ japanese: '今月の電気代と水道代をコンビニで払いました。', furigana: 'こんげつ の でんきだい と すいどうだい を コンビニ で はらいました。', romaji: 'Kongetsu no denkidai to suidoudai o konbini de haraimashita.', indonesian: 'Saya membayar tagihan listrik dan air bulan ini di minimarket.' }],
    relatedKanji: ['貸', '電', '世']
  },
  {
    id: 'k-n4-173', kanji: '用', level: 'N4', meaningId: 'Menggunakan, Urusan, Keperluan',
    onyomi: ['ヨウ'], kunyomi: ['もち・いる'], primaryReading: 'よう',
    cleanOnyomi: 'ヨウ', cleanKunyomi: 'もちいる',
    strokeCount: 5, radical: '用', radicalName: 'Mochiiru (Menggunakan)',
    strokeOrderGuide: ['1-2. Bingkai luar kiri dan kanan berkait', '3-4. Dua garis horizontal', '5. Vertikal tengah'],
    examples: [
      { word: '用事', reading: 'ようじ (Youji)', meaningId: 'Urusan / Keperluan' },
      { word: '用意', reading: 'ようい (Youi)', meaningId: 'Persiapan' },
      { word: '使用', reading: 'しよう (Shiyou)', meaningId: 'Penggunaan / Pemakaian' }
    ],
    sentences: [{ japanese: '今日は大事な用事があるので早く帰ります。', furigana: 'きょう は だいじ な ようじ が ある ので はやく かえります。', romaji: 'Kyou wa daiji na youji ga aru node hayaku kaerimasu.', indonesian: 'Hari ini ada urusan penting jadi saya pulang lebih awal.' }],
    relatedKanji: ['使', '利', '事']
  },
  {
    id: 'k-n4-174', kanji: '員', level: 'N4', meaningId: 'Anggota, Staf, Pegawai',
    onyomi: ['イン'], kunyomi: [], primaryReading: 'いん',
    cleanOnyomi: 'イン', cleanKunyomi: '',
    strokeCount: 10, radical: '口', radicalName: 'Kuchi (Mulut)',
    strokeOrderGuide: ['1-3. Mulut (口) di atas', '4-10. Kerang (貝) di bawah'],
    examples: [
      { word: '会社員', reading: 'かいしゃいん (Kaishain)', meaningId: 'Karyawan perusahaan' },
      { word: '店員', reading: 'てんいん (Ten-in)', meaningId: 'Pelayan toko' },
      { word: '駅員', reading: 'えきいん (Ekiin)', meaningId: 'Petugas stasiun' }
    ],
    sentences: [{ japanese: '日本の駅員さんはとても親切に案内してくれます。', furigana: 'にほん の えきいんさん は とても しんせつ に あんない して くれます。', romaji: 'Nihon no ekiinsan wa totemo shinsetsu ni annai shite kuremasu.', indonesian: 'Petugas stasiun di Jepang memandu dengan sangat ramah.' }],
    relatedKanji: ['社', '店', '全']
  },
  {
    id: 'k-n4-175', kanji: '業', level: 'N4', meaningId: 'Pekerjaan, Bisnis, Industri, Pelajaran',
    onyomi: ['ギョウ', 'ゴウ'], kunyomi: ['わざ'], primaryReading: 'ぎょう',
    cleanOnyomi: 'ギョウ、ゴウ', cleanKunyomi: 'わざ',
    strokeCount: 13, radical: '木', radicalName: 'Ki (Pohon)',
    strokeOrderGuide: ['1-4. Puncak berdiri', '5-9. Tiga horizontal bertumpuk (羊)', '10-13. Pohon/alas (木) di bawah'],
    examples: [
      { word: '授業', reading: 'じゅぎょう (Jugyou)', meaningId: 'Pelajaran di kelas' },
      { word: '残業', reading: 'ざんぎょう (Zangyou)', meaningId: 'Kerja lembur' },
      { word: '卒業', reading: 'そつぎょう (Sotsugyou)', meaningId: 'Lulus sekolah/kuliah' }
    ],
    sentences: [{ japanese: '大学を卒業してから日本の会社に入りました。', furigana: 'だいがく を そつぎょう して から にほん の かいしゃ に はいりました。', romaji: 'Daigaku o sotsugyou shite kara Nihon no kaisha ni hairimashita.', indonesian: 'Setelah lulus universitas saya masuk ke perusahaan Jepang.' }],
    relatedKanji: ['残', '作', '職']
  },
  {
    id: 'k-n4-176', kanji: '感', level: 'N4', meaningId: 'Perasaan, Merasakan, Terharu',
    onyomi: ['カン'], kunyomi: [], primaryReading: 'かん',
    cleanOnyomi: 'カン', cleanKunyomi: '',
    strokeCount: 13, radical: '心', radicalName: 'Kokoro (Hati)',
    strokeOrderGuide: ['1-9. Semua/tombak (咸) di atas', '10-13. Hati (心) di bawah'],
    examples: [
      { word: '感謝', reading: 'かんしゃ (Kansha)', meaningId: 'Rasa terima kasih' },
      { word: '感じる', reading: 'かんじる (Kanjiru)', meaningId: 'Merasakan' },
      { word: '感想', reading: 'かんそう (Kansou)', meaningId: 'Kesan dan pendapat' }
    ],
    sentences: [{ japanese: '日本の方々の優しさに感謝しています。', furigana: 'にほん の かたがた の やさしさ に かんしゃ して います。', romaji: 'Nihon no katagata no yasashisa ni kansha shite imasu.', indonesian: 'Saya berterima kasih atas kebaikan hati orang-orang Jepang.' }],
    relatedKanji: ['心', '想', '謝']
  },
  {
    id: 'k-n4-177', kanji: '官', level: 'N4', meaningId: 'Pejabat pemerintah, Organ',
    onyomi: ['カン'], kunyomi: [], primaryReading: 'かん',
    cleanOnyomi: 'カン', cleanKunyomi: '',
    strokeCount: 8, radical: '宀', radicalName: 'Ukanmuri (Atap)',
    strokeOrderGuide: ['1-3. Atap (宀) di atas', '4-8. Dua kotak bersusun di bawah'],
    examples: [
      { word: '警察官', reading: 'けいさつかん (Keisatsukan)', meaningId: 'Petugas polisi' },
      { word: '入国管理局', reading: 'にゅうこくかんりきょく (Nyuukoku kanrikyoku)', meaningId: 'Kantor Imigrasi' },
      { word: '官庁', reading: 'かんちょう (Kanchou)', meaningId: 'Kantor pemerintahan' }
    ],
    sentences: [{ japanese: '道に迷った時は交番の警察官に聞きます。', furigana: 'みち に まよった とき は こうばん の けいさつかん に ききます。', romaji: 'Michi ni mayotta toki wa kouban no keisatsukan ni kikimasu.', indonesian: 'Saat tersesat di jalan, kita bertanya kepada petugas polisi di pos polisi.' }],
    relatedKanji: ['庁', '局', '館']
  },
  {
    id: 'k-n4-178', kanji: '漢', level: 'N4', meaningId: 'Tiongkok kuno (Dinasti Han), Aksara Kanji',
    onyomi: ['カン'], kunyomi: [], primaryReading: 'かん',
    cleanOnyomi: 'カン', cleanKunyomi: '',
    strokeCount: 13, radical: '水', radicalName: 'Sanzui (Air)',
    strokeOrderGuide: ['1-3. Tiga titik air (氵) di kiri', '4-13. Rumput, mulut, dan besar di kanan'],
    examples: [
      { word: '漢字', reading: 'かんじ (Kanji)', meaningId: 'Huruf Kanji' },
      { word: '漢方薬', reading: 'かんぽうやく (Kanpouyaku)', meaningId: 'Obat herbal tradisional Jepang-Tiongkok' }
    ],
    sentences: [{ japanese: '毎日十個ずつ新しい漢字を勉強しています。', furigana: 'まいにち じゅっこ ずつ あたらしい かんじ を べんきょう して います。', romaji: 'Mainichi jukko zutsu atarashii kanji o benkyou shite imasu.', indonesian: 'Setiap hari saya mempelajari sepuluh huruf kanji baru.' }],
    relatedKanji: ['語', '文', '薬']
  },
  {
    id: 'k-n4-179', kanji: '級', level: 'N4', meaningId: 'Tingkat, Kelas, Level ujian',
    onyomi: ['キュウ'], kunyomi: [], primaryReading: 'きゅう',
    cleanOnyomi: 'キュウ', cleanKunyomi: '',
    strokeCount: 9, radical: '糸', radicalName: 'Itohen (Benang)',
    strokeOrderGuide: ['1-6. Radikal benang (糸) di kiri', '7-9. Mencapai (及) di kanan'],
    examples: [
      { word: '初級', reading: 'しょきゅう (Shokyuu)', meaningId: 'Tingkat pemula / Dasar' },
      { word: '中級', reading: 'ちゅうきゅう (Chuukyuu)', meaningId: 'Tingkat menengah' },
      { word: '高級', reading: 'こうきゅう (Koukyuu)', meaningId: 'Mewah / Kelas atas' }
    ],
    sentences: [{ japanese: '今は日本語の中級クラスで勉強しています。', furigana: 'いま は にほんご の ちゅうきゅう クラス で べんきょう して います。', romaji: 'Ima wa nihongo no chuukyuu kurasu de benkyou shite imasu.', indonesian: 'Sekarang saya sedang belajar di kelas bahasa Jepang tingkat menengah.' }],
    relatedKanji: ['初', '中', '高']
  },
  {
    id: 'k-n4-180', kanji: '去', level: 'N4', meaningId: 'Lalu, Pergi, Meninggalkan',
    onyomi: ['キョ', 'コ'], kunyomi: ['さ・る'], primaryReading: 'きょ',
    cleanOnyomi: 'キョ、コ', cleanKunyomi: 'さる',
    strokeCount: 5, radical: '厶', radicalName: 'Mu (Pribadi)',
    strokeOrderGuide: ['1-3. Tanah (土) di atas', '4-5. Segitiga siku (ム) di bawah'],
    examples: [
      { word: '去年', reading: 'きょねん (Kyonen)', meaningId: 'Tahun lalu' },
      { word: '過去', reading: 'かこ (Kako)', meaningId: 'Masa lalu' },
      { word: '消去', reading: 'しょうきょ (Shoukyo)', meaningId: 'Penghapusan data' }
    ],
    sentences: [{ japanese: '去年の十月に初めて日本へ来ました。', furigana: 'きょねん の じゅうがつ に はじめて にほん へ きました。', romaji: 'Kyonen no juugatsu ni hajimete Nihon e kimashita.', indonesian: 'Bulan Oktober tahun lalu saya pertama kali datang ke Jepang.' }],
    relatedKanji: ['年', '来', '過']
  },
  {
    id: 'k-n4-181', kanji: '形', level: 'N4', meaningId: 'Bentuk, Wujud, Form',
    onyomi: ['ケイ', 'ギョウ'], kunyomi: ['かた', 'かたち'], primaryReading: 'かたち',
    cleanOnyomi: 'ケイ、ギョウ', cleanKunyomi: 'かた、かたち',
    strokeCount: 7, radical: '彡', radicalName: 'Sanzukuri (Tiga sapuan)',
    strokeOrderGuide: ['1-4. Rak dua garis kiri (开)', '5-7. Tiga sapuan miring (彡) di kanan'],
    examples: [
      { word: '形', reading: 'かたち (Katachi)', meaningId: 'Bentuk / Wujud' },
      { word: '人形', reading: 'にんぎょう (Ningyou)', meaningId: 'Boneka' },
      { word: 'て形', reading: 'てけい (Tekei)', meaningId: 'Bentuk kata kerja -Te' }
    ],
    sentences: [{ japanese: 'このお皿は丸い形をしていて可愛いですね。', furigana: 'この おさら は まるい かたち を して いて かわいい です ね。', romaji: 'Kono osara wa marui katachi o shite ite kawaii desu ne.', indonesian: 'Piring ini berbentuk bulat dan manis sekali ya.' }],
    relatedKanji: ['人', '丸', '図']
  },
  {
    id: 'k-n4-182', kanji: '合', level: 'N4', meaningId: 'Cocok, Bergabung, Bertemu, Tepat',
    onyomi: ['ゴウ', 'ガッ'], kunyomi: ['あ・う', 'あ・わせる'], primaryReading: 'あう',
    cleanOnyomi: 'ゴウ、ガッ', cleanKunyomi: 'あう、あわせる',
    strokeCount: 6, radical: '口', radicalName: 'Kuchi (Mulut)',
    strokeOrderGuide: ['1-2. Atap manusia (人)', '3. Garis horizontal pendek', '4-6. Kotak mulut (口) di bawah'],
    examples: [
      { word: '合格', reading: 'ごうかく (Goukaku)', meaningId: 'Lulus ujian' },
      { word: '待ち合わせ', reading: 'まちあわせ (Machiawase)', meaningId: 'Janjian bertemu di suatu tempat' },
      { word: '間に合う', reading: 'まにあう (Maniau)', meaningId: 'Tepat waktu / Sempat' }
    ],
    sentences: [{ japanese: 'JLPT N4に合格するために毎日復習しています。', furigana: 'JLPT N4 に ごうかく する ため に まいにち ふくしゅう して います。', romaji: 'JLPT N4 ni goukaku suru tame ni mainichi fukushuu shite imasu.', indonesian: 'Untuk lulus JLPT N4 saya mengulang pelajaran setiap hari.' }],
    relatedKanji: ['計', '集', '都']
  },
  {
    id: 'k-n4-183', kanji: '才', level: 'N4', meaningId: 'Bakat, Kemampuan, Umur (Singkatan 歳)',
    onyomi: ['サイ'], kunyomi: [], primaryReading: 'さい',
    cleanOnyomi: 'サイ', cleanKunyomi: '',
    strokeCount: 3, radical: '手', radicalName: 'Te (Tangan)',
    strokeOrderGuide: ['1. Horizontal tengah', '2. Vertikal berkait ke kiri', '3. Sapuan miring panjang ke kiri bawah'],
    examples: [
      { word: '二十才', reading: 'はたち (Hatachi)', meaningId: 'Usia 20 tahun (Dewasa di Jepang)' },
      { word: '天才', reading: 'てんさい (Tensai)', meaningId: 'Jenius / Berbakat' },
      { word: '才能', reading: 'さいのう (Sainou)', meaningId: 'Bakat / Talenta' }
    ],
    sentences: [{ japanese: '私の弟は今年十八才になりました。', furigana: 'わたし の おとうと は ことし じゅうはっさい に なりました。', romaji: 'Watashi no otouto wa kotoshi juuhassai ni narimashita.', indonesian: 'Adik laki-laki saya tahun ini berusia delapan belas tahun.' }],
    relatedKanji: ['能', '天', '年']
  },
  {
    id: 'k-n4-184', kanji: '細', level: 'N4', meaningId: 'Halus, Tipis, Rinci, Sempit',
    onyomi: ['サイ'], kunyomi: ['ほそ・い', 'こま・かい'], primaryReading: 'ほそい',
    cleanOnyomi: 'サイ', cleanKunyomi: 'ほそい、こまかい',
    strokeCount: 11, radical: '糸', radicalName: 'Itohen (Benang)',
    strokeOrderGuide: ['1-6. Radikal benang (糸) di kiri', '7-11. Sawah (田) di kanan'],
    examples: [
      { word: '細かい', reading: 'こまかい (Komakai)', meaningId: 'Rinci / Uang receh / Halus' },
      { word: '細い', reading: 'ほそい (Hosoi)', meaningId: 'Tipis / Kurus / Sempit' },
      { word: '詳細', reading: 'しょうさい (Shousai)', meaningId: 'Detail / Rincian' }
    ],
    sentences: [{ japanese: '細かいお金がないので千円札で払います。', furigana: 'こまかい おかね が ない ので せんえんさつ で はらいます。', romaji: 'Komakai okane ga nai node sen-ensatsu de haraimasu.', indonesian: 'Karena tidak punya uang receh, saya membayar dengan uang kertas seribu yen.' }],
    relatedKanji: ['太', '糸', '田']
  },
  {
    id: 'k-n4-185', kanji: '算', level: 'N4', meaningId: 'Menghitung, Anggaran, Kalkulasi',
    onyomi: ['サン'], kunyomi: [], primaryReading: 'さん',
    cleanOnyomi: 'サン', cleanKunyomi: '',
    strokeCount: 14, radical: '竹', radicalName: 'Take-kanmuri (Bambu)',
    strokeOrderGuide: ['1-6. Bambu (𥫗) di atas', '7-11. Mata (目) di tengah', '12-14. Dua tangan memegang (廾) di bawah'],
    examples: [
      { word: '計算', reading: 'けいさん (Keisan)', meaningId: 'Perhitungan / Kalkulasi' },
      { word: '予算', reading: 'よさん (Yosan)', meaningId: 'Anggaran dana / Budget' },
      { word: '算数', reading: 'さんすう (Sansuu)', meaningId: 'Aritmatika / Berhitung' }
    ],
    sentences: [{ japanese: '電卓を使って今月の経費を計算します。', furigana: 'でんたく を つかって こんげつ の けいひ を けいさん します。', romaji: 'Dentaku o tsukatte kongetsu no keihi o keisan shimasu.', indonesian: 'Saya menghitung pengeluaran bulan ini menggunakan kalkulator.' }],
    relatedKanji: ['計', '数', '予']
  },
  {
    id: 'k-n4-186', kanji: '矢', level: 'N4', meaningId: 'Anak panah',
    onyomi: ['シ'], kunyomi: ['や'], primaryReading: 'や',
    cleanOnyomi: 'シ', cleanKunyomi: 'や',
    strokeCount: 5, radical: '矢', radicalName: 'Ya (Panah)',
    strokeOrderGuide: ['1. Sapuan kiri atas', '2. Horizontal atas', '3. Horizontal tengah', '4. Sapuan kiri bawah', '5. Sapuan kanan bawah'],
    examples: [
      { word: '矢印', reading: 'やじるし (Yajirushi)', meaningId: 'Tanda panah petunjuk' },
      { word: '矢', reading: 'や (Ya)', meaningId: 'Anak panah' }
    ],
    sentences: [{ japanese: '出口へ行く時は緑の矢印を見てください。', furigana: 'でぐち へ いく とき は みどり の やじるし を みて ください。', romaji: 'Deguchi e iku toki wa midori no yajirushi o mite kudasai.', indonesian: 'Saat menuju pintu keluar silakan lihat tanda panah hijau.' }],
    relatedKanji: ['知', '短', '出']
  },
  {
    id: 'k-n4-187', kanji: '紙', level: 'N4', meaningId: 'Kertas',
    onyomi: ['シ'], kunyomi: ['かみ'], primaryReading: 'かみ',
    cleanOnyomi: 'シ', cleanKunyomi: 'かみ',
    strokeCount: 10, radical: '糸', radicalName: 'Itohen (Benang)',
    strokeOrderGuide: ['1-6. Radikal benang (糸) di kiri', '7-10. Marga/kertas (氏) di kanan'],
    examples: [
      { word: '紙', reading: 'かみ (Kami)', meaningId: 'Kertas' },
      { word: '手紙', reading: 'てがみ (Tegami)', meaningId: 'Surat' },
      { word: '折り紙', reading: 'おりがみ (Origami)', meaningId: 'Seni melipat kertas Origami' }
    ],
    sentences: [{ japanese: 'メモ用紙に大事な連絡先を書いておきます。', furigana: 'メモ ようし に だいじ な れんらくさき を かいて おきます。', romaji: 'Memo youshi ni daiji na renrakusaki o kaite okimasu.', indonesian: 'Saya menulis informasi kontak penting di kertas catatan.' }],
    relatedKanji: ['手', '書', '糸']
  },
  {
    id: 'k-n4-188', kanji: '組', level: 'N4', meaningId: 'Kelompok, Tim, Merakit',
    onyomi: ['ソ'], kunyomi: ['く・む', 'くみ'], primaryReading: 'くむ',
    cleanOnyomi: 'ソ', cleanKunyomi: 'くむ、くみ',
    strokeCount: 11, radical: '糸', radicalName: 'Itohen (Benang)',
    strokeOrderGuide: ['1-6. Benang (糸) di kiri', '7-11. Rak bersusun (且) di kanan'],
    examples: [
      { word: '組み立てる', reading: 'くみたてる (Kumitateru)', meaningId: 'Merakit / Menyusun' },
      { word: '番組', reading: 'ばんぐみ (Bangumi)', meaningId: 'Acara televisi' },
      { word: '一組', reading: 'ひとくみ (Hitokumi)', meaningId: 'Satu pasang / Kelas 1' }
    ],
    sentences: [{ japanese: 'ライン作業で小さな部品を正確に組み立てます。', furigana: 'ライン さぎょう で ちいさな ぶひん を せいかく に くみたてます。', romaji: 'Rain sagyou de chiisana buhin o seikaku ni kumitatemasu.', indonesian: 'Saya merakit suku cadang kecil secara akurat di lini produksi.' }],
    relatedKanji: ['番', '品', '糸']
  },
  {
    id: 'k-n4-189', kanji: '太', level: 'N4', meaningId: 'Gemuk, Tebal, Matahari',
    onyomi: ['タイ', 'タ'], kunyomi: ['ふと・い', 'ふと・る'], primaryReading: 'ふとい',
    cleanOnyomi: 'タイ、タ', cleanKunyomi: 'ふとい、ふとる',
    strokeCount: 4, radical: '大', radicalName: 'Dai (Besar)',
    strokeOrderGuide: ['1-3. Besar (大)', '4. Titik di bawah persimpangan'],
    examples: [
      { word: '太い', reading: 'ふとい (Futoi)', meaningId: 'Tebal / Gemuk (Benda)' },
      { word: '太る', reading: 'ふとる (Futoru)', meaningId: 'Menjadi gemuk' },
      { word: '太陽', reading: 'たいよう (Taiyou)', meaningId: 'Matahari' }
    ],
    sentences: [{ japanese: '太いペンで大きく名前を書いてください。', furigana: 'ふとい ペン で おおきく なまえ を かいて ください。', romaji: 'Futoi pen de ookiku namae o kaite kudasai.', indonesian: 'Silakan tulis nama dengan ukuran besar memakai spidol tebal.' }],
    relatedKanji: ['細', '大', '洋']
  },
  {
    id: 'k-n4-190', kanji: '地', level: 'N4', meaningId: 'Tanah, Bumi, Wilayah',
    onyomi: ['チ', 'ジ'], kunyomi: [], primaryReading: 'ち',
    cleanOnyomi: 'チ、ジ', cleanKunyomi: '',
    strokeCount: 6, radical: '土', radicalName: 'Tsuchihen (Tanah)',
    strokeOrderGuide: ['1-3. Tanah (土) di kiri', '4-6. Juga (也) di kanan'],
    examples: [
      { word: '地下鉄', reading: 'ちかてつ (Chikatetsu)', meaningId: 'Kereta bawah tanah (Subway)' },
      { word: '地図', reading: 'ちず (Chizu)', meaningId: 'Peta' },
      { word: '地震', reading: 'じしん (Jishin)', meaningId: 'Gempa bumi' }
    ],
    sentences: [{ japanese: '日本は地震が多い国なので準備が大切です。', furigana: 'にほん は じしん が おおい くに なので じゅんび が たいせつ です。', romaji: 'Nihon wa jishin ga ooi kuni nanode junbi ga taisetsu desu.', indonesian: 'Jepang negara yang sering mengalami gempa bumi, jadi persiapan sangat penting.' }],
    relatedKanji: ['図', '土', '下']
  },
  {
    id: 'k-n4-191', kanji: '線', level: 'N4', meaningId: 'Garis, Jalur kereta, Kabel',
    onyomi: ['セン'], kunyomi: [], primaryReading: 'せん',
    cleanOnyomi: 'セン', cleanKunyomi: '',
    strokeCount: 15, radical: '糸', radicalName: 'Itohen (Benang)',
    strokeOrderGuide: ['1-6. Benang (糸) di kiri', '7-15. Mata air (泉) di kanan'],
    examples: [
      { word: '新幹線', reading: 'しんかんせん (Shinkansen)', meaningId: 'Kereta cepat Shinkansen' },
      { word: '一番線', reading: 'いちばんせん (Ichibansen)', meaningId: 'Peron jalur nomor 1' },
      { word: '線', reading: 'せん (Sen)', meaningId: 'Garis' }
    ],
    sentences: [{ japanese: '大事な所に赤いペンで線を引きました。', furigana: 'だいじ な ところ に あかい ペン で せん を ひきました。', romaji: 'Daiji na tokoro ni akai pen de sen o hikimashita.', indonesian: 'Saya menggarisbawahi bagian yang penting dengan pena merah.' }],
    relatedKanji: ['駅', '電', '糸']
  },
  {
    id: 'k-n4-192', kanji: '船', level: 'N4', meaningId: 'Kapal laut, Perahu',
    onyomi: ['セン'], kunyomi: ['ふね', 'ふな'], primaryReading: 'ふね',
    cleanOnyomi: 'セン', cleanKunyomi: 'ふね、ふな',
    strokeCount: 11, radical: '舟', radicalName: 'Funehen (Perahu)',
    strokeOrderGuide: ['1-6. Perahu (舟) di kiri', '7-8. Delapan (ハ) kanan atas', '9-11. Mulut (口) kanan bawah'],
    examples: [
      { word: '船', reading: 'ふね (Fune)', meaningId: 'Kapal laut / Perahu' },
      { word: '船便', reading: 'ふなびん (Funabin)', meaningId: 'Pos jalur laut' },
      { word: '風船', reading: 'ふうせん (Fuusen)', meaningId: 'Balon' }
    ],
    sentences: [{ japanese: '港から大きな船に乗って島へ行きました。', furigana: 'みなと から おおきな ふね に のって しま へ いきました。', romaji: 'Minato kara ookina fune ni notte shima e ikimashita.', indonesian: 'Dari pelabuhan saya naik kapal besar pergi ke pulau.' }],
    relatedKanji: ['港', '海', '島']
  },
  {
    id: 'k-n4-193', kanji: '晴', level: 'N4', meaningId: 'Cerah (Cuaca)',
    onyomi: ['セイ'], kunyomi: ['は・れる', 'は・らす'], primaryReading: 'はれる',
    cleanOnyomi: 'セイ', cleanKunyomi: 'はれる、はらす',
    strokeCount: 12, radical: '日', radicalName: 'Hihen (Matahari)',
    strokeOrderGuide: ['1-4. Matahari (日) di kiri', '5-12. Biru (青) di kanan'],
    examples: [
      { word: '晴れ', reading: 'はれ (Hare)', meaningId: 'Cerah' },
      { word: '晴れる', reading: 'はれる (Hareru)', meaningId: 'Menjadi cerah' },
      { word: '素晴らしい', reading: 'すばらしい (Subarashii)', meaningId: 'Luar biasa / Menakjubkan' }
    ],
    sentences: [{ japanese: '明日は一日中よく晴れるでしょう。', furigana: 'あした は いちにちじゅう よく はれる でしょう。', romaji: 'Ashita wa ichinichijuu yoku hareru deshou.', indonesian: 'Besok kemungkinan akan cerah sepanjang hari.' }],
    relatedKanji: ['雨', '曇', '青']
  },
  {
    id: 'k-n4-194', kanji: '通', level: 'N4', meaningId: 'Melewati, Pulang-pergi rutin, Menghubungkan',
    onyomi: ['ツウ', 'ツ'], kunyomi: ['とお・る', 'かよ・う'], primaryReading: 'とおる',
    cleanOnyomi: 'ツウ、ツ', cleanKunyomi: 'とおる、かよう',
    strokeCount: 10, radical: '⻌', radicalName: 'Shinnyou (Jalan)',
    strokeOrderGuide: ['1-7. Komponen jalan tembus (甬) di kanan atas', '8-10. Radikal jalan (⻌) di kiri bawah'],
    examples: [
      { word: '通う', reading: 'かよう (Kayou)', meaningId: 'Pulang-pergi rutin (Ke sekolah/kantor)' },
      { word: '通る', reading: 'とおる (Tooru)', meaningId: 'Melewati / Melintas' },
      { word: '交通', reading: 'こうつう (Koutsuu)', meaningId: 'Lalu lintas / Transportasi' }
    ],
    sentences: [{ japanese: '毎朝電車で会社に通っています。', furigana: 'まいあさ でんしゃ で かいしゃ に かよって います。', romaji: 'Maiasa densha de kaisha ni kayotte imasu.', indonesian: 'Setiap pagi saya berangkat pulang-pergi ke kantor dengan kereta.' }],
    relatedKanji: ['道', '普', '行']
  },
  {
    id: 'k-n4-195', kanji: '点', level: 'N4', meaningId: 'Titik, Nilai/Poin, Menyalakan',
    onyomi: ['テン'], kunyomi: ['つ・ける'], primaryReading: 'てん',
    cleanOnyomi: 'テン', cleanKunyomi: 'つける',
    strokeCount: 9, radical: '火', radicalName: 'Rekka (Api)',
    strokeOrderGuide: ['1-5. Ramalan (占) di atas', '6-9. Empat titik api (灬) di bawah'],
    examples: [
      { word: '点数', reading: 'てんすう (Tensuu)', meaningId: 'Skor / Nilai ujian' },
      { word: '点検', reading: 'てんけん (Tenken)', meaningId: 'Pengecekan / Inspeksi mesin' },
      { word: '交差点', reading: 'こうさてん (Kousaten)', meaningId: 'Perempatan jalan' }
    ],
    sentences: [{ japanese: '作業を始める前に機械の点検を行います。', furigana: 'さぎょう を はじめる まえ に きかい の てんけん を おこないます。', romaji: 'Sagyou o hajimeru mae ni kikai no tenken o okonaimasu.', indonesian: 'Sebelum memulai pekerjaan, lakukan inspeksi pengecekan mesin.' }],
    relatedKanji: ['検', '数', '交']
  },
  {
    id: 'k-n4-196', kanji: '刀', level: 'N4', meaningId: 'Pedang, Pisau',
    onyomi: ['トウ'], kunyomi: ['かたな'], primaryReading: 'かたな',
    cleanOnyomi: 'トウ', cleanKunyomi: 'かたな',
    strokeCount: 2, radical: '刀', radicalName: 'Katana (Pedang)',
    strokeOrderGuide: ['1. Horizontal lalu lengkung turun berkait ke kiri', '2. Sapuan miring melengkung ke kiri bawah'],
    examples: [
      { word: '刀', reading: 'かたな (Katana)', meaningId: 'Pedang Jepang (Katana)' },
      { word: '日本刀', reading: 'にほんとう (Nihontou)', meaningId: 'Pedang tradisional Jepang' }
    ],
    sentences: [{ japanese: '博物館で古い日本刀を見学しました。', furigana: 'はくぶつかん で ふるい にほんとう を けんがく しました。', romaji: 'Hakubutsukan de furui nihontou o kengaku shimashita.', indonesian: 'Saya mengunjungi dan melihat pedang Jepang kuno di museum.' }],
    relatedKanji: ['切', '分', '館']
  },
  {
    id: 'k-n4-197', kanji: '当', level: 'N4', meaningId: 'Tepat, Mengenai, Hari ini, Menjadi penanggung jawab',
    onyomi: ['トウ'], kunyomi: ['あ・たる', 'あ・てる'], primaryReading: 'あたる',
    cleanOnyomi: 'トウ', cleanKunyomi: 'あたる、あてる',
    strokeCount: 6, radical: '彐', radicalName: 'Keigashira (Sapu)',
    strokeOrderGuide: ['1-3. Tiga titik mahkota atas', '4-6. Komponen sapu tengah (ヨ) di bawah'],
    examples: [
      { word: '本当', reading: 'ほんとう (Hontou)', meaningId: 'Benar / Sungguh' },
      { word: '担当', reading: 'たんとう (Tantou)', meaningId: 'Penanggung jawab (PIC)' },
      { word: 'お弁当', reading: 'おべんとう (Obentou)', meaningId: 'Bekal makan siang' }
    ],
    sentences: [{ japanese: '私の担当は製品の品質チェックです。', furigana: 'わたし の たんとう は せいひん の ひんしつ チェック です。', romaji: 'Watashi no tantou wa seihin no hinshitsu chekku desu.', indonesian: 'Tugas tanggung jawab saya adalah pemeriksaan kualitas produk.' }],
    relatedKanji: ['本', '担', '番']
  },
  {
    id: 'k-n4-198', kanji: '馬', level: 'N4', meaningId: 'Kuda',
    onyomi: ['バ'], kunyomi: ['うま'], primaryReading: 'うま',
    cleanOnyomi: 'バ', cleanKunyomi: 'うま',
    strokeCount: 10, radical: '馬', radicalName: 'Uma (Kuda)',
    strokeOrderGuide: ['1-6. Kepala dan punggung kuda siku berkait', '7-10. Empat titik kaki kuda (灬)'],
    examples: [
      { word: '馬', reading: 'うま (Uma)', meaningId: 'Kuda' },
      { word: '乗馬', reading: 'じょうば (Jouba)', meaningId: 'Berkuda' },
      { word: '馬力', reading: 'ばりき (Bariki)', meaningId: 'Tenaga kuda (Mesin)' }
    ],
    sentences: [{ japanese: '北海道の牧場で白い馬に乗りました。', furigana: 'ほっかいどう の ぼくじょう で しろい うま に のりました。', romaji: 'Hokkaidou no bokujou de shiroi uma ni norimashita.', indonesian: 'Di peternakan Hokkaido saya menunggang kuda putih.' }],
    relatedKanji: ['乗', '牛', '駅']
  },
  {
    id: 'k-n4-199', kanji: '倍', level: 'N4', meaningId: 'Lipat ganda, Dua kali lipat',
    onyomi: ['バイ'], kunyomi: [], primaryReading: 'ばい',
    cleanOnyomi: 'バイ', cleanKunyomi: '',
    strokeCount: 10, radical: '人', radicalName: 'Ninben (Orang)',
    strokeOrderGuide: ['1-2. Radikal orang (亻) di kiri', '3-7. Berdiri (立) kanan atas', '8-10. Mulut (口) kanan bawah'],
    examples: [
      { word: '二倍', reading: 'にばい (Nibai)', meaningId: 'Dua kali lipat' },
      { word: '倍率', reading: 'ばいりつ (Bairitsu)', meaningId: 'Rasio kelipatan / Persaingan masuk' }
    ],
    sentences: [{ japanese: '今年の生産量は去年の二倍になりました。', furigana: 'ことし の せいさんりょう は きょねん の にばい に なりました。', romaji: 'Kotoshi no seisanryou wa kyonen no nibai ni narimashita.', indonesian: 'Volume produksi tahun ini menjadi dua kali lipat dari tahun lalu.' }],
    relatedKanji: ['二', '半', '量']
  },
  {
    id: 'k-n4-200', kanji: '箱', level: 'N4', meaningId: 'Kotak, Peti, Dos',
    onyomi: ['ソウ'], kunyomi: ['はこ'], primaryReading: 'はこ',
    cleanOnyomi: 'ソウ', cleanKunyomi: 'はこ',
    strokeCount: 15, radical: '竹', radicalName: 'Take-kanmuri (Bambu)',
    strokeOrderGuide: ['1-6. Radikal bambu (𥫗) di atas', '7-15. Saling/bentuk (相) di bawah'],
    examples: [
      { word: '箱', reading: 'はこ (Hako)', meaningId: 'Kotak / Kardus' },
      { word: 'ゴミ箱', reading: 'ごみばこ (Gomibako)', meaningId: 'Tempat sampah' },
      { word: '箱根', reading: 'はこね (Hakone)', meaningId: 'Hakone (Wisata pemandian air panas)' }
    ],
    sentences: [{ japanese: 'この大きい箱の中に部品を二十個入れます。', furigana: 'この おおきい はこ の なか に ぶひん を にじゅっこ いれます。', romaji: 'Kono ookii hako no naka ni buhin o nijukko iremasu.', indonesian: 'Masukkan dua puluh suku cadang ke dalam kotak besar ini.' }],
    relatedKanji: ['竹', '相', '捨']
  }
];
