import type { Language } from '@/types';

type LocalizedText = Record<'en' | 'tr' | 'zh', string>;

export interface MethodologyPreset {
  id: string;
  icon: string;
  shortName: LocalizedText;
  name: LocalizedText;
  tagline: LocalizedText;
  badge: LocalizedText;
  bestFor: LocalizedText;
  structure: string[];
  treePreview: Record<'en' | 'tr' | 'zh', string[]>;
  prompt: LocalizedText;
}

export const CUSTOM_METHODOLOGY_ID = 'custom';

export function buildCustomMethodologyPrompt(
  folders: string[],
  lang: Language
): { name: string; prompt: string } {
  const cleaned = folders.map((f) => f.trim()).filter(Boolean);
  const folderList = cleaned.join(', ');
  return {
    name: lang === 'zh' ? '自定义模板' : lang === 'tr' ? 'Özel Şablon' : 'Custom',
    prompt:
      lang === 'zh'
        ? `请按照以下自定义文件夹模板整理我的书签库：${folderList}。最多保留 2 级目录，并保留书签栏上的日常快捷入口。`
        : lang === 'tr'
          ? `Yer imlerimi şu özel klasör şablonuna göre düzenle: ${folderList}. Maksimum 2 seviye derinliği koru ve günlük çubuk kısayollarına dokunma.`
          : `Reorganize my library using this custom folder template: ${folderList}. Maintain at most 2 levels of hierarchy and keep daily bar launchpins.`,
  };
}

export const METHODOLOGY_PRESETS: MethodologyPreset[] = [
  {
    id: 'para',
    icon: '🎯',
    shortName: {
      tr: 'PARA',
      en: 'PARA Method',
      zh: 'PARA 方法',
    },
    name: {
      tr: 'PARA Metodu',
      en: 'PARA Method',
      zh: 'PARA 方法',
    },
    tagline: {
      tr: 'Eylem ve zaman odaklı 4 temel alan',
      en: 'Action & timeline oriented 4 containers',
      zh: '按行动与时间范围划分的 4 个区域',
    },
    badge: {
      tr: 'Projects • Areas • Resources • Archives',
      en: 'Projects • Areas • Resources • Archives',
      zh: '项目 • 领域 • 资源 • 归档',
    },
    bestFor: {
      tr: 'Aktif proje geliştirenler, indie hackerlar ve geliştiriciler',
      en: 'Makers, indie hackers, and active developers',
      zh: '创作者、独立开发者和活跃开发者',
    },
    structure: ['1_Projects', '2_Areas', '3_Resources', '4_Archives'],
    treePreview: {
      tr: [
        '1_Projects / SaaS Lansman, Müşteri X',
        '2_Areas / Finans, Sağlık, Araçlar',
        '3_Resources / Tasarım, Geliştirme, Yapay Zeka',
        '4_Archives / Eski Referanslar',
      ],
      en: [
        '1_Projects / SaaS Launch, Client Work',
        '2_Areas / Finance, Health, Core Tools',
        '3_Resources / Design, Engineering, AI',
        '4_Archives / Completed & Cold Refs',
      ],
      zh: [
        '1_Projects / SaaS 上线、客户项目',
        '2_Areas / 财务、健康、核心工具',
        '3_Resources / 设计、工程、AI',
        '4_Archives / 已完成与低活跃参考',
      ],
    },
    prompt: {
      tr: 'Yer imlerimi PARA metoduna göre düzenle: 1_Projects (aktif zaman kısıtlı projeler), 2_Areas (sürekli sorumluluklar), 3_Resources (konu/doküman kütüphanesi) ve 4_Archives (tamamlananlar). Yer İmleri Çubuğundaki günlük favicon pinlerini koru.',
      en: 'Reorganize my library strictly using the PARA method: 1_Projects (active finite projects), 2_Areas (ongoing responsibilities), 3_Resources (topics & docs), and 4_Archives (completed/inactive). Preserve daily launchpins on Bookmarks Bar.',
      zh: '请严格使用 PARA 方法整理我的书签库：1_Projects（有明确期限的活跃项目）、2_Areas（需要持续负责的领域）、3_Resources（主题与文档资源）和 4_Archives（已完成或不活跃的内容）。保留书签栏上的日常快捷入口。',
    },
  },
  {
    id: 'frequency',
    icon: '🔥',
    shortName: {
      tr: 'Hot-Warm-Cold',
      en: 'Hot-Warm-Cold',
      zh: '热–温–冷',
    },
    name: {
      tr: 'Hot-Warm-Cold (Frekans)',
      en: 'Hot-Warm-Cold (Frequency)',
      zh: '热–温–冷（按使用频率）',
    },
    tagline: {
      tr: 'Erişim hızına ve tıklama sıklığına göre katmanlar',
      en: 'Layered by access velocity & visit frequency',
      zh: '按访问速度和点击频率分层',
    },
    badge: {
      tr: 'Günlük • Haftalık • Aylık • Arşiv',
      en: 'Daily • Weekly • Monthly • Cold',
      zh: '每日 • 每周 • 每月 • 冷存档',
    },
    bestFor: {
      tr: 'Hız ve kas hafızasını her şeyin önünde tutan pratik kullanıcılar',
      en: 'Speed and muscle-memory focused power users',
      zh: '重视速度和操作习惯的高频用户',
    },
    structure: ['🔥 Daily (Bar)', '⚡ Weekly Tools', '📅 Monthly Ref', '🧊 Cold Storage'],
    treePreview: {
      tr: [
        '🔥 Daily (Çubuk Pinleri) / Gmail, GitHub, Figma',
        '⚡ Weekly Tools / Analitik, Dağıtım, AI Araçları',
        '📅 Monthly Reference / Faturalama, Resmi İşler',
        '🧊 Cold Storage / Nadir Bakılan Okumalar',
      ],
      en: [
        '🔥 Daily (Bar Pins) / Mail, GitHub, Figma',
        '⚡ Weekly Tools / Analytics, Deploy, AI',
        '📅 Monthly Reference / Billing, Admin Panels',
        '🧊 Cold Storage / Deep Archives',
      ],
      zh: [
        '🔥 Daily（书签栏固定项） / 邮箱、GitHub、Figma',
        '⚡ Weekly Tools / 分析、部署、AI',
        '📅 Monthly Reference / 账单、管理面板',
        '🧊 Cold Storage / 低频深度资料',
      ],
    },
    prompt: {
      tr: 'Yer imlerimi kullanım frekansına göre katmanlara ayır: Yer İmleri Çubuğunda günlük araçları sadece favicon olarak koru, ⚡ Weekly (sık kullanılan web araçları), 📅 Monthly (paneller, fatura, referans) ve 🧊 Cold Storage (nadir bakılan arşivler) olarak sınıflandır.',
      en: 'Organize bookmarks by access velocity: Keep daily tools as icon-only launchpins on the left of Bookmarks Bar, ⚡ Weekly (frequent tools), 📅 Monthly (infrequent/admin/billing), and 🧊 Cold Storage (rare references).',
      zh: '请按访问频率整理书签：将日常工具仅以图标形式固定在书签栏左侧，再分为 ⚡ 每周使用（常用工具）、📅 每月查阅（低频管理、账单、参考资料）和 🧊 冷存档（很少查看的资料）。',
    },
  },
  {
    id: 'johnny',
    icon: '🔟',
    shortName: {
      tr: 'Johnny.Decimal',
      en: 'Johnny.Decimal',
      zh: 'Johnny.Decimal',
    },
    name: {
      tr: 'Johnny.Decimal (Numaralı)',
      en: 'Johnny.Decimal (Numbered)',
      zh: 'Johnny.Decimal（编号体系）',
    },
    tagline: {
      tr: 'Maksimum 2 seviyeli kesin mühendislik sistemi',
      en: 'Strict 2-level numbered engineering index',
      zh: '严格限制两层深度的编号索引',
    },
    badge: {
      tr: '10-19 • 20-29 • 30-39',
      en: '10-19 • 20-29 • 30-39',
      zh: '10-19 • 20-29 • 30-39',
    },
    bestFor: {
      tr: 'Kaostan nefret eden ve her şeyin net indeksi olmasını isteyenler',
      en: 'Engineers who want a definitive address for everything',
      zh: '希望每个条目都有明确编号和位置的用户',
    },
    structure: ['10-19 Development', '20-29 Design & UI', '30-39 Life & Finance', '40-49 Archives'],
    treePreview: {
      tr: [
        '10-19 Geliştirme / 11 Frontend, 12 Backend',
        '20-29 Tasarım & UI / 21 Renkler, 22 İkonlar',
        '30-39 Yaşam & Finans / 31 Banka, 32 Seyahat',
      ],
      en: [
        '10-19 Development / 11 Frontend, 12 Backend',
        '20-29 Design & UI / 21 Tokens, 22 Icons',
        '30-39 Life & Finance / 31 Banking, 32 Travel',
      ],
      zh: [
        '10-19 开发 / 11 前端、12 后端',
        '20-29 设计与 UI / 21 设计令牌、22 图标',
        '30-39 生活与财务 / 31 银行、32 旅行',
      ],
    },
    prompt: {
      tr: 'Johnny.Decimal sistemine göre düzenle: 5-8 ana alan (10-19 Geliştirme, 20-29 Tasarım, 30-39 Yaşam & Finans vb.). Asla 2 seviyeden fazla derinlik oluşturma, düzenli ve sayısal bir taksonomi kur.',
      en: 'Organize using the Johnny.Decimal system: 5-8 primary areas numbered 10-19, 20-29, 30-39 etc., with a strict 2-level depth limit for clean engineering structure.',
      zh: '请使用 Johnny.Decimal 体系整理：建立 5–8 个主区域，分别编号为 10-19、20-29、30-39 等，并严格限制为两层结构。',
    },
  },
  {
    id: 'verb',
    icon: '⚡',
    shortName: {
      tr: 'Fiil Odaklı',
      en: 'Verb-Based',
      zh: '动词分类',
    },
    name: {
      tr: 'Fiil / Aksiyon Odaklı',
      en: 'Verb-Based (Action)',
      zh: '按动词与行动分类',
    },
    tagline: {
      tr: 'İsimler yerine fiillerle eyleme dönüştürme',
      en: 'Action verbs instead of passive nouns',
      zh: '用行动动词代替静态名词',
    },
    badge: {
      tr: 'Üret • Oku • Öğren • Satın Al',
      en: 'Build • Read • Learn • Buy',
      zh: '构建 • 阅读 • 学习 • 购买',
    },
    bestFor: {
      tr: 'Tüketim ile üretimi birbirinden ayırmak isteyenler',
      en: 'Users wanting clear boundaries between consuming & building',
      zh: '希望区分内容消费与动手创造的用户',
    },
    structure: ['🛠️ Build', '📖 Read', '🎓 Learn', '🛒 Buy'],
    treePreview: {
      tr: [
        '🛠️ Üret / API Dokümanları, Geliştirici Araçları',
        '📖 Oku / Bloglar, Makaleler, Bültenler',
        '🎓 Öğren / Kurslar, Rehberler',
      ],
      en: [
        '🛠️ Build / DevTools, Sandboxes, APIs',
        '📖 Read / Essays, Research, Newsletters',
        '🎓 Learn / Courses, Tutorials, Docs',
      ],
      zh: [
        '🛠️ 构建 / 开发工具、沙盒、API',
        '📖 阅读 / 文章、研究、邮件通讯',
        '🎓 学习 / 课程、教程、文档',
      ],
    },
    prompt: {
      tr: 'Klasörlerimi fiil odaklı (verb-based) eylemlere göre düzenle: 🛠️ Üret (araçlar, kod, sandbox), 📖 Oku (makaleler, dokümantasyon), 🎓 Öğren (kurslar, rehberler), 🛒 Satın Al (istek listesi, ürünler).',
      en: 'Organize into verb-based action containers: 🛠️ Build (dev tools & utilities), 📖 Read (articles & docs), 🎓 Learn (courses & guides), 🛒 Buy (wishlist & products).',
      zh: '请按行动动词整理到不同容器：🛠️ 构建（开发工具与实用程序）、📖 阅读（文章与文档）、🎓 学习（课程与指南）、🛒 购买（愿望清单与商品）。',
    },
  },
  {
    id: 'persona',
    icon: '💼',
    shortName: {
      tr: 'Rol & Persona',
      en: 'Role & Persona',
      zh: '角色与身份',
    },
    name: {
      tr: 'Rol & Persona (Şapka)',
      en: 'Role & Persona (Context)',
      zh: '角色与身份（按场景）',
    },
    tagline: {
      tr: 'İş, yan projeler ve yaşam modlarını izole etme',
      en: 'Isolate work, indie projects, and personal life',
      zh: '区分工作、个人项目和生活场景',
    },
    badge: {
      tr: 'İş • Indie • Yaşam • Hobiler',
      en: 'Work • Indie • Life • Hobbies',
      zh: '工作 • 独立项目 • 生活 • 爱好',
    },
    bestFor: {
      tr: 'İş-yaşam dengesini korumak ve kimlikleri ayırmak isteyenler',
      en: 'Users balancing multiple roles, clients, and hobbies',
      zh: '需要兼顾多种角色、客户和爱好的用户',
    },
    structure: ['👨‍💻 Work & Dev', '🚀 Indie Projects', '🏠 Life & Home', '🎨 Hobbies'],
    treePreview: {
      tr: [
        '👨‍💻 İş & Kariyer / Ekip, Cloud, Doküman',
        '🚀 Yan Projeler / Pazarlama, Ödeme, UI',
        '🏠 Ev & Yaşam / Alışveriş, Seyahat',
      ],
      en: [
        '👨‍💻 Work & Engineering / Team, Cloud, Specs',
        '🚀 Indie Projects / Launch, Billing, Growth',
        '🏠 Life & Home / Finance, Travel, Health',
      ],
      zh: [
        '👨‍💻 工作与工程 / 团队、云服务、规格文档',
        '🚀 独立项目 / 发布、计费、增长',
        '🏠 生活与家庭 / 财务、旅行、健康',
      ],
    },
    prompt: {
      tr: 'Yer imlerimi yaşam rolleri ve şapkalarıma göre ayır: 👨‍💻 İş & Kariyer, 🚀 Yan Projeler (Indie), 🏠 Ev & Finans, 🎨 Kişisel Hobiler. Maksimum 2 derinlik seviyesini aşma.',
      en: 'Group bookmarks by life roles & contexts: 👨‍💻 Work & Engineering, 🚀 Side Projects, 🏠 Life & Finance, 🎨 Personal & Hobbies. Maintain a shallow hierarchy.',
      zh: '请按生活角色与场景分组：👨‍💻 工作与工程、🚀 个人项目、🏠 生活与财务、🎨 个人兴趣与爱好。保持较浅的层级。',
    },
  },
  {
    id: 'shallow_dewey',
    icon: '🏛️',
    shortName: {
      tr: 'Sığ Taksonomi',
      en: 'Shallow Taxonomy',
      zh: '浅层分类',
    },
    name: {
      tr: '2 Seviyeli Sığ Taksonomi',
      en: 'Shallow Taxonomy (Dewey)',
      zh: '两层浅层分类（杜威式）',
    },
    tagline: {
      tr: '5-8 geniş kategori ve maksimum 1 alt klasör',
      en: '5-8 broad categories and max 1 subfolder level',
      zh: '5–8 个宽泛分类，最多 1 级子文件夹',
    },
    badge: {
      tr: 'Sığ Ağaç • Sıfır Mezarlık',
      en: 'Shallow Tree • Zero Graveyard',
      zh: '浅层目录树 • 不留深层"坟墓"',
    },
    bestFor: {
      tr: 'Kütüphaneyi temiz, dengeli ve derinlik karmaşasından uzak tutmak isteyenler',
      en: 'Anyone wanting clean, discoverable topic reference hubs',
      zh: '希望书签库整洁、易浏览且层级不过深的用户',
    },
    structure: ['💻 Development', '🎨 Design', '📈 Finance', '📚 Reading', '🛠️ Utilities'],
    treePreview: {
      tr: [
        '💻 Development / Web, AI, CLI',
        '🎨 Design / Sistemler, Tipografi',
        '📈 Finance / Piyasalar, Araçlar',
      ],
      en: [
        '💻 Development / Web, AI, CLI',
        '🎨 Design / Systems, Typography',
        '📈 Finance / Markets, Calculators',
      ],
      zh: ['💻 开发 / Web、AI、CLI', '🎨 设计 / 设计系统、字体排印', '📈 财务 / 市场、计算工具'],
    },
    prompt: {
      tr: 'Bilişsel sınır kuralına uyarak kütüphanemi 5-8 geniş ana kategoriye ve en fazla 1 alt klasör derinliğine sahip sığ bir taksonomiyle düzenle. Derin klasör mezarlıkları yaratma.',
      en: 'Reorganize library adhering to the 2-level shallow tree rule: 5-8 broad master categories and at most 1 level of subfolders. Avoid deep folder graveyards.',
      zh: '请遵循两层浅层目录规则整理书签库：设置 5–8 个宽泛的主分类，子文件夹最多一层，避免形成过深且难以维护的文件夹层级。',
    },
  },
];
