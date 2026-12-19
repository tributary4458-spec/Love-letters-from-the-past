import type { LanguageCode } from './types';

export interface UiStrings {
  studioTag: string;
  heading: string;
  subtitle: string;
  languageLabel: string;
  editionLabel: string;
  skinLabel: string;
  nextLetter: string;
  pace: string;
  accuracy: string;
  time: string;
  best: string;
  restart: string;
  page: string;
  of: string;
  pageOne: string;
  pageTwoDivider: string;
  partOneOriginal: string;
  partTwoReply: string;
  delivered: string;
  neverSentStamp: string;
  startPrompt: string;
  resumePrompt: string;
  startTyping: string;
  resumeTyping: string;
  correspondenceSealed: string;
  transcribedAt: string;
  accuracyWord: string;
  typeAgain: string;
  readReply: string;
  readUnsentReply: string;
  readOriginal: string;
  archivalNote: string;
  imeTip: string | null;
  archiveKicker: string;
  archiveTitle: string;
  openLetter: string;
  onDesk: string;
  sealed: string;
}

export const UI_TRANSLATIONS: Record<LanguageCode, UiStrings> = {
  en: {
    studioTag: 'typingdrills.net · Historical Correspondence Studio',
    heading: 'Love Letters from the Past',
    subtitle:
      'Transcribe intimate two-page correspondence across world history as living scenes and multi-movement period music unfold beside the page.',
    languageLabel: 'Language',
    editionLabel: 'Edition',
    skinLabel: 'Skin',
    nextLetter: 'Next Letter',
    pace: 'Pace',
    accuracy: 'Accuracy',
    time: 'Time',
    best: 'Best',
    restart: 'Restart',
    page: 'Page',
    of: 'of',
    pageOne: 'Page I',
    pageTwoDivider: 'Page II · Reverse Leaf',
    partOneOriginal: 'Part I · Original Letter',
    partTwoReply: 'Part II · Reply',
    delivered: 'Delivered',
    neverSentStamp: 'NEVER SENT',
    startPrompt: 'Click anywhere on the parchment and begin typing to transcribe this two-page letter.',
    resumePrompt: 'Click the parchment to resume transcribing.',
    startTyping: 'Start Typing',
    resumeTyping: 'Resume',
    correspondenceSealed: 'Correspondence Sealed',
    transcribedAt: 'Transcribed at',
    accuracyWord: 'accuracy',
    typeAgain: 'Type Again',
    readReply: 'Read Reply',
    readUnsentReply: 'Read Unsent Reply',
    readOriginal: 'Read Original',
    archivalNote: 'Archival Note:',
    imeTip: null,
    archiveKicker: 'Curated Correspondence',
    archiveTitle: 'The Epistolary Archive',
    openLetter: 'Open Letter',
    onDesk: 'On Desk',
    sealed: 'Sealed'
  },
  es: {
    studioTag: 'typingdrills.net · Estudio de Correspondencia Histórica',
    heading: 'Cartas de Amor del Pasado',
    subtitle:
      'Transcribe cartas íntimas de dos páginas a través de la historia universal mientras escenas vivas y música de época acompañan cada trazo.',
    languageLabel: 'Idioma',
    editionLabel: 'Edición',
    skinLabel: 'Papel',
    nextLetter: 'Siguiente Carta',
    pace: 'Ritmo',
    accuracy: 'Precisión',
    time: 'Tiempo',
    best: 'Mejor',
    restart: 'Reiniciar',
    page: 'Página',
    of: 'de',
    pageOne: 'Página I',
    pageTwoDivider: 'Página II · Reverso',
    partOneOriginal: 'Parte I · Carta Original',
    partTwoReply: 'Parte II · Respuesta',
    delivered: 'Entregada',
    neverSentStamp: 'NUNCA ENVIADA',
    startPrompt: 'Haz clic en el pergamino y comienza a escribir para transcribir esta carta de dos páginas.',
    resumePrompt: 'Haz clic en el pergamino para continuar transcribiendo.',
    startTyping: 'Empezar a Escribir',
    resumeTyping: 'Continuar',
    correspondenceSealed: 'Correspondencia Sellada',
    transcribedAt: 'Transcrita a',
    accuracyWord: 'de precisión',
    typeAgain: 'Escribir de Nuevo',
    readReply: 'Leer Respuesta',
    readUnsentReply: 'Leer Respuesta No Enviada',
    readOriginal: 'Leer Carta Original',
    archivalNote: 'Nota de Archivo:',
    imeTip: 'Puedes usar tu teclado español con tildes y la letra ñ directamente sobre el pergamino.',
    archiveKicker: 'Correspondencia Selecta',
    archiveTitle: 'Archivo Epistolar',
    openLetter: 'Abrir Carta',
    onDesk: 'En el Escritorio',
    sealed: 'Sellada'
  },
  fr: {
    studioTag: 'typingdrills.net · Atelier de Correspondance Historique',
    heading: "Lettres d'Amour du Passé",
    subtitle:
      "Transcrivez d'intimes lettres de deux pages à travers l'histoire tandis que des scènes vivantes et une musique d'époque s'éveillent près du papier.",
    languageLabel: 'Langue',
    editionLabel: 'Édition',
    skinLabel: 'Papier',
    nextLetter: 'Lettre Suivante',
    pace: 'Rythme',
    accuracy: 'Précision',
    time: 'Temps',
    best: 'Record',
    restart: 'Recommencer',
    page: 'Page',
    of: 'sur',
    pageOne: 'Page I',
    pageTwoDivider: 'Page II · Verso',
    partOneOriginal: 'Partie I · Lettre Originale',
    partTwoReply: 'Partie II · Réponse',
    delivered: 'Remise',
    neverSentStamp: 'JAMAIS ENVOYÉE',
    startPrompt: 'Cliquez sur le parchemin et commencez à taper pour transcrire cette lettre de deux pages.',
    resumePrompt: 'Cliquez sur le parchemin pour reprendre la transcription.',
    startTyping: 'Commencer',
    resumeTyping: 'Reprendre',
    correspondenceSealed: 'Correspondance Scellée',
    transcribedAt: 'Transcrite à',
    accuracyWord: 'de précision',
    typeAgain: 'Taper à Nouveau',
    readReply: 'Lire la Réponse',
    readUnsentReply: 'Lire la Réponse Non Envoyée',
    readOriginal: "Lire l'Originale",
    archivalNote: "Note d'Archive :",
    imeTip: 'Saisissez librement vos accents français (é, è, ê, ç, à) grâce au clavier système.',
    archiveKicker: 'Correspondance Choisie',
    archiveTitle: 'Archives Épistolaires',
    openLetter: 'Ouvrir la Lettre',
    onDesk: 'Sur le Bureau',
    sealed: 'Scellée'
  },
  de: {
    studioTag: 'typingdrills.net · Historisches Schreibatelier',
    heading: 'Liebesbriefe aus der Vergangenheit',
    subtitle:
      'Tippen Sie eindrucksvolle zweiseitige Briefe aus vergangenen Jahrhunderten ab, begleitet von lebendigen Szenen und stimmungsvoller Epochenmusik.',
    languageLabel: 'Sprache',
    editionLabel: 'Sammlung',
    skinLabel: 'Papier',
    nextLetter: 'Nächster Brief',
    pace: 'Tempo',
    accuracy: 'Genauigkeit',
    time: 'Zeit',
    best: 'Bestwert',
    restart: 'Neu starten',
    page: 'Seite',
    of: 'von',
    pageOne: 'Seite I',
    pageTwoDivider: 'Seite II · Rückseite',
    partOneOriginal: 'Teil I · Originalbrief',
    partTwoReply: 'Teil II · Antwort',
    delivered: 'Zugestellt',
    neverSentStamp: 'NIE ABGESCHICKT',
    startPrompt: 'Klicken Sie auf das Briefpapier und beginnen Sie, diesen zweiseitigen Brief abzutippen.',
    resumePrompt: 'Klicken Sie auf das Papier, um weiterzuschreiben.',
    startTyping: 'Jetzt Tippen',
    resumeTyping: 'Fortsetzen',
    correspondenceSealed: 'Brief Versiegelt',
    transcribedAt: 'Abgetippt mit',
    accuracyWord: 'Genauigkeit',
    typeAgain: 'Erneut Tippen',
    readReply: 'Antwort Lesen',
    readUnsentReply: 'Ungesendete Antwort Lesen',
    readOriginal: 'Original Lesen',
    archivalNote: 'Archivnotiz:',
    imeTip: 'Deutsche Umlaute und Eszett (ä, ö, ü, ß) werden direkt über Ihre Tastatur unterstützt.',
    archiveKicker: 'Ausgewählte Briefwechsel',
    archiveTitle: 'Das Briefarchiv',
    openLetter: 'Brief Öffnen',
    onDesk: 'Auf dem Pult',
    sealed: 'Versiegelt'
  },
  hi: {
    studioTag: 'typingdrills.net · ऐतिहासिक पत्र-लेखन कक्ष',
    heading: 'अतीत के प्रेम पत्र',
    subtitle:
      'इतिहास के पन्नों से जुड़े दो-पृष्ठीय आत्मीय प्रेम पत्रों को टाइप करें, जहाँ जीवंत दृश्य और कालजयी संगीत हर अक्षर के साथ जागते हैं।',
    languageLabel: 'भाषा',
    editionLabel: 'संग्रह',
    skinLabel: 'कागज़',
    nextLetter: 'अगला पत्र',
    pace: 'गति',
    accuracy: 'शुद्धता',
    time: 'समय',
    best: 'सर्वश्रेष्ठ',
    restart: 'पुनः आरंभ',
    page: 'पृष्ठ',
    of: '/',
    pageOne: 'पृष्ठ I',
    pageTwoDivider: 'पृष्ठ II · पिछला पन्ना',
    partOneOriginal: 'भाग I · मूल पत्र',
    partTwoReply: 'भाग II · उत्तर पत्र',
    delivered: 'प्रेषित',
    neverSentStamp: 'कभी नहीं भेजा गया',
    startPrompt: 'कागज़ पर कहीं भी क्लिक करें और इस दो-पृष्ठीय पत्र को टाइप करना शुरू करें।',
    resumePrompt: 'लेखन जारी रखने के लिए कागज़ पर क्लिक करें।',
    startTyping: 'टाइपिंग शुरू करें',
    resumeTyping: 'जारी रखें',
    correspondenceSealed: 'पत्र मुहरबंद हुआ',
    transcribedAt: 'टाइपिंग गति',
    accuracyWord: 'शुद्धता',
    typeAgain: 'फिर से लिखें',
    readReply: 'उत्तर पढ़ें',
    readUnsentReply: 'अनभेजा उत्तर पढ़ें',
    readOriginal: 'मूल पत्र पढ़ें',
    archivalNote: 'अभिलेख टिप्पणी:',
    imeTip: 'हिन्दी (देवनागरी) इनस्क्रिप्ट या फोनेटिक कीबोर्ड से सीधे टाइप करें।',
    archiveKicker: 'चयनित पत्र-संग्रह',
    archiveTitle: 'ऐतिहासिक पत्र संग्रहालय',
    openLetter: 'पत्र खोलें',
    onDesk: 'मेज़ पर सक्रिय',
    sealed: 'मुहरबंद'
  },
  zh: {
    studioTag: 'typingdrills.net · 历史书信打字工坊',
    heading: '往昔情书',
    subtitle:
      '在流动的历史画卷与时代乐章陪伴下，逐字誊写跨越世纪的两页深情手札。',
    languageLabel: '语言',
    editionLabel: '典藏',
    skinLabel: '信笺',
    nextLetter: '下一封信',
    pace: '速度',
    accuracy: '准确率',
    time: '用时',
    best: '最佳',
    restart: '重新开始',
    page: '第',
    of: '页 / 共',
    pageOne: '第一页',
    pageTwoDivider: '第二页 · 背面信笺',
    partOneOriginal: '上篇 · 原信',
    partTwoReply: '下篇 · 回信',
    delivered: '已送达',
    neverSentStamp: '从未寄出',
    startPrompt: '点击信纸任意处，即可开始逐字誊写这封两页长的历史情书。',
    resumePrompt: '点击信纸继续书写。',
    startTyping: '开始打字',
    resumeTyping: '继续书写',
    correspondenceSealed: '书信已缄封',
    transcribedAt: '打字速度',
    accuracyWord: '准确率',
    typeAgain: '再写一遍',
    readReply: '阅读回信',
    readUnsentReply: '阅读未寄出的回信',
    readOriginal: '阅读原信',
    archivalNote: '档案附注：',
    imeTip: '请使用中文拼音或五笔输入法直接键入汉字（支持全角及半角标点）。',
    archiveKicker: '精选历史手札',
    archiveTitle: '往昔书信档案馆',
    openLetter: '打开信件',
    onDesk: '正在书写',
    sealed: '已缄封'
  },
  ja: {
    studioTag: 'typingdrills.net · 歴史書簡タイピング工房',
    heading: '時代を越える恋文',
    subtitle:
      '息づく情景と時代の調べに包まれながら、世界史の彼方に綴られた二頁の親密な書簡を一文字ずつ書き写しましょう。',
    languageLabel: '言語',
    editionLabel: '所蔵',
    skinLabel: '便箋',
    nextLetter: '次の手紙',
    pace: '速度',
    accuracy: '正確率',
    time: '時間',
    best: '最高記録',
    restart: 'やり直す',
    page: '第',
    of: '頁 / 全',
    pageOne: '第一頁',
    pageTwoDivider: '第二頁 · 裏面',
    partOneOriginal: '前篇 · 往信',
    partTwoReply: '後篇 · 返信',
    delivered: '投函済み',
    neverSentStamp: '未投函',
    startPrompt: '便箋のどこかをクリックすると、二頁の手紙のタイピングを始められます。',
    resumePrompt: '便箋をクリックして続きから再開します。',
    startTyping: '書き始める',
    resumeTyping: '続ける',
    correspondenceSealed: '書簡を封緘しました',
    transcribedAt: 'タイピング速度',
    accuracyWord: '正確率',
    typeAgain: 'もう一度書く',
    readReply: '返信を読む',
    readUnsentReply: '未投函の返信を読む',
    readOriginal: '往信を読む',
    archivalNote: '史料注記：',
    imeTip: '日本語IME（ローマ字・かな入力）でそのまま漢字かな交じり文をご入力いただけます（全角・半角句読点対応）。',
    archiveKicker: '精選往復書簡',
    archiveTitle: '書簡アーカイブ',
    openLetter: '手紙を開く',
    onDesk: '机上で開いています',
    sealed: '封緘済み'
  }
};
