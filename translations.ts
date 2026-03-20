export type Language = string

export interface Translations {
  // Hero
  slogan: string
  
  // Community section
  community: string
  joinDiscord: string
  
  // Content section
  content: string
  
  // Store section
  store: string
  buy: string
  productImage: string
  securePayment: string
  proceedToPayment: string
  cancel: string
  
  // ANKOR x NEIR section
  collabSubtitle: string
  clickHere: string
  
  // Email section
  becomeInsider: string
  insiderDescription: string
  emailPlaceholder: string
  submit: string
  submitted: string
  thankYouMessage: string
  
  // Footer
  allRightsReserved: string
}

const translations: Record<string, Translations> = {
  en: {
    slogan: "THIS IS ANKOR.",
    community: "COMMUNITY",
    joinDiscord: "JOIN THE COMMUNITY ON DISCORD",
    content: "ANKOR CONTENT",
    store: "STORE",
    buy: "BUY",
    productImage: "PRODUCT IMAGE",
    securePayment: "Secure payment processed by our encrypted system.",
    proceedToPayment: "PROCEED TO PAYMENT",
    cancel: "Cancel",
    collabSubtitle: "The most complete mindset collaboration ever seen. ANKOR changes your mindset. NEIR gives you the equipment. NO EXCUSES.",
    clickHere: "<CLICK HERE>",
    becomeInsider: "BECOME AN ANKOR INSIDER",
    insiderDescription: "Unlock priority access to exclusive releases, special offers, and behind-the-scenes content.",
    emailPlaceholder: "Your email address",
    submit: "SUBMIT",
    submitted: "SUBMITTED",
    thankYouMessage: "Thank you for subscribing! Welcome to the ANKOR community.",
    allRightsReserved: "ALL RIGHTS RESERVED.",
  },
  es: {
    slogan: "ESTO ES ANKOR.",
    community: "COMUNIDAD",
    joinDiscord: "ÚNETE A LA COMUNIDAD EN DISCORD",
    content: "ANKOR CONTENT",
    store: "TIENDA",
    buy: "COMPRAR",
    productImage: "IMAGEN DEL PRODUCTO",
    securePayment: "Pago seguro procesado por nuestro sistema encriptado.",
    proceedToPayment: "PROCEDER AL PAGO",
    cancel: "Cancelar",
    collabSubtitle: "La colaboración de mentalidad más completa jamás vista. ANKOR cambia tu mentalidad. NEIR te da el equipamiento. SIN EXCUSAS.",
    clickHere: "<CLICK AQUÍ>",
    becomeInsider: "CONVIÉRTETE EN UN INSIDER DE ANKOR",
    insiderDescription: "Desbloquea acceso prioritario a lanzamientos exclusivos, ofertas especiales y contenido detrás de escenas.",
    emailPlaceholder: "Tu correo electrónico",
    submit: "ENVIAR",
    submitted: "ENVIADO",
    thankYouMessage: "¡Gracias por suscribirte! Bienvenido a la comunidad ANKOR.",
    allRightsReserved: "TODOS LOS DERECHOS RESERVADOS.",
  },
  fr: {
    slogan: "C'EST ANKOR.",
    community: "COMMUNAUTÉ",
    joinDiscord: "REJOIGNEZ LA COMMUNAUTÉ SUR DISCORD",
    content: "ANKOR CONTENT",
    store: "BOUTIQUE",
    buy: "ACHETER",
    productImage: "IMAGE DU PRODUIT",
    securePayment: "Paiement sécurisé traité par notre système crypté.",
    proceedToPayment: "PROCÉDER AU PAIEMENT",
    cancel: "Annuler",
    collabSubtitle: "La collaboration de mentalité la plus complète jamais vue. ANKOR change votre état d'esprit. NEIR vous donne l'équipement. AUCUNE EXCUSE.",
    clickHere: "<CLIQUEZ ICI>",
    becomeInsider: "DEVENEZ UN INSIDER ANKOR",
    insiderDescription: "Débloquez l'accès prioritaire aux lancements exclusifs, offres spéciales et contenus en coulisses.",
    emailPlaceholder: "Votre adresse email",
    submit: "ENVOYER",
    submitted: "ENVOYÉ",
    thankYouMessage: "Merci de vous être abonné ! Bienvenue dans la communauté ANKOR.",
    allRightsReserved: "TOUS DROITS RÉSERVÉS.",
  },
  de: {
    slogan: "DAS IST ANKOR.",
    community: "GEMEINSCHAFT",
    joinDiscord: "TRITT DER COMMUNITY AUF DISCORD BEI",
    content: "ANKOR CONTENT",
    store: "SHOP",
    buy: "KAUFEN",
    productImage: "PRODUKTBILD",
    securePayment: "Sichere Zahlung durch unser verschlüsseltes System.",
    proceedToPayment: "ZUR ZAHLUNG",
    cancel: "Abbrechen",
    collabSubtitle: "Die vollständigste Mindset-Kollaboration aller Zeiten. ANKOR verändert deine Denkweise. NEIR gibt dir die Ausrüstung. KEINE AUSREDEN.",
    clickHere: "<HIER KLICKEN>",
    becomeInsider: "WERDE EIN ANKOR INSIDER",
    insiderDescription: "Erhalte prioritären Zugang zu exklusiven Veröffentlichungen, Sonderangeboten und Inhalten hinter den Kulissen.",
    emailPlaceholder: "Deine E-Mail-Adresse",
    submit: "SENDEN",
    submitted: "GESENDET",
    thankYouMessage: "Danke für deine Anmeldung! Willkommen in der ANKOR Community.",
    allRightsReserved: "ALLE RECHTE VORBEHALTEN.",
  },
  pt: {
    slogan: "ISTO É ANKOR.",
    community: "COMUNIDADE",
    joinDiscord: "JUNTE-SE À COMUNIDADE NO DISCORD",
    content: "ANKOR CONTENT",
    store: "LOJA",
    buy: "COMPRAR",
    productImage: "IMAGEM DO PRODUTO",
    securePayment: "Pagamento seguro processado pelo nosso sistema criptografado.",
    proceedToPayment: "PROSSEGUIR PARA PAGAMENTO",
    cancel: "Cancelar",
    collabSubtitle: "A colaboração de mentalidade mais completa já vista. ANKOR muda sua mentalidade. NEIR dá-lhe o equipamento. SEM DESCULPAS.",
    clickHere: "<CLIQUE AQUI>",
    becomeInsider: "TORNE-SE UM INSIDER DA ANKOR",
    insiderDescription: "Desbloqueie acesso prioritário a lançamentos exclusivos, ofertas especiais e conteúdo dos bastidores.",
    emailPlaceholder: "Seu endereço de email",
    submit: "ENVIAR",
    submitted: "ENVIADO",
    thankYouMessage: "Obrigado por se inscrever! Bem-vindo à comunidade ANKOR.",
    allRightsReserved: "TODOS OS DIREITOS RESERVADOS.",
  },
  it: {
    slogan: "QUESTO È ANKOR.",
    community: "COMUNITÀ",
    joinDiscord: "UNISCITI ALLA COMUNITÀ SU DISCORD",
    content: "ANKOR CONTENT",
    store: "NEGOZIO",
    buy: "ACQUISTA",
    productImage: "IMMAGINE PRODOTTO",
    securePayment: "Pagamento sicuro elaborato dal nostro sistema crittografato.",
    proceedToPayment: "PROCEDI AL PAGAMENTO",
    cancel: "Annulla",
    collabSubtitle: "La collaborazione di mentalità più completa mai vista. ANKOR cambia la tua mentalità. NEIR ti dà l'attrezzatura. NESSUNA SCUSA.",
    clickHere: "<CLICCA QUI>",
    becomeInsider: "DIVENTA UN INSIDER DI ANKOR",
    insiderDescription: "Sblocca l'accesso prioritario a lanci esclusivi, offerte speciali e contenuti dietro le quinte.",
    emailPlaceholder: "Il tuo indirizzo email",
    submit: "INVIA",
    submitted: "INVIATO",
    thankYouMessage: "Grazie per l'iscrizione! Benvenuto nella comunità ANKOR.",
    allRightsReserved: "TUTTI I DIRITTI RISERVATI.",
  },
  ja: {
    slogan: "これがANKORだ。",
    community: "コミュニティ",
    joinDiscord: "DISCORDのコミュニティに参加",
    content: "ANKOR CONTENT",
    store: "ストア",
    buy: "購入",
    productImage: "製品画像",
    securePayment: "暗号化されたシステムで安全に処理されます。",
    proceedToPayment: "支払いへ進む",
    cancel: "キャンセル",
    collabSubtitle: "史上最も完全なマインドセットコラボレーション。ANKORがあなたの考え方を変える。NEIRが装備を提供する。言い訳なし。",
    clickHere: "<ここをクリック>",
    becomeInsider: "ANKOR INSIDERになる",
    insiderDescription: "限定リリース、特別オファー、舞台裏コンテンツへの優先アクセスをアンロック。",
    emailPlaceholder: "メールアドレス",
    submit: "送信",
    submitted: "送信済み",
    thankYouMessage: "ご登録ありがとうございます！ANKORコミュニティへようこそ。",
    allRightsReserved: "全著作権所有。",
  },
  ko: {
    slogan: "이것이 ANKOR다.",
    community: "커뮤니티",
    joinDiscord: "DISCORD 커뮤니티에 참여하세요",
    content: "ANKOR CONTENT",
    store: "스토어",
    buy: "구매",
    productImage: "제품 이미지",
    securePayment: "암호화된 시스템으로 안전하게 처리됩니다.",
    proceedToPayment: "결제 진행",
    cancel: "취소",
    collabSubtitle: "역대 가장 완벽한 마인드셋 콜라보레이션. ANKOR가 당신의 마인드셋을 바꿉니다. NEIR이 장비를 제공합니다. 변명 없음.",
    clickHere: "<여기를 클릭>",
    becomeInsider: "ANKOR INSIDER가 되세요",
    insiderDescription: "독점 출시, 특별 혜택 및 비하인드 콘텐츠에 대한 우선 액세스를 잠금 해제하세요.",
    emailPlaceholder: "이메일 주소",
    submit: "제출",
    submitted: "제출됨",
    thankYouMessage: "구독해 주셔서 감사합니다! ANKOR 커뮤니티에 오신 것을 환영합니다.",
    allRightsReserved: "모든 권리 보유.",
  },
  zh: {
    slogan: "这就是ANKOR。",
    community: "社区",
    joinDiscord: "加入DISCORD社区",
    content: "ANKOR CONTENT",
    store: "商店",
    buy: "购买",
    productImage: "产品图片",
    securePayment: "通过我们的加密系统安全处理付款。",
    proceedToPayment: "前往付款",
    cancel: "取消",
    collabSubtitle: "有史以来最完整的心态合作。ANKOR改变你的心态。NEIR给你装备。没有借口。",
    clickHere: "<点击这里>",
    becomeInsider: "成为ANKOR内部人员",
    insiderDescription: "解锁独家发布、特别优惠和幕后内容的优先访问权。",
    emailPlaceholder: "您的电子邮件地址",
    submit: "提交",
    submitted: "已提交",
    thankYouMessage: "感谢您的订阅！欢迎来到ANKOR社区。",
    allRightsReserved: "保留所有权利。",
  },
  ru: {
    slogan: "ЭТО ANKOR.",
    community: "СООБЩЕСТВО",
    joinDiscord: "ПРИСОЕДИНЯЙТЕСЬ К СООБЩЕСТВУ В DISCORD",
    content: "ANKOR CONTENT",
    store: "МАГАЗИН",
    buy: "КУПИТЬ",
    productImage: "ИЗОБРАЖЕНИЕ ТОВАРА",
    securePayment: "Безопасный платеж через нашу зашифрованную систему.",
    proceedToPayment: "ПЕРЕЙТИ К ОПЛАТЕ",
    cancel: "Отмена",
    collabSubtitle: "Самая полная коллаборация по мышлению. ANKOR меняет ваше мышление. NEIR дает вам снаряжение. БЕЗ ОПРАВДАНИЙ.",
    clickHere: "<НАЖМИТЕ ЗДЕСЬ>",
    becomeInsider: "СТАНЬТЕ ИНСАЙДЕРОМ ANKOR",
    insiderDescription: "Получите приоритетный доступ к эксклюзивным релизам, специальным предложениям и закулисному контенту.",
    emailPlaceholder: "Ваш email адрес",
    submit: "ОТПРАВИТЬ",
    submitted: "ОТПРАВЛЕНО",
    thankYouMessage: "Спасибо за подписку! Добро пожаловать в сообщество ANKOR.",
    allRightsReserved: "ВСЕ ПРАВА ЗАЩИЩЕНЫ.",
  },
  ar: {
    slogan: "هذا هو ANKOR.",
    community: "المجتمع",
    joinDiscord: "انضم إلى المجتمع على DISCORD",
    content: "ANKOR CONTENT",
    store: "المتجر",
    buy: "شراء",
    productImage: "صورة المنتج",
    securePayment: "دفع آمن تتم معالجته بواسطة نظامنا المشفر.",
    proceedToPayment: "المتابعة إلى الدفع",
    cancel: "إلغاء",
    collabSubtitle: "أكثر تعاون عقلي اكتمالاً على الإطلاق. ANKOR يغير عقليتك. NEIR يمنحك المعدات. بدون أعذار.",
    clickHere: "<انقر هنا>",
    becomeInsider: "كن من داخل ANKOR",
    insiderDescription: "افتح الوصول المبكر إلى الإصدارات الحصرية والعروض الخاصة والمحتوى خلف الكواليس.",
    emailPlaceholder: "عنوان بريدك الإلكتروني",
    submit: "إرسال",
    submitted: "تم الإرسال",
    thankYouMessage: "شكراً لاشتراكك! مرحباً بك في مجتمع ANKOR.",
    allRightsReserved: "جميع الحقوق محفوظة.",
  },
}

// Default to English for unsupported languages
const defaultLang = "en"

export function getTranslations(lang: string): Translations {
  // Get base language code (e.g., "en" from "en-US")
  const baseLang = lang.split("-")[0].toLowerCase()
  
  return translations[baseLang] || translations[defaultLang]
}

export function detectBrowserLanguage(): string {
  if (typeof window === "undefined") return defaultLang
  
  const browserLang = navigator.language || (navigator as { userLanguage?: string }).userLanguage || defaultLang
  return browserLang
}
