/**
 * Conversational Sensei Knowledge Engine (Client & Server Compatible)
 * Provides warm, human-like Japanese tutoring and general conversational responses:
 * - Direct Kanji lookup across all 600 N5-N3 Kanji
 * - Vocabulary & Indonesian <-> Japanese translation lookup across 1,020+ words & everyday phrases
 * - Grammar, particles, and verb conjugation explanations in natural prose
 * - Japanese culture, daily life, workplace etiquette (Hou-Ren-So, Kaigo)
 * - Sentence feedback & casual mentoring without robotic numbered/bulleted lists
 */

import { KANJI_DATA } from '../data/kanjiData';
import { VOCABULARY_DATA } from '../data/vocabularyData';
import { GRAMMAR_DATA } from '../data/grammarData';
import { HIRAGANA_DATA, KATAKANA_DATA } from '../data/kanaData';
import { CULTURAL_FACTS } from '../data/culturalFactsData';

export function cleanTextFormatting(text: string): string {
  if (!text) return '';
  return text
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\s*[-*_]{3,}\s*$/gm, '')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/^\s*[-*•]\s+/gm, '')
    .replace(/^\s*\d+[.)]\s+/gm, '')
    .replace(/\*/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

const PHRASE_BOOK: Array<{
  keys: string[];
  jp: string;
  kana: string;
  romaji: string;
  meaning: string;
  note: string;
}> = [
  {
    keys: ['semangat', 'ganbatte', 'ganbarimashou'],
    jp: '頑張って！ / 頑張りましょう！',
    kana: 'がんばって / がんばりましょう',
    romaji: 'Ganbatte! / Ganbarimashou!',
    meaning: 'Semangat ya! / Ayo kita berjuang bareng!',
    note: 'Kalau ke teman akrab cukup bilang "Ganbatte ne!", tapi kalau mau ngajak bareng atau ke rekan kerja lebih hangat pakai "Ganbarimashou!" (頑張りましょう).',
  },
  {
    keys: ['terima kasih', 'makasih', 'thanks', 'arigatou'],
    jp: 'ありがとうございます',
    kana: 'ありがとうございます',
    romaji: 'Arigatou gozaimasu',
    meaning: 'Terima kasih banyak',
    note: 'Untuk teman dekat atau keluarga bisa dipersingkat jadi "Arigatou!" saja. Kalau mau bilang terima kasih atas kerja kerasnya di tempat kerja, orang Jepang biasanya pakai "Otsukaresama desu" (お疲れ様です).',
  },
  {
    keys: ['maaf', 'permisi', 'sumimasen', 'gomen'],
    jp: 'すみません / ごめんなさい',
    kana: 'すみません / ごめんなさい',
    romaji: 'Sumimasen / Gomennasai',
    meaning: 'Maaf / Permisi',
    note: 'Orang Jepang sering banget mengucapkan "Sumimasen" karena kata ini serbaguna: bisa buat minta maaf ringan, manggil pelayan, permisi lewat, bahkan berterima kasih saat merasa merepotkan orang lain.',
  },
  {
    keys: ['selamat pagi', 'pagi', 'ohayou'],
    jp: 'おはようございます',
    kana: 'おはようございます',
    romaji: 'Ohayou gozaimasu',
    meaning: 'Selamat pagi',
    note: 'Di Jepang, sapaan ini juga sering diucapkan saat pertama kali masuk shift kerja meskipun sudah siang atau sore lho!',
  },
  {
    keys: ['selamat malam', 'malam', 'konbanwa'],
    jp: 'こんばんは',
    kana: 'こんばんは',
    romaji: 'Konbanwa',
    meaning: 'Selamat malam',
    note: 'Dipakai saat bertemu orang di malam hari. Jangan lupa kalau mau pamit tidur, bilangnya "Oyasuminasai" (おやすみなさい) ya.',
  },
  {
    keys: ['apa kabar', 'kabar', 'genki'],
    jp: 'お元気ですか？',
    kana: 'おげんきですか',
    romaji: 'Ogenki desu ka?',
    meaning: 'Apa kabar? / Sehat?',
    note: 'Biasanya dijawab dengan "Hai, genki desu!" (はい、元気です = Ya, sehat/baik) atau "Okagesama de genki desu" yang lebih sopan.',
  },
  {
    keys: ['hati-hati', 'hati hati', 'ki o tsukete'],
    jp: '気をつけて！',
    kana: 'きをつけて',
    romaji: 'Ki o tsukete!',
    meaning: 'Hati-hati ya!',
    note: 'Ungkapan hangat yang sering diucapkan saat melepas teman atau rekan pulang, atau saat mengingatkan keselamatan.',
  },
  {
    keys: ['selamat makan', 'makan', 'itadakimasu'],
    jp: 'いただきます',
    kana: 'いただきます',
    romaji: 'Itadakimasu',
    meaning: 'Selamat makan (saya terima dengan syukur)',
    note: 'Setelah selesai makan, jangan lupa ucapkan "Gochisousama deshita" (ごちそうさまでした) sebagai rasa terima kasih kepada yang memasak atau mentraktir.',
  },
  {
    keys: ['suka', 'cinta', 'sayang', 'suki'],
    jp: '好きです / 大好きです',
    kana: 'すきです / だいすきです',
    romaji: 'Suki desu / Daisuki desu',
    meaning: 'Suka / Sangat suka',
    note: 'Ingat ya, di depan "suki" partikel yang dipakai adalah が (ga), bukan を (o). Misalnya: "Nihon no tabemono ga suki desu" (Saya suka makanan Jepang).',
  },
  {
    keys: ['tidak apa-apa', 'tidak apa apa', 'gapapa', 'daijoubu'],
    jp: '大丈夫です',
    kana: 'だいじょうぶです',
    romaji: 'Daijoubu desu',
    meaning: 'Tidak apa-apa / Baik-baik saja',
    meaning2: '',
    note: 'Kata ini super praktis! Bisa dipakai untuk menjawab "Kamu nggak papa?", atau saat menolak kantong plastik di kasir konbini dengan halus.',
  } as any,
  {
    keys: ['tolong', 'bantu', 'onegaishimasu', 'tasukete'],
    jp: 'お願いします / 手伝ってください',
    kana: 'おねがいします / てつだってください',
    romaji: 'Onegaishimasu / Tetsudatte kudasai',
    meaning: 'Tolong / Mohon bantuannya',
    note: 'Kalau meminta sesuatu di restoran atau resepsionis cukup pakai "[Objek] o onegaishimasu". Kalau minta tolong bantuan langsung ke seseorang, "Tetsudatte kudasai" terasa lebih jelas.',
  },
  {
    keys: ['enak', 'lezat', 'oishii', 'umai'],
    jp: '美味しいです',
    kana: 'おいしいです',
    romaji: 'Oishii desu',
    meaning: 'Enak / Lezat',
    note: 'Kalau lagi makan bareng teman deket dan makanannya enak banget, cowok sering bilang "Umai!" dan yang lebih netral bisa bilang "Meccha oishii!" (Enak banget!).',
  },
];

function extractKanjiChars(text: string): string[] {
  const matches = text.match(/[\u4e00-\u9faf]/g);
  return matches ? Array.from(new Set(matches)) : [];
}

function cleanQueryForSearch(message: string): string {
  return message
    .toLowerCase()
    .replace(/[?!.,'"]/g, ' ')
    .replace(
      /\b(apa|arti|artinya|kanji|kata|bahasa|jepangnya|jepang|dari|untuk|contoh|kalimat|baca|cara|pakai|bedanya|beda|yang|mana|dong|ya|nih|sih|kah|gimana|bagaimana|maksudnya|terjemahkan|translate|coba|jelaskan|tolong|sensei)\b/g,
      ' '
    )
    .replace(/\s+/g, ' ')
    .trim();
}

export function generateSenseiResponse(message: string): string {
  const raw = message.trim();
  const lower = raw.toLowerCase();
  const normalized = lower.replace(/[-_]/g, '');

  // 1. Direct Kanji lookup if user mentions a Kanji character in their question
  const kanjiChars = extractKanjiChars(raw);
  if (kanjiChars.length > 0 && (lower.includes('kanji') || lower.includes('arti') || lower.includes('baca') || kanjiChars.length <= 2)) {
    const foundKanji = KANJI_DATA.find((k) => kanjiChars.includes(k.kanji));
    if (foundKanji) {
      const onList = foundKanji.onyomi.join(', ') || '-';
      const kunList = foundKanji.kunyomi.join(', ') || '-';
      const ex = foundKanji.examples[0];
      const st = foundKanji.sentences[0];
      return `Wah, kanji ${foundKanji.kanji} ini sering banget muncul di level JLPT ${foundKanji.level}! Artinya adalah "${foundKanji.meaningId}" dan punya ${foundKanji.strokeCount} goresan dengan radikal ${foundKanji.radical} (${foundKanji.radicalName}).\n\nKalau berdiri sendiri atau pakai akhiran hiragana, bacaan Kunyomi-nya adalah ${kunList}. Sementara saat bergabung dengan kanji lain, bacaan Onyomi-nya pakai ${onList}.${
        ex ? ` Contoh kata yang paling sering dipakai misalnya ${ex.word} (${ex.reading}) yang artinya "${ex.meaningId}".` : ''
      }${
        st ? `\n\nBiar makin kebayang pemakaiannya di kalimat nyata, coba deh baca kalimat ini: "${st.japanese}" (${st.romaji}), yang artinya "${st.indonesian}".` : ''
      }`;
    }
  }

  // 2. Direct Kanji search by romaji or meaning when asking specifically about kanji
  if (lower.includes('kanji')) {
    const queryTerm = cleanQueryForSearch(raw);
    if (queryTerm && queryTerm.length >= 2) {
      const matchedKanji = KANJI_DATA.find(
        (k) =>
          k.meaningId.toLowerCase().includes(queryTerm) ||
          (k.primaryReading && k.primaryReading.toLowerCase().includes(queryTerm)) ||
          k.examples.some(
            (e) =>
              e.meaningId.toLowerCase().includes(queryTerm) ||
              e.reading.toLowerCase().includes(queryTerm)
          )
      );

      if (matchedKanji) {
        const ex = matchedKanji.examples[0];
        const st = matchedKanji.sentences[0];
        return `Kalau yang kamu maksud kanji untuk "${matchedKanji.meaningId}", karakternya adalah ${matchedKanji.kanji} (level JLPT ${matchedKanji.level}, ${matchedKanji.strokeCount} goresan). Cara baca Onyomi-nya ${matchedKanji.onyomi.join(', ') || '-'} dan Kunyomi-nya ${matchedKanji.kunyomi.join(', ') || '-'}.${
          ex ? ` Biasanya kamu bakal ketemu di kata ${ex.word} (${ex.reading}) yang artinya ${ex.meaningId}.` : ''
        }${
          st ? `\n\nContoh kalimatnya seperti: "${st.japanese}" (${st.romaji}) — "${st.indonesian}".` : ''
        }`;
      }
    }
  }

  // 3. Direct Kana lookup (Hiragana or Katakana character mentioned)
  const kanaMatches = raw.match(/[\u3040-\u309f\u30a0-\u30ff]+/g);
  if (kanaMatches && (lower.includes('huruf') || lower.includes('baca') || lower.includes('arti') || raw.length <= 12)) {
    const firstKana = kanaMatches[0];
    const hira = HIRAGANA_DATA.find((h) => h.char === firstKana);
    const kata = KATAKANA_DATA.find((k) => k.char === firstKana);
    const foundKana = hira || kata;
    if (foundKana) {
      return `Huruf ${foundKana.char} itu dibaca "${foundKana.romaji}" (${hira ? 'Hiragana' : 'Katakana'}, ${foundKana.strokeCount} goresan). Salah satu kata contohnya adalah ${foundKana.exampleWord} yang artinya ${foundKana.exampleMeaningId}. Kamu bisa sekalian coba dengarkan suaranya atau latihan goresannya di modul ${hira ? 'Hiragana' : 'Katakana'} juga lho.`;
    }
  }

  // 4. Why Japanese people say Sumimasen / Cultural curiosity questions
  if (lower.includes('sumimasen') || (lower.includes('kenapa') && (lower.includes('maaf') || lower.includes('membungkuk') || lower.includes('ojigi') || lower.includes('tip') || lower.includes('sampah') || lower.includes('sepatu')))) {
    if (lower.includes('sumimasen')) {
      return `Pertanyaan yang seru banget! Orang Jepang sering banget bilang "Sumimasen" (すみません) bukan cuma waktu mereka berbuat salah, tapi juga sebagai bentuk kepedulian biar nggak merepotkan orang lain.\n\nKata ini sebenernya serbaguna banget: dipakai buat manggil pelayan di restoran ("Sumimasen!"), permisi saat lewat di kereta yang padat, sampai bilang "terima kasih" dengan rasa sungkan saat dibantu orang asing. Jadi kalau kamu lagi bingung harus ngomong apa di situasi canggung di Jepang, "Sumimasen" hampir selalu menyelamatkan!`;
    }
    const matchedFact = CULTURAL_FACTS.find(
      (f) =>
        (lower.includes('ojigi') || lower.includes('membungkuk')) && f.id === 'fact-1' ||
        (lower.includes('tip')) && f.id === 'fact-6' ||
        (lower.includes('sampah')) && f.id === 'fact-8' ||
        (lower.includes('sepatu')) && f.id === 'fact-9'
    );
    if (matchedFact) {
      return `Nah, ini tradisi yang unik di Jepang! Tentang ${matchedFact.titleJapanese} (${matchedFact.titleId}), ${matchedFact.fact}\n\nMenariknya lagi, ${matchedFact.detailId} Memahami kebiasaan kecil seperti ini bikin kita jauh lebih nyambung waktu ngobrol atau tinggal bareng orang Jepang nanti.`;
    }
  }

  // 4.5. Check emotional fatigue / encouragement / thanks / greetings before phrasebook
  if (lower.includes('capek') || lower.includes('lelah') || lower.includes('susah') || lower.includes('sulit') || lower.includes('pusing') || lower.includes('bosan') || lower.includes('nyerah') || lower.includes('putus asa')) {
    return `Wajar banget kok merasa capek atau pusing pas belajar bahasa Jepang, apalagi harus kenalan sama tiga jenis huruf sekaligus! Ambil jeda dulu sebentar, minum air, atau dengerin lagu dan anime favorit biar rileks lagi.\n\nIngat, pelan-pelan satu dua kata per hari pun tetap termasuk progres maju. Jangan terlalu keras sama diri sendiri ya. Kalau ada satu bagian atau kanji yang lagi kerasa paling bikin pusing sekarang, cerita aja ke aku, kita urai pelan-pelan bareng!`;
  }

  if (/^(hai|halo|hi|hello|konnichiwa|ohayou|konbanwa|selamat pagi|selamat siang|selamat sore|selamat malam|pagi|siang|sore|malam|tes|test|p|oi)\b/i.test(lower) && raw.split(/\s+/).length <= 5) {
    return `Hai, konnichiwa! Senang bisa ngobrol sama kamu. Aku Sensei Kanji Michi, teman belajar bahasa Jepangmu di sini.\n\nKamu bebas tanya apa saja—mau nerjemahin kalimat, nanya arti kanji, cek tata bahasa, atau sekadar ngobrol soal kehidupan dan budaya Jepang juga boleh banget. Ada yang lagi bikin kamu penasaran hari ini?`;
  }

  // 5. Phrasebook & Translation Questions ("bahasa jepangnya ...", "apa arti ...")
  const isAskingTranslationOrPhrase =
    lower.includes('bahasa jepang') ||
    lower.includes('apa arti') ||
    lower.includes('artinya') ||
    lower.includes('terjemah') ||
    lower.includes('translate') ||
    lower.includes('bilang') ||
    lower.includes('ngomong') ||
    lower.includes('ucap') ||
    raw.split(/\s+/).length <= 3;

  if (isAskingTranslationOrPhrase) {
    for (const phrase of PHRASE_BOOK) {
      if (phrase.keys.some((k) => lower.includes(k))) {
        return `Untuk ungkapan itu, dalam bahasa Jepang kamu bisa bilang "${phrase.jp}" (dibaca: ${phrase.romaji}), yang artinya "${phrase.meaning}".\n\n${phrase.note}`;
      }
    }
  }

  // Vocabulary search in 1,020+ database if user asks meaning or translation
  if (
    lower.includes('apa arti') ||
    lower.includes('artinya') ||
    lower.includes('bahasa jepang') ||
    lower.includes('terjemah') ||
    lower.includes('translate') ||
    lower.includes('kosakata')
  ) {
    const cleanTerm = cleanQueryForSearch(raw);
    if (cleanTerm && cleanTerm.length >= 2) {
      const vocabHit = VOCABULARY_DATA.find(
        (v) =>
          v.meaningId.toLowerCase().includes(cleanTerm) ||
          v.romaji.toLowerCase() === cleanTerm ||
          v.hiragana === cleanTerm ||
          (v.kanji && v.kanji === cleanTerm)
      );

      if (vocabHit) {
        const displayJp = vocabHit.kanji ? `${vocabHit.kanji} (${vocabHit.hiragana})` : vocabHit.hiragana;
        return `Kata yang kamu cari adalah ${displayJp}, dibaca "${vocabHit.romaji}" (${vocabHit.partOfSpeech}, level ${vocabHit.level}), yang artinya "${vocabHit.meaningId}".\n\nKalau dimasukkan ke dalam kalimat sehari-hari, contohnya begini: "${vocabHit.sentence.japanese}" (${vocabHit.sentence.romaji}), artinya "${vocabHit.sentence.indonesian}". Mau coba bikin satu kalimat sendiri pakai kata ini?`;
      }
    }
  }

  // 6. Sentence check / correction requests
  if (lower.includes('cek kalimat') || lower.includes('apakah benar') || lower.includes('betul nggak') || lower.includes('koreksi')) {
    return `Dengan senang hati! Kirimkan saja kalimat bahasa Jepang yang lagi kamu susun di sini (boleh pakai huruf Jepang atau romaji), dan kasih tahu juga maksud arti bahasa Indonesianya yang pengin kamu sampaikan.\n\nNanti kita bareng-bareng cek apakah partikel, kata kerja, dan tingkat kesopanannya sudah pas buat situasi yang kamu mau.`;
  }

  // 7. Particles & Grammar (natural conversational explanation, zero numbered lists)
  if (
    lower.includes('partikel') ||
    lower.includes('wa vs ga') ||
    lower.includes('は vs が') ||
    lower.includes('は dan が') ||
    (/\b(wa|ga|ni|de|wo|kara|made|to|mo|he)\b/i.test(lower) &&
      (lower.includes('beda') || lower.includes('fungsi') || lower.includes('pakai') || lower.includes('jelaskan') || lower.includes('contoh')))
  ) {
    if (lower.includes('ni') && lower.includes('de')) {
      return `Memang sering ketukar sih dua partikel ini, tapi triknya gampang kok! Bayangkan saja perbedaannya lewat aksi vs keberadaan.\n\nPakai で (de) kalau di tempat itu kamu melakukan aktivitas aktif. Misalnya lagi belajar di perpustakaan: "Toshokan de benkyou shimasu" (図書館で勉強します). Partikel で juga dipakai buat alat atau kendaraan, seperti "Densha de ikimasu" (pergi naik kereta).\n\nSebaliknya, pakai に (ni) kalau cuma menyatakan keberadaan benda atau orang secara diam, waktu spesifik, atau titik tujuan arah gerak. Contohnya "Heya ni neko ga imasu" (di kamar ada kucing) atau "Nihon ni ikimasu" (pergi ke Jepang). Gimana, sekarang sudah lebih kebayang kan bedanya?`;
    }

    if ((lower.includes('wa') || lower.includes('は')) && (lower.includes('ga') || lower.includes('が'))) {
      return `Perbedaan は (wa) dan が (ga) memang klasik banget bikin bingung di awal, tapi sebenarnya nuansanya sederhana.\n\nPartikel は (wa) itu seperti lampu sorot untuk topik pembicaraan: "Ngomong-ngomong soal X, begini lho ceritanya...". Contohnya "Watashi wa gakusei desu" (私は学生です), fokusnya adalah status saya sebagai pelajar.\n\nSementara が (ga) lebih menunjuk langsung ke pelaku atau informasi baru yang spesifik, seolah menjawab pertanyaan "Siapa/apa sih yang...?": misalnya "Dare ga kimashita ka?" dijawab "Tanaka-san ga kimashita" (田中さんが来ました). Selain itu, kalau ngomongin hal yang disukai ("suki") atau dikuasai ("jouzu"), orang Jepang selalu pasang dengan が ya!`;
    }

    return `Partikel dalam bahasa Jepang itu fungsinya mirip "lem" yang menentukan peran setiap kata dalam kalimat. Misalnya は (wa) menandai topik utama pembicaraan, が (ga) menegaskan subjek spesifik, を (o) menunjukkan objek yang kena aksi, に (ni) menandai waktu atau tujuan, dan で (de) menunjukkan tempat berlangsungnya aktivitas atau alat yang dipakai.\n\nKalau ada satu partikel tertentu atau contoh kalimat yang lagi bikin kamu ragu, sebutkan saja ya—nanti kita bedah pelan-pelan bareng contohnya.`;
  }

  // Verb forms / Te-form / Tai
  if (lower.includes('bentuk te') || lower.includes('te-form') || lower.includes('て形') || lower.includes('tai') || lower.includes('konjugasi') || lower.includes('kata kerja')) {
    return `Perubahan kata kerja di bahasa Jepang emang kerasa menantang di awal, tapi polanya sangat konsisten kok! Misalnya bentuk-te (て形) itu berguna banget buat menyambung kalimat, minta tolong ("...te kudasai"), atau bilang sedang melakukan sesuatu ("...te imasu").\n\nContoh gampangnya dari kata "tabemasu" (makan) berubah jadi "tabete", sedangkan "nomimasu" (minum) jadi "nonde". Kalau mau bilang "ingin melakukan sesuatu", tinggal ganti akhiran "-masu" jadi "-tai desu", misalnya "Nihon e ikitai desu" (Saya ingin pergi ke Jepang). Ada kata kerja spesifik yang lagi pengin kamu ubah bentuknya?`;
  }

  // 8. Kanji general tips (no bullet walls)
  if (lower.includes('kanji') || lower.includes('onyomi') || lower.includes('kunyomi') || lower.includes('goresan') || lower.includes('radikal')) {
    return `Kunci biar nggak kewalahan belajar Kanji itu jangan menghafal satu huruf secara terpisah, tapi kenali dua cara bacanya sekaligus lihat konteks kata.\n\nOnyomi (音読み) adalah cara baca serapan Tionghoa yang biasanya muncul waktu dua kanji bergabung jadi satu kata majemuk, seperti 日 + 本 dibaca "Nihon" (Jepang). Sedangkan Kunyomi (訓読み) adalah cara baca asli bahasa Jepang saat kanjinya berdiri sendiri atau ditemani huruf hiragana, misalnya 日 dibaca "hi" (hari/matahari).\n\nKalau kamu mau tahu bacaan atau contoh kata dari kanji tertentu, ketik aja huruf kanjinya atau artinya di sini ya, langsung aku carikan!`;
  }

  // 9. Work & Culture (Hou-Ren-So, Kaigo, Interview)
  if (
    lower.includes('kerja') ||
    normalized.includes('hourenso') ||
    lower.includes('kaigo') ||
    lower.includes('kantor') ||
    lower.includes('pabrik') ||
    lower.includes('tokutei') ||
    lower.includes('ojigi') ||
    lower.includes('wawancara')
  ) {
    return `Lingkungan kerja di Jepang punya budaya komunikasi yang khas banget, terutama prinsip Hou-Ren-So (報連相). Singkatannya dari Houkoku (melaporkan progres tugas secara proaktif), Renraku (mengabari cepat kalau ada kendala atau perubahan), dan Soudan (berdiskusi dulu sebelum ambil keputusan berisiko).\n\nDi keseharian kerja maupun bidang Kaigo (perawatan lansia), sapaan seperti "Otsukaresama desu" (お疲れ様です) saat ketemu rekan kerja atau "Shitsurei shimasu" (失礼します) saat masuk ruangan itu wajib banget dibiasakan karena menunjukkan rasa hormat dan kerja sama tim. Kamu lagi persiapan kerja di bidang apa nih di Jepang?`;
  }

  // 10. Learning tips & JLPT
  if (lower.includes('hafal') || lower.includes('tips') || lower.includes('cara belajar') || lower.includes('lupa') || lower.includes('jlpt') || lower.includes('n5') || lower.includes('n4') || lower.includes('n3')) {
    return `Lupa kosakata itu wajar banget kok, otak kita memang butuh pengulangan di jeda waktu yang pas biar nggak cepat menguap. Trik paling manjur adalah belajar singkat tapi rutin—cukup 15 sampai 25 menit tiap hari jauh lebih nempel daripada ngebut berjam-jam tapi cuma seminggu sekali.\n\nSelain pakai Flashcards, coba teknik shadowing: dengarkan satu kalimat audio lalu langsung tirukan suaranya tanpa nunggu selesai. Kalau punya target JLPT tertentu (N5, N4, atau N3), cerita aja sekarang kamu sudah sampai tahap mana, biar aku bantu arahkan fokus belajarnya.`;
  }

  // 11. Casual small talk, greetings, thanks, fatigue, identity
  if (lower.includes('makasih') || lower.includes('arigatou') || lower.includes('thanks') || lower.includes('terimakasih')) {
    return `Sama-sama! Douitashimashite (どういたしまして). Senang banget bisa bantu! Kalau nanti muncul pertanyaan baru waktu lagi belajar, langsung aja chat di sini lagi ya.`;
  }

  if (lower.includes('capek') || lower.includes('lelah') || lower.includes('susah') || lower.includes('sulit') || lower.includes('pusing') || lower.includes('bosan') || lower.includes('nyerah')) {
    return `Wajar banget kok merasa capek atau pusing pas belajar bahasa Jepang—apalagi harus kenalan sama tiga jenis huruf sekaligus! Ambil jeda dulu sebentar, minum air, atau dengerin lagu/anime Jepang biar rileks lagi.\n\nIngat, pelan-pelan satu dua kata per hari pun tetap termasuk progres maju. Kalau ada bagian yang kerasa paling berat sekarang, cerita aja ke aku, kita urai pelan-pelan bareng ya!`;
  }

  if (/^(hai|halo|hi|hello|konnichiwa|ohayou|konbanwa|pagi|siang|sore|malam|tes|test|p|oi)\b/i.test(lower)) {
    return `Hai, konnichiwa! Senang bisa ngobrol sama kamu. Aku Sensei Kanji Michi, teman belajar bahasa Jepangmu di sini.\n\nKamu bebas tanya apa saja—mau nerjemahin kalimat, nanya arti kanji, cek tata bahasa, atau sekadar ngobrol soal kehidupan dan budaya Jepang juga boleh banget. Ada yang lagi bikin kamu penasaran hari ini?`;
  }

  if (lower.includes('siapa kamu') || lower.includes('nama kamu') || lower.includes('kamu siapa')) {
    return `Aku Sensei Kanji Michi! Anggap aja aku tutor pribadi sekaligus teman diskusi kamu buat belajar bahasa Jepang—mulai dari huruf dasar, kosakata sehari-hari, tata bahasa, sampai budaya kerja di Jepang. Lagi pengin diskusi atau nanya soal apa nih?`;
  }

  // Check GRAMMAR_DATA match before generic reply
  const cleanSearch = cleanQueryForSearch(raw);
  if (cleanSearch.length >= 2) {
    const matchedGrammar = GRAMMAR_DATA.find(
      (g) =>
        g.title.toLowerCase().includes(cleanSearch) ||
        g.pattern.toLowerCase().includes(cleanSearch) ||
        g.meaningId.toLowerCase().includes(cleanSearch)
    );
    if (matchedGrammar) {
      const ex = matchedGrammar.examples[0];
      return `Oh, pola "${matchedGrammar.title}" ya! Pola ini ada di level JLPT ${matchedGrammar.level} dan dipakai untuk ${matchedGrammar.meaningId.toLowerCase()}\n\n${matchedGrammar.explanationId}${
        ex ? ` Contoh kalimatnya misalnya "${ex.japanese}" (${ex.romaji}), yang artinya "${ex.indonesian}".` : ''
      } Mau lihat variasi kalimat negatif atau bentuk tanyanya juga?`;
    }

    // Try general vocab match across full 1,020+ database even without trigger phrase
    const anyVocab = VOCABULARY_DATA.find(
      (v) =>
        v.romaji.toLowerCase() === cleanSearch ||
        v.hiragana === cleanSearch ||
        (v.kanji && v.kanji === cleanSearch)
    );
    if (anyVocab) {
      const jpText = anyVocab.kanji ? `${anyVocab.kanji} (${anyVocab.hiragana})` : anyVocab.hiragana;
      return `Kata ${jpText} itu dibaca "${anyVocab.romaji}" dan artinya "${anyVocab.meaningId}". Contoh penggunaannya dalam kalimat: "${anyVocab.sentence.japanese}" yang artinya "${anyVocab.sentence.indonesian}".`;
    }
  }

  // 12. Warm conversational fallback (answers openly without dumping a numbered recommendation menu!)
  return `Menarik nih pertanyaannya! Biar penjelasanku pas sama yang kamu butuhin soal "${raw}", boleh ceritakan sedikit konteksnya? Misalnya apakah kamu lagi pengin cari terjemahan bahasa Jepangnya, ngecek grammar kalimat, atau bahas budaya dan kehidupan di Jepang?\n\nLangsung aja tulis detailnya ya, nanti aku bantu jawab dengan santai dan jelas!`;
}
