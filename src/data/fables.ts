/**
 * fables.ts — Division VI「陆 · 认知寓言」数据层
 * ---------------------------------------------------------------------------
 * 原创认知寓言：每期以一个本站关注的认知主题为主线，用一个原创故事承载一个
 * 认知概念；故事与批注均为 Rayman 原创，和 Division V 的「原文逐字摘录 +
 * 本站结构化整理」严格区分。
 *
 * 新增一期时：追加 Fable 对象即可，slug 同时用于 /fables/<slug>/ 路由。
 */
export interface FableNote {
  zh: string;
  en: string;
}

export interface FableMapping {
  imageZh: string;
  imageEn: string;
  conceptZh: string;
  conceptEn: string;
}

export interface Fable {
  slug: string;
  num: number;
  date: string;
  title: string;
  titleEn: string;
  kicker: string;
  kickerEn: string;
  subtitle: string;
  subtitleEn: string;
  seal: string;
  sealEn: string;
  verticalTitle: string;
  verticalTitleEn: string;
  obiZh: string;
  obiEn: string;
  /** 选题主线：本项目长期关注的认知领域，用于归档与后续筛选。 */
  theme: string;
  themeEn: string;
  /** 六大关注领域之一或多个，用于选题地图与后续筛选。 */
  field: string;
  fieldEn: string;
  /** 站在「我」的位置，这一期处理的核心追问。 */
  questionZh: string;
  questionEn: string;
  paragraphs: FableNote[];
  epiphany: FableNote;
  notes: { zh: string; en: string }[];
  mappings: FableMapping[];
  deepDive: { zh: string; en: string }[];
  axiomKeys: string[];
  readingLinks: { href: string; zh: string; en: string }[];
}

export const fables: Fable[] = [
  {
    slug: 'tailors-ledger',
    num: 1,
    date: '2026-12-06',
    title: '老裁缝的账本',
    titleEn: 'The Old Tailor’s Ledger',
    kicker: '案头随笔 · 寓言一则',
    kickerEn: 'DESK NOTES · A FABLE',
    subtitle: '—— 一则关于「记得太牢」的故事',
    subtitleEn: '— A story about remembering too well',
    seal: '悟',
    sealEn: 'AHA',
    verticalTitle: '羅裁縫的賬本',
    verticalTitleEn: 'THE TAILOR’S LEDGER',
    obiZh: '记得太细，也是一种遗忘。',
    obiEn: 'To remember every detail is also a form of forgetting.',
    theme: '清醒 vs 自动化 · 模型自洽 vs 现实有效 · 学习与遗忘',
    themeEn: 'Agency vs automation · Coherence vs validity · Learning and forgetting',
    field: 'AI 部署 · AI Agent',
    fieldEn: 'AI deployment · AI agents',
    questionZh: '当我把例外记得越来越牢，我有没有把规律弄丢？',
    questionEn: 'As I remember exceptions ever more faithfully, have I lost the pattern?',
    paragraphs: [
      {
        zh: '山城里有位罗裁缝，手艺是祖上三代传下来的。他店里最值钱的不是剪刀，是一册皮封账本，厚得能当枕头。城里人打趣说，那账本比城墙还厚，罗裁缝比账本还老。',
        en: 'In a hillside town lived a tailor named Luo, whose craft had passed down three generations. The most valuable thing in his shop was not the shears but a leather-bound ledger, thick enough to use as a pillow. People joked that the ledger was thicker than the city wall, and the tailor older than the ledger.',
      },
      {
        zh: '每来一位客人，罗裁缝都不急着下剪。他先量肩宽、袖长、腰身，再翻开账本，把零碎也一笔一笔写进去：今日天晴，客人左脚略疼，说话时习惯偏头三分，腰间新挂了一把铜钥匙。',
        en: 'With every customer, Luo did not hurry to cut. He measured shoulders, sleeves and waist, then opened the ledger and wrote down the fragments one by one: fair weather today, a slight pain in the left foot, a habit of tilting the head three degrees while speaking, a new brass key at the waist.',
      },
      {
        zh: '衣裳做完，客人穿上一照镜子——分毫不差，像是从身上长出来的。于是城里的说法越传越神：罗裁缝的针线通着神仙，连你昨日梦见什么，他都缝得进去。',
        en: 'When the clothes were finished and the customer looked in the mirror, the fit was exact, as if the garment had grown from the body. The stories spread: Luo’s needle reached the gods; he could stitch even what you had dreamed the night before.',
      },
      {
        zh: '罗裁缝听了，越发把账本记得细。后来连客人进门时的脚步声、端茶时杯沿留下的指纹，都要描上一笔。账本又添了三册，他做衣却越来越慢，差错一日比一日少。',
        en: 'Flattered, Luo recorded still more: the sound of footsteps at the door, the fingerprint left on a teacup’s rim. Three more volumes were added. He worked more slowly each year, and made fewer mistakes.',
      },
      {
        zh: '那年秋天，邻城来了个生客。罗裁缝翻遍四册账本，找不到一个一模一样的人。他挑了最像的一页，照着那袖子的偏斜下剪。衣裳交出去，肩线歪了三寸——因为那一页的主人，来时正偏着头。生客摇摇头，走了。',
        en: 'That autumn a stranger came from the next town. Luo searched all four volumes and found no exact match. He chose the closest page and cut according to its slanted sleeve. The shoulder line came out three inches wrong — because that page’s owner had arrived with his head tilted. The stranger shook his head and left.',
      },
      {
        zh: '罗裁缝的女儿阿素，跟着父亲学了三年。那天她把四册账本摊在院里晒，风一页页翻过去。她忽然发现：一千多页里，肩与袖的比例总在某一个数附近打转；而那些「左脚疼」「铜钥匙」「偏头三分」，像雨后檐下的水珠，看着多，其实一颗也留不住。',
        en: 'His daughter Asu had studied with him for three years. One day she spread the four volumes in the courtyard to dry, and the wind turned the pages. She saw that across a thousand pages, the ratio of shoulder to sleeve circled one number. The details — the sore foot, the brass key, the tilted head — were like raindrops under the eaves: many, but none that could be kept.',
      },
      {
        zh: '她收起账本，只留下一张纸。纸上没有姓名，没有天气，没有钥匙，只有几行数字：肩宽几何，袖长几何，腰身几何——写的是「大多数人」。',
        en: 'She put the ledgers away and kept one sheet. No names, no weather, no keys — only a few lines of numbers: so much for the shoulder, so much for the sleeve, so much for the waist. It described “most people.”',
      },
      {
        zh: '从此生客进门，阿素量三处，下剪不差。罗裁缝起初不服，后来盯着那张纸看了很久，忽然长叹一声：他把「这一次」记得太牢，反倒忘了「每一次」。',
        en: 'From then on, when a stranger came in, Asu measured three places and cut without error. Luo resisted at first; then he stared at the sheet for a long time and sighed. He had remembered “this one” too well, and forgotten “every one.”',
      },
    ],
    epiphany: {
      zh: '原来，记得太细，也是一种遗忘。',
      en: 'To remember too finely is also a kind of forgetting.',
    },
    notes: [
      {
        zh: '这个故事讲的是统计学与机器学习里的**过拟合（Overfitting）**：一个模型在训练数据上表现得过分好，好到把数据里的**偶然噪声**也当成了规律背下来。结果一遇到没见过的新数据，就露了馅。',
        en: 'The story is about **overfitting** in statistics and machine learning: a model performs so well on training data that it memorises **accidental noise** as if it were law. On unseen data, the flaw shows.',
      },
      {
        zh: '判断一个模型好不好，不看它对「老客人」复述得多准，而看它对「生客」预判得准不准——这叫**泛化能力**。罗裁缝输就输在：他把训练集背成了剧本，却没学会这门手艺的语法。',
        en: 'A model is judged not by how accurately it repeats old customers but by how well it predicts a new one — its **generalisation**. Luo failed because he memorised the training set as a script without learning the grammar of the craft.',
      },
    ],
    mappings: [
      { imageZh: '罗裁缝的四册厚账本，连指纹脚步都记', imageEn: 'Four thick ledgers recording even fingerprints and footsteps', conceptZh: '参数过多、容量过大的模型；记住了训练样本的细节', conceptEn: 'An over-capacious model that memorises training details' },
      { imageZh: '老客人穿衣「分毫不差」', imageEn: 'Old customers’ clothes fit to the fraction of an inch', conceptZh: '训练集上的误差极低，甚至接近零', conceptEn: 'Very low training error, sometimes close to zero' },
      { imageZh: '偏头三分、左脚疼、腰间铜钥匙', imageEn: 'The tilted head, the sore foot, the brass key', conceptZh: '噪声：与真正规律无关的偶然特征', conceptEn: 'Noise: accidental features unrelated to the pattern' },
      { imageZh: '邻城来的生客', imageEn: 'The stranger from the next town', conceptZh: '测试集 / 从未见过的新数据', conceptEn: 'A test set / data never seen before' },
      { imageZh: '衣裳肩线歪了三寸', imageEn: 'A shoulder line three inches off', conceptZh: '泛化失败：在新数据上预测误差变大', conceptEn: 'Generalisation failure: prediction error grows on new data' },
      { imageZh: '阿素留下的一张纸', imageEn: 'The single sheet Asu kept', conceptZh: '更简单的模型、正则化——抓住潜在规律而非个案', conceptEn: 'A simpler, regularised model that captures the latent pattern' },
      { imageZh: '一千页里徘徊的肩袖比例', imageEn: 'The shoulder–sleeve ratio circling across a thousand pages', conceptZh: '数据背后真正稳定的分布 / 潜在函数', conceptEn: 'The stable distribution / latent function beneath the data' },
      { imageZh: '「把这一次记得太牢，忘了每一次」', imageEn: '“Remembering this one too well, and forgetting every one”', conceptZh: '过拟合的本质：拟合了噪声，损失了一般性', conceptEn: 'The essence of overfitting: fitting noise, losing generality' },
    ],
    deepDive: [
      {
        zh: '过拟合的根源常是**偏差—方差权衡**：模型太复杂，方差就高——换一批客人，结论跟着晃；模型太简单，偏差就高——连老客人的合身都做不到。阿素那张纸，是在两者之间找平衡。',
        en: 'Overfitting often begins with the **bias–variance trade-off**: too complex a model has high variance — change the customers and the conclusion wobbles; too simple a model has high bias — it cannot even fit the old customers. Asu’s sheet seeks the balance.',
      },
      {
        zh: '实践中防止过拟合，好比让裁缝交衣服前，先拿几件没见过的身形试剪（**交叉验证**）；或给账本立规矩，不许记得太琐碎（**正则化**）；再多收些客人，让偶然细节在人海里自己露馅（**增加数据**）。',
        en: 'To prevent overfitting, let the tailor try a few unseen shapes before delivery (**cross-validation**), set rules against over-detailed ledgers (**regularisation**), or take on more customers so accidental details expose themselves in the crowd (**more data**).',
      },
      {
        zh: '罗裁缝最后那声叹，其实就是每个建模者都要记住的一句话：**记住例外，是为了更好地看见规律；若只记得例外，便既丢了规律，也误了例外。**',
        en: 'Luo’s last sigh is a line every modeler should keep: **Remember exceptions in order to see the pattern better; if you remember only exceptions, you lose both the pattern and the exceptions.**',
      },
    ],
    axiomKeys: ['awake-vs-auto', 'coherence-vs-valid', 'education-order'],
    readingLinks: [
      { href: '/cognition/', zh: '回到贰 · 思想认知：结构与关系的尺度', en: 'Return to II · Cognition: scale of structure and relation' },
      { href: '/atlas/', zh: '回到肆 · 交叉图谱：清醒 vs 自动化', en: 'Return to IV · Cross Atlas: agency vs automation' },
      { href: '/reflections/', zh: '对照伍 · 省思录：理解即压缩，学习即遗忘', en: 'Compare V · Reflections: understanding is compression, learning is forgetting' },
    ],
  },
];

/** 六大长期关注领域：每期至少落其一，避免为日更而散焦。 */
export const fableFields = [
  { key: 'ai-deployment', zh: 'AI 部署', en: 'AI deployment' },
  { key: 'ai-agent', zh: 'AI Agent', en: 'AI agents' },
  { key: 'semiconductor-materials', zh: '半导体材料创新应用', en: 'Semiconductor materials & applications' },
  { key: 'value-investing', zh: '价值投资', en: 'Value investing' },
  { key: 'philosophy', zh: '哲学思考', en: 'Philosophical thinking' },
  { key: 'world-history', zh: '世界历史', en: 'World history' },
] as const;

export const fableBySlug = new Map(fables.map((f) => [f.slug, f]));
export const latestFable = fables[0];
