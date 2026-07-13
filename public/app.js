const scripts = [
  {
    id: 1,
    title: "البروكرز",
    description: "تحذير من الحجز مع أشخاص مجهولي المصدر من دون تفويض أو شركة مرخصة تحفظ حق العميل.",
    types: ["تحذيري", "شركات وحجز"],
    script: `لو بتفكر تحج،او تقدم على عمرة فخلي بالك من اكبر نصباية ممكن  تتعرضلها .
للاسف ناس كتير بتحجز مع اشخاص مجهولة المصدر 
وبعد الدفع تكتشف إن العقد مش باسمه،
ومفيش شركة واضحة ترجع لها لو حصلت مشكلة.
المشكلة الحقيقية إنك تتعامل مع شخص من غير تفويض رسمي، ومن غير شركة مرخصة تكون مسؤولة عن حقك لو حصلت أي مشكلة
قبل ما تدفع، اطلب اسم الشركة، رقم الترخيص، عقد رسمي باسمها، وإيصال يثبت إن فلوسك وصلت للجهة المسؤولة.
متخليش الثقة في شخص تضيع حقك.
لو مهتم تعرف أكتر عن الحج والعمرة، متنساش تتابعنا.`
  },
  {
    id: 2,
    title: "شركة موثوقة",
    description: "شرح عملي لطريقة التأكد من ترخيص شركة السياحة ومطابقة بياناتها الرسمية مع العقد والإيصال.",
    types: ["تعليمي", "شركات وحجز"],
    script: `لو ناوي تقدم علي العمرة السنادي
فأوعا تدفع جنيه قبل متتأكد ان الشركة مرخصة
أول حاجة لازم تعملها هي
إنك تطلب الاسم القانوني للشركة ورقم الترخيص،
وبعدها تبحث عنها في دليل شركات السياحة الرسمي.
هنفتح سيرش جوجل ونبحث عن
دليل شركات السياحة الرسمي بالشكل ده 
ثم نختار طريقة البحث وعلى سبيل المثال شركة جافلين للسياحة
زي ما ظاهر قدامك، هنلاقي بياناتها الرسمية ورقم الترخيص والعنوان المسجل.
بعدها طابق البيانات دي مع العقد والإيصال قبل ما تدفع أي مبلغ.
الخطوة دي مش هتاخد منك دقيقة، لكنها ممكن تحمي تحويشة سنين.
لو مهتم تعرف أكتر عن الحج والعمرة، متنساش تتابعنا.`
  },
  {
    id: 3,
    title: "66شركة",
    description: "توعية المعتمرين بمخالفات تغيير الفنادق والمواعيد والبرامج، وأهمية توثيق تفاصيل الرحلة في العقد.",
    types: ["أخبار", "تحذيري"],
    script: `66 شركة عمرة اتعاقبت… والسبب ممكن يحصل معاك. 
ومن أبرز المخالفات إن مواعيد السفر أو الفنادق المتفق عليها اتغيرت من غير ما المعتمرين يعرفوا.
علشان كده متختارش أي شركة لمجرد إن سعرها أقل.
قبل ما تدفع، اتأكد من الشركة وهل هي معتمدة ولا لا 
وكمان اتأكد من اسم الفندق، موعد السفر، ونوع البرنامج مكتوبين بوضوح في العقد، واحتفظ بنسخة من كل الاتفاقات.
ولو حصل أي تعديل، لازم تعرفه وتوافق عليه قبل التنفيذ.
اختيار الشركة الصح مش رفاهية… ده اللي بيحفظ حقك وراحتك.
لو مهتم تعرف أكتر عن الحج والعمرة، متنساش تتابعنا.`
  },
  {
    id: 4,
    title: "5دقايق من الحرم",
    description: "توضيح كيفية معرفة المسافة الحقيقية بين الفندق والحرم وعدم الاعتماد على العبارات التسويقية.",
    types: ["تعليمي", "الإقامة"],
    script: `لو الشركة قالتلك الفندق خمس دقايق من الحرم، متصدقش الجملة دي
 قبل ما تسأل: خمس دقايق مشي ولا بالعربية؟
لأن في فنادق بتكون فعلًا داخل مكة، لكن الوصول منها للحرم محتاج باص، وانتظار، 
وزحمة ممكن تضيع عليك وقت ومجهود كبير كل يوم.
قبل ما تحجز، اطلب اسم الفندق واللوكيشن، وافتحه على الخريطة، وشوف المسافة الفعلية، وطريق المشي،
 وهل المواصلات متاحة طول اليوم ولا في مواعيد محددة.
متختارش الفندق من الصور… اختاره من موقعه الحقيقي.
لو مهتم تعرف أكتر عن الحج والعمرة، متنساش تتابعنا.`
  },
  {
    id: 5,
    title: "سعر اضافي",
    description: "تحذير من اختيار البرنامج بالسعر فقط من دون معرفة الخدمات والمصاريف غير المشمولة.",
    types: ["تحذيري", "الأسعار"],
    script: `في الحج او العمرة ممكن تحجز أرخص برنامج…
لكن بعد السفر تكتشف إنك دفعت أكتر من أغلى برنامج 
بسبب غلطة واحدة بس ..!

ناس كتير بتختار برنامج الحج على أساس السعر، وبعد الحجز تكتشف إن المواصلات، بعض الوجبات، أو خدمات تانية مش داخلة في المبلغ اللي دفعته .
وساعتها بتبدأ تدفع مصاريف إضافية إنت مكنتش عامل حسابك عليها.
فعلشان كده، قبل ما تحجز اي برنامج لازم تطلب من الشركة قائمة مكتوبة بكل الخدمات المشمولة وغير المشمولة، واسأل عن أي مبلغ ممكن يتدفع بعد السفر.
متقارنش بين البرامج بالسعر المكتوب بس… قارن بالتكلفة النهائية والخدمة اللي هتتقدملك .
لو مهتم تعرف أكتر عن الحج والعمرة، متنساش تتابعنا.`
  },
  {
    id: 6,
    title: "VIP",
    description: "توضيح المعايير الحقيقية التي يجب تقييم برنامج VIP على أساسها قبل دفع فرق السعر.",
    types: ["توعوي", "البرامج"],
    script: `قبل ما تدفع فرق سعر كبير، اعرف كلمة VIP بتقدملك إيه فعلًا

ناس كتير بتشوف كلمة VIP، فتفتكر تلقائيًا إن الفندق أقرب، والمواصلات أسرع، والخدمة أفضل.
لكن الحقيقة إن كلمة VIP لوحدها مش معيارتقدر تقيس بيه ، وممكن تدفع فرق سعر كبير من غير ما تاخد فرق حقيقي في الخدمة.
قبل ما تحجز، اسأل عن اسم الفندق وموقعه، مستوى المخيم، عدد الأفراد في الغرفة، نظام المواصلات، والخدمات المتوفرة وقت الطوارئ.واي اللي يميزه عن الحجز العادي 
متشتريش اسم البرنامج… اشتري التفاصيل المكتوبة في العقد.
لو مهتم تعرف أكتر عن الحج والعمرة، متنساش تتابعنا.`
  },
  {
    id: 7,
    title: "مشرف الرحلة",
    description: "أهم الأسئلة التي تكشف استعداد مشرف الرحلة للتعامل مع الضياع والطوارئ ومشكلات التواصل.",
    types: ["نصائح", "تنظيم الرحلة"],
    script: `دول أهم 3 أسئلة لازم تسألهم لمشرف رحلتك في الحج او العمرة 
أول سؤال: لو حد ضاع عن المجموعة، إيه الخطة اللي هتتصرفوا بيها؟
تاني سؤال: نقطة التجمع هتكون فين، وهل كل فرد هيكون معاه بيانات الفندق وأرقام المشرفين؟
وتالت سؤال: هنتواصل معاكم إزاي لو الشبكة ضعفت أو الموبايل فصل؟
لو المشرف معندوش إجابات واضحة، فدي علامة إن مفيش خطة حقيقية وقت الطوارئ.
لأن المشرف المحترف مش بس بينظم التحركات، ده الشخص اللي هتحتاجه وقت المشكلة.
لو مهتم تعرف أكتر عن الحج والعمرة، متنساش تتابعنا.`
  },
  {
    id: 8,
    title: "اهم الاماكن",
    description: "تعريف بأبرز الأماكن التي يمكن زيارتها في مكة والمدينة مع تنظيم الوقت والطاقة.",
    types: ["معلوماتي", "زيارات"],
    script: `لو رايح عمرة فدول اهم الاماك اللي لازم تزوها سواء في مكة او المدينة 
في مكة، طبعًا البداية من المسجد الحرام والكعبة، وبعدها تقدر تزور جبل النور وغار حراء، وجبل ثور، وتشوف الأماكن المرتبطة بأحداث مهمة من السيرة.
وفي المدينة، متفوتش المسجد النبوي، ومسجد قباء، وجبل أحد، والبقيع.
بس متخليش الزيارات تتحول لجري وتعب طول اليوم.
رتبها مع مشرف الرحلة، وخلي لكل مكان وقته، علشان تستفيد من الزيارة من غير ما تضيع طاقتك أو وقت عبادتك.
لو مهتم تعرف أكتر عن الحج والعمرة، متنساش تتابعنا.`
  },
  {
    id: 9,
    title: "الفرق بين الحج والعمرة",
    description: "شرح مبسط لاختلاف التوقيت والمناسك والأماكن بين الحج والعمرة.",
    types: ["معلوماتي", "مناسك"],
    script: `اي الفرق بين الحج والعمرة وهل المناسك بتختلف بينهم ؟
العمرة تقدر تعملها في أوقات مختلفة من السنة، وبتبدأ بالإحرام، وبعدها الطواف والسعي، ثم الحلق أو التقصير.
أما الحج فبيكون في أيام محددة من شهر ذي الحجة، والحاج بيتنقل بين مكة ومنى وعرفات ومزدلفة، ويرمي الجمرات ويكمل باقي المناسك.
وأهم فرق إن الوقوف بعرفة ركن أساسي في الحج، ومن غيره الحج لا يصح.
يعني العمرة مناسكها أبسط ووقتها أوسع، أما الحج فرحلة كاملة مرتبطة بأيام وأماكن محددة.
لو مهتم تعرف أكتر عن الحج والعمرة، متنساش تتابعنا.`
  },
  {
    id: 10,
    title: "مستعجل وعايز يعمل كل حاجة",
    description: "التحذير من أداء المناسك فور الوصول رغم إرهاق السفر، وأهمية توزيع الطاقة خلال الرحلة.",
    types: ["نصائح", "أخطاء شائعة"],
    script: `أكبر غلطة بيعملها ناس كتير في العمرة، إنهم يحاولوا يخلصوا كل حاجة أول ما يوصلوا.
بعد سفر طويل، وجسم مرهق… 
ناس كتيرة للاسف بتكون عايزه تعمل كل حاجة في نفس اليوم 
والنتيجة إنه يتعب من أول يوم، ومتبقاش عنده طاقة يكمل باقي الرحلة بنفس التركيز.
لو وصلت مرهق، ارتاح الأول، وكل حاجة خفيفة، وبعدها ابدأ عمرتك وإنت قادر تعيش كل لحظة فيها.
ادي لكل مرحلة وقتها… لأن العمرة عبادة مش سباق لانك رايح تقابل الكريم ومحتاج تكون بقلب هادئ.
لو مهتم تعرف أكتر عن الحج والعمرة، متنساش تتابعنا.`
  },
  {
    id: 11,
    title: "افضل وقت",
    description: "توضيح أفضل مواسم العمرة والأوقات الأنسب خلال اليوم لأداء الطواف والسعي براحة أكبر.",
    types: ["معلوماتي", "توقيت العمرة"],
    script: `لو بتسأل عن أفضل وقت تعمل فيه عمرة، فالإجابة بتختلف حسب هدفك.
من ناحية الفضل، ناس كتير بتختار شهر رمضان، لأن النبي صلى الله عليه وسلم قال: «عمرة في رمضان تعدل حجة».
لكن لازم تعرف إن رمضان من أكتر المواسم زحمة.
ولو بتدور على راحة أكتر، اختار وقت بعيد عن الإجازات والمواسم.

اما لو بالنسبة لافضل وقت تقضي فيه المناسك والطواف 
آخر الليل أو بعد الفجر بيكونوا غالبًا أهدى نسبيًا للطواف والسعي.
اختار الوقت اللي يخلي قلبك حاضر، وتعيش المناسك بهدوء وروحانيات من غير ما الزحمة تشتتك
لو مهتم تعرف أكتر عن الحج والعمرة، متنساش تتابعنا.`
  },
  {
    id: 12,
    title: "الهدايا والصور",
    description: "توجيه المعتمر لتأجيل التسوق والتصوير حتى لا يستهلك وقته وطاقته بعيدًا عن العبادة.",
    types: ["روحاني", "نصائح"],
    script: `أكتر حاجتين ممكن يسرقوا عمرتك من غير ما تحس

ناس كتير أول ما توصل تبدأ تلف على المحلات، وتشتري حاجات كتير، وتفضل شايلة الشنط طول الرحلة.
وفوق ده، تقضي وقت كبير في التصوير بدل ما تعيش روحانيات المكان.
خلي أول أيامك للعبادة، والصلاة، والدعاء، واعرف الأسعار الأول من أكتر من مكان.
وسيّب الهدايا والصور لآخر الرحلة، علشان متستهلكش وقتك وطاقتك من البداية.
إنت رايح الحرم علشان تعيش اللحظة… مش علشان توثقها بس.
لو مهتم تعرف أكتر عن الحج والعمرة، متنساش تتابعنا.`
  },
  {
    id: 13,
    title: "وقت ضايع",
    description: "التنبيه إلى تأثير الموبايل والتصوير على حضور القلب والاستفادة من الوقت داخل الحرم.",
    types: ["روحاني"],
    script: `الموبايل ممكن يسرق منك روحانيات الحرم من غير ما تحس
أوعى تخرج من الحرم وتكتشف إنك ضيّعت أغلى وقت في التصوير والموبايل والكلام.
إنت مش في مكان عادي، إنت قدام بيت الله، وكل دقيقة ممكن تقضيها في صلاة، أو دعاء، أو ذكر يقرّبك من ربنا.
طبعًا خد صور تفتكر بيها الرحلة، لكن متخليش توثيق اللحظة يمنعك إنك تعيشها.
اقفل الموبايل شوية، وسيب كل حاجة برا الحرم، وخلي قلبك حاضر في المكان اللي ناس كتير بتتمنى توصله.
لو مهتم تعرف أكتر عن الحج والعمرة، متنساش تتابعنا.`
  },
  {
    id: 14,
    title: "5 حاجات مينفعش تنساهم",
    description: "قائمة بأهم الأدوات والاحتياجات التي تساعد المعتمر على الراحة والأمان خلال الرحلة.",
    types: ["تجهيزات", "نصائح"],
    script: `قبل ما تسافر للعمرة، في 5 حاجات مينفعش تنساهم.
أول حاجة: حذاء مريح، لأنك هتمشي مسافات أكتر بكتير من اللي متوقعها.
تاني حاجة: سجادة خفيفة، ممكن تحتاجها وقت الصلاة خارج الأماكن المفروشة.
ثالث حاجة: كارت عليه اسمك، واسم الفندق، ورقم المشرف، وده مهم جدًا لو تهت أو موبايلك فصل.
رابع حاجة: أدويتك ومستلزماتك الطبية بكمية كفاية.
وآخر حاجة: شنطة صغيرة تشيل فيها الضروريات من غير ما ترهقك.
جهز راحتك من قبل السفر، علشان تتفرغ للعبادة.
لو مهتم تعرف أكتر عن الحج والعمرة، متنساش تتابعنا.`
  }
];

const STATUS_LABELS = {
  new: "غير محدد",
  ready: "جاهز للتصوير",
  filmed: "تم التصوير"
};

const elements = {
  scripts: document.querySelector("#scripts"),
  empty: document.querySelector("#empty-state"),
  search: document.querySelector("#search-input"),
  typeFilter: document.querySelector("#type-filter"),
  statusFilter: document.querySelector("#status-filter"),
  toggleAll: document.querySelector("#toggle-all"),
  totalCount: document.querySelector("#total-count"),
  readyCount: document.querySelector("#ready-count"),
  filmedCount: document.querySelector("#filmed-count"),
  lastUpdated: document.querySelector("#last-updated"),
  syncBanner: document.querySelector("#sync-banner"),
  toast: document.querySelector("#toast")
};

const state = {
  scriptStates: Object.fromEntries(scripts.map(({ id }) => [id, { id, status: "new", notes: "", updatedAt: null }])),
  openCards: new Set(),
  saving: new Set(),
  filter: { search: "", type: "all", status: "all" },
  remoteAvailable: true,
  toastTimer: null,
  saveTimers: new Map()
};

function normalizeArabic(value = "") {
  return value
    .toLocaleLowerCase("ar")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[ًٌٍَُِّْـ]/g, "")
    .trim();
}

function escapeHtml(value = "") {
  return value.replace(/[&<>'"]/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;"
  })[char]);
}

function formatDate(iso) {
  if (!iso) return "—";
  try {
    return new Intl.DateTimeFormat("ar-EG", {
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit"
    }).format(new Date(iso));
  } catch {
    return "—";
  }
}

function wordCount(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function showToast(message, error = false) {
  clearTimeout(state.toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.toggle("error", error);
  elements.toast.classList.add("show");
  state.toastTimer = setTimeout(() => elements.toast.classList.remove("show"), 2200);
}

function showSyncBanner(message, isError = false) {
  elements.syncBanner.hidden = false;
  elements.syncBanner.textContent = message;
  elements.syncBanner.classList.toggle("error", isError);
}

function hideSyncBanner() {
  elements.syncBanner.hidden = true;
}

function loadLocalFallback() {
  try {
    const saved = JSON.parse(localStorage.getItem("gamal-script-states") || "{}");
    for (const script of scripts) {
      if (saved[script.id]) state.scriptStates[script.id] = { ...state.scriptStates[script.id], ...saved[script.id] };
    }
  } catch {}
}

function saveLocalFallback() {
  localStorage.setItem("gamal-script-states", JSON.stringify(state.scriptStates));
}

async function fetchRemoteStates() {
  const response = await fetch("/api/script-states", {
    headers: { accept: "application/json" },
    cache: "no-store"
  });
  if (!response.ok) throw new Error("remote-unavailable");
  return response.json();
}

function mergeRemoteStates(remoteStates = {}) {
  for (const script of scripts) {
    if (remoteStates[script.id] && !state.saving.has(script.id)) {
      state.scriptStates[script.id] = { ...state.scriptStates[script.id], ...remoteStates[script.id] };
    }
  }
}

async function loadRemoteStates() {
  try {
    const data = await fetchRemoteStates();
    mergeRemoteStates(data.states);
    state.remoteAvailable = true;
    hideSyncBanner();
  } catch {
    state.remoteAvailable = false;
    loadLocalFallback();
    showSyncBanner("الموقع يعمل حاليًا في وضع محلي. عند رفعه على Netlify ستتزامن الحالات والملاحظات تلقائيًا بين كل الأجهزة.");
  }
  render();
}

async function refreshRemoteStates() {
  if (!state.remoteAvailable || document.hidden) return;
  if (document.activeElement?.matches('textarea[data-action="notes"]')) return;
  try {
    const data = await fetchRemoteStates();
    const before = JSON.stringify(state.scriptStates);
    mergeRemoteStates(data.states);
    if (JSON.stringify(state.scriptStates) !== before) render();
  } catch {
    // نحافظ على آخر نسخة معروضة من غير إزعاج المستخدم برسائل متكررة.
  }
}

async function persistScriptState(id) {
  const current = state.scriptStates[id];
  state.saving.add(id);
  updateSaveIndicator(id, "saving", "جارٍ الحفظ...");

  if (!state.remoteAvailable) {
    current.updatedAt = new Date().toISOString();
    saveLocalFallback();
    state.saving.delete(id);
    updateSaveIndicator(id, "saved", "محفوظ محليًا");
    updateDashboard();
    return;
  }

  try {
    const response = await fetch(`/api/script-states/${id}`, {
      method: "PUT",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({ status: current.status, notes: current.notes })
    });
    if (!response.ok) throw new Error("save-failed");
    const data = await response.json();
    state.scriptStates[id] = { ...current, ...data.state };
    saveLocalFallback();
    state.saving.delete(id);
    updateSaveIndicator(id, "saved", "تم الحفظ");
    updateLastEdit(id);
    updateDashboard();
  } catch {
    state.saving.delete(id);
    saveLocalFallback();
    updateSaveIndicator(id, "failed", "تعذر الحفظ — حاول مرة أخرى");
    showToast("تعذر مزامنة التعديل", true);
  }
}

function scheduleSave(id) {
  clearTimeout(state.saveTimers.get(id));
  updateSaveIndicator(id, "saving", "في انتظار الحفظ...");
  state.saveTimers.set(id, setTimeout(() => persistScriptState(id), 650));
}

function updateSaveIndicator(id, className, text) {
  const indicator = document.querySelector(`[data-save-state="${id}"]`);
  if (!indicator) return;
  indicator.className = `save-state ${className}`;
  indicator.textContent = text;
}

function updateLastEdit(id) {
  const node = document.querySelector(`[data-last-edit="${id}"]`);
  if (node) node.textContent = `آخر تعديل: ${formatDate(state.scriptStates[id].updatedAt)}`;
}

function getFilteredScripts() {
  const search = normalizeArabic(state.filter.search);
  return scripts.filter((script) => {
    const scriptState = state.scriptStates[script.id];
    const matchesSearch = !search || normalizeArabic(`${script.title} ${script.description} ${script.script} ${script.types.join(" ")}`).includes(search);
    const matchesType = state.filter.type === "all" || script.types.includes(state.filter.type);
    const matchesStatus = state.filter.status === "all" || scriptState.status === state.filter.status;
    return matchesSearch && matchesType && matchesStatus;
  });
}

function cardTemplate(script) {
  const scriptState = state.scriptStates[script.id];
  const isOpen = state.openCards.has(script.id);
  return `
    <article class="script-card status-${scriptState.status} ${isOpen ? "is-open" : ""}" data-card-id="${script.id}">
      <div class="card-summary">
        <div class="script-number" aria-label="رقم السكربت ${script.id}">${String(script.id).padStart(2, "0")}</div>
        <div class="card-main">
          <div class="tags">${script.types.map((type) => `<span class="tag">${escapeHtml(type)}</span>`).join("")}</div>
          <h2>${escapeHtml(script.title)}</h2>
          <p>${escapeHtml(script.description)}</p>
        </div>
        <button class="expand-button" type="button" data-action="toggle" data-id="${script.id}" aria-expanded="${isOpen}" aria-controls="details-${script.id}">
          <span>${isOpen ? "إغلاق السكربت" : "فتح السكربت"}</span>
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>
        </button>
      </div>
      <div class="card-details" id="details-${script.id}">
        <div>
          <div class="details-inner">
            <div class="status-row" aria-label="حالة تصوير السكربت">
              <span>حالة السكربت:</span>
              ${Object.entries(STATUS_LABELS).map(([value, label]) => `
                <button class="status-button ${scriptState.status === value ? "active" : ""}" type="button" data-action="status" data-id="${script.id}" data-status="${value}" aria-pressed="${scriptState.status === value}">${label}</button>
              `).join("")}
            </div>

            <div class="script-box">
              <span class="section-label">نص السكربت</span>
              <p class="script-text" id="script-text-${script.id}">${escapeHtml(script.script)}</p>
            </div>

            <div class="actions-row">
              <button class="copy-button" type="button" data-action="copy" data-id="${script.id}">نسخ السكربت</button>
              <span class="word-count">${wordCount(script.script)} كلمة</span>
            </div>

            <div class="notes-block">
              <div class="notes-head">
                <label for="notes-${script.id}">ملاحظات الفريق</label>
                <span class="save-state" data-save-state="${script.id}">${state.saving.has(script.id) ? "جارٍ الحفظ..." : scriptState.updatedAt ? "محفوظ" : "تُحفظ تلقائيًا"}</span>
              </div>
              <textarea id="notes-${script.id}" maxlength="5000" data-action="notes" data-id="${script.id}" placeholder="اكتب ملاحظات التصوير أو المونتاج هنا...">${escapeHtml(scriptState.notes)}</textarea>
              <p class="last-edit" data-last-edit="${script.id}">آخر تعديل: ${formatDate(scriptState.updatedAt)}</p>
            </div>
          </div>
        </div>
      </div>
    </article>`;
}

function render() {
  const filtered = getFilteredScripts();
  elements.scripts.innerHTML = filtered.map(cardTemplate).join("");
  elements.empty.hidden = filtered.length !== 0;
  elements.scripts.hidden = filtered.length === 0;
  updateDashboard();
  updateToggleAllButton(filtered);
}

function updateDashboard() {
  const allStates = Object.values(state.scriptStates);
  const ready = allStates.filter(({ status }) => status === "ready").length;
  const filmed = allStates.filter(({ status }) => status === "filmed").length;
  const latest = allStates.map(({ updatedAt }) => updatedAt).filter(Boolean).sort().at(-1);
  elements.totalCount.textContent = scripts.length;
  elements.readyCount.textContent = ready;
  elements.filmedCount.textContent = filmed;
  elements.lastUpdated.textContent = formatDate(latest);
}

function updateToggleAllButton(filtered = getFilteredScripts()) {
  const allOpen = filtered.length > 0 && filtered.every(({ id }) => state.openCards.has(id));
  elements.toggleAll.textContent = allOpen ? "إغلاق الكل" : "فتح الكل";
}

function populateTypes() {
  const types = [...new Set(scripts.flatMap(({ types }) => types))].sort((a, b) => a.localeCompare(b, "ar"));
  elements.typeFilter.insertAdjacentHTML("beforeend", types.map((type) => `<option value="${escapeHtml(type)}">${escapeHtml(type)}</option>`).join(""));
}

async function copyScript(id) {
  const script = scripts.find((item) => item.id === id);
  if (!script) return;
  try {
    await navigator.clipboard.writeText(script.script);
    showToast("تم نسخ السكربت");
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = script.script;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.append(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
    showToast("تم نسخ السكربت");
  }
}

elements.scripts.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const id = Number(button.dataset.id);

  if (button.dataset.action === "toggle") {
    state.openCards.has(id) ? state.openCards.delete(id) : state.openCards.add(id);
    render();
    if (state.openCards.has(id)) {
      requestAnimationFrame(() => document.querySelector(`[data-card-id="${id}"]`)?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
    }
  }

  if (button.dataset.action === "copy") copyScript(id);

  if (button.dataset.action === "status") {
    state.scriptStates[id].status = button.dataset.status;
    render();
    persistScriptState(id);
  }
});

elements.scripts.addEventListener("input", (event) => {
  const textarea = event.target.closest('textarea[data-action="notes"]');
  if (!textarea) return;
  const id = Number(textarea.dataset.id);
  state.scriptStates[id].notes = textarea.value;
  scheduleSave(id);
});

elements.search.addEventListener("input", () => {
  state.filter.search = elements.search.value;
  render();
});

elements.typeFilter.addEventListener("change", () => {
  state.filter.type = elements.typeFilter.value;
  render();
});

elements.statusFilter.addEventListener("change", () => {
  state.filter.status = elements.statusFilter.value;
  render();
});

elements.toggleAll.addEventListener("click", () => {
  const filtered = getFilteredScripts();
  const allOpen = filtered.length > 0 && filtered.every(({ id }) => state.openCards.has(id));
  filtered.forEach(({ id }) => allOpen ? state.openCards.delete(id) : state.openCards.add(id));
  render();
});

populateTypes();
render();
loadRemoteStates();
setInterval(refreshRemoteStates, 15000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) refreshRemoteStates();
});
