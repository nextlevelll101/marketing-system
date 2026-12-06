/* Fake data for the clickable prototype. The object literal below is valid JSON.
   Loaded as a script (not fetched) so the prototype opens from file:// with no server.
   Names are made up except the sample client, which stands for the owner's own channel. */
window.DATA = {
  "agency": { "name": { "ar": "استوديو الحركة", "en": "Haraka Studio" }, "credits": { "used": 190, "total": 500 } },
  "user": { "name": { "ar": "سارة", "en": "Sara" }, "role": { "ar": "مديرة حسابات", "en": "Account manager" } },
  "clients": [
    { "id": "me", "name": { "ar": "قناتي: من الصفر للجيم", "en": "My channel: zero to gym" }, "handle": "@my.gym.journey", "niche": "fitness",
      "pack": "0.1", "month": { "ideas": 12, "scripts": 8, "waiting": 3, "approved": 4 }, "warnings": 2 },
    { "id": "powerzone", "name": { "ar": "جيم باور زون", "en": "Power Zone Gym" }, "handle": "@powerzone.cairo", "niche": "fitness",
      "pack": "0.1", "month": { "ideas": 10, "scripts": 10, "waiting": 0, "approved": 9 }, "warnings": 0 },
    { "id": "mona", "name": { "ar": "كوتش منى للياقة", "en": "Coach Mona Fitness" }, "handle": "@coach.mona.fit", "niche": "fitness",
      "pack": "0.1", "month": { "ideas": 6, "scripts": 2, "waiting": 2, "approved": 0 }, "warnings": 1 },
    { "id": "smile", "name": { "ar": "عيادة سمايل للأسنان", "en": "Smile Dental Clinic" }, "handle": "@smile.dental.eg", "niche": "medical",
      "pack": "0.0-outline", "month": { "ideas": 4, "scripts": 1, "waiting": 1, "approved": 0 }, "warnings": 1 }
  ],
  "niches": [
    { "id": "fitness", "name": { "ar": "فيتنس", "en": "Fitness" }, "live": true },
    { "id": "medical", "name": { "ar": "دكاترة وعيادات", "en": "Doctors and clinics" }, "live": false, "note": { "ar": "بايلوت بس: القواعد محتاجة مراجعة قانونية", "en": "Pilot only: rules need legal review" } },
    { "id": "restaurants", "name": { "ar": "مطاعم وكافيهات", "en": "Restaurants and cafes" }, "live": false },
    { "id": "realestate", "name": { "ar": "عقارات", "en": "Real estate" }, "live": false },
    { "id": "ecommerce", "name": { "ar": "تجارة إلكترونية", "en": "E-commerce" }, "live": false },
    { "id": "education", "name": { "ar": "تعليم وكورسات", "en": "Education and courses" }, "live": false }
  ],
  "segments": [
    { "id": "beginners", "name": { "ar": "طلبة جامعة أول مرة في الجيم", "en": "Students new to the gym" }, "gender": "masc", "dialect": "egyptian",
      "life": { "ar": "من 18 لحد 23 سنة، أول 3 شهور في جيم الجامعة أو الحي", "en": "18 to 23, first 3 months in a campus or local gym" }, "awareness": "discovering", "platform": "TikTok, Reels", "motivation": "looks" },
    { "id": "busy", "name": { "ar": "موظفين قاعدين على مكتب وعايزين ينزلوا الكرش", "en": "Desk workers who want to lose the belly" }, "gender": "masc", "dialect": "egyptian",
      "life": { "ar": "من 30 لحد 40 سنة، شغل 9 ساعات وعندهم ولاد", "en": "30 to 40, 9-hour workdays, with children" }, "awareness": "comparing", "platform": "Reels, YouTube Shorts", "motivation": "time" },
    { "id": "postpartum", "name": { "ar": "أمهات بعد أول ولادة", "en": "Mothers after their first birth" }, "gender": "fem", "dialect": "egyptian",
      "life": { "ar": "من 25 لحد 35 سنة، من 6 شهور لسنة بعد الولادة", "en": "25 to 35, 6 to 12 months after giving birth" }, "awareness": "discovering", "platform": "Reels", "motivation": "health" }
  ],
  "pillars": [
    { "id": "technique", "name": { "ar": "تكنيك التمارين", "en": "Exercise technique" }, "target": 35, "planned": 40 },
    { "id": "journey", "name": { "ar": "رحلتي في الجيم", "en": "My gym journey" }, "target": 25, "planned": 20 },
    { "id": "interviews", "name": { "ar": "لقاءات مع أبطال", "en": "Interviews with lifters" }, "target": 20, "planned": 10 },
    { "id": "myths", "name": { "ar": "خرافات الأكل", "en": "Nutrition myths" }, "target": 20, "planned": 30 }
  ],
  "ideas": [
    { "id": "i1", "title": { "ar": "أسهل بداية لضهرك", "en": "The easiest start for your back" }, "pillar": "technique", "source": "comments", "week": 1 },
    { "id": "i2", "title": { "ar": "يوم كامل في الجيم وأنا مبتدئ", "en": "A full gym day as a beginner" }, "pillar": "journey", "source": "own", "week": 1 },
    { "id": "i3", "title": { "ar": "كابتن أحمد: 10 سنين رفع أثقال في 60 ثانية", "en": "Coach Ahmed: 10 years of lifting in 60 seconds" }, "pillar": "interviews", "source": "own", "week": 2 },
    { "id": "i4", "title": { "ar": "هل البيض بيرفع الكوليسترول؟", "en": "Do eggs raise cholesterol?" }, "pillar": "myths", "source": "comments", "week": 2 },
    { "id": "i5", "title": { "ar": "برنامج 3 أيام: يوم الرجلين", "en": "3-day program: leg day" }, "pillar": "technique", "source": "program", "week": 3 },
    { "id": "i6", "title": { "ar": "برنامج 3 أيام: يوم الصدر", "en": "3-day program: chest day" }, "pillar": "technique", "source": "program", "week": null },
    { "id": "i7", "title": { "ar": "غلطة عملتها أول شهر", "en": "A mistake I made in my first month" }, "pillar": "journey", "source": "best", "week": null },
    { "id": "i8", "title": { "ar": "عايز أخس بس من غير ما أجوع؟", "en": "Want to lose fat without going hungry?" }, "pillar": "myths", "source": "comments", "week": null }
  ],
  "script": {
    "id": "s1", "idea": "i1", "format": { "ar": "تكنيك في 30 ثانية", "en": "Technique in 30 seconds" }, "version": 3, "cost": 2,
    "variants": {
      "beginners": {
        "egyptian": { "hook": "أول مرة تدخل الجيم ومش عارف تبدأ بإيه؟ التمرين ده أسهل بداية لضهرك.", "body": "اسحب البار ناحية صدرك وإنت ضهرك مفرود. 3 مجموعات، 10 عدات. هتنزل 5 كيلو في أسبوع لو كملت عليه.", "cta": "ابعتلي \"ضهر\" على الواتساب وهبعتلك البرنامج كامل." },
        "gulf": { "hook": "أول مرة تدخل النادي وما تدري من وين تبدأ؟ هالتمرين أسهل بداية لظهرك.", "body": "اسحب البار صوب صدرك وظهرك مستقيم. 3 مجموعات، 10 تكرارات. بتنزل 5 كيلو في أسبوع لو استمريت.", "cta": "أرسل لي \"ظهر\" على الواتساب وأرسل لك البرنامج كامل." },
        "msa": { "hook": "هل تدخل الصالة الرياضية لأول مرة ولا تعرف من أين تبدأ؟ هذا التمرين أسهل بداية لظهرك.", "body": "اسحب البار نحو صدرك وظهرك مستقيم. 3 مجموعات، 10 تكرارات. ستنزل 5 كيلو في أسبوع إذا استمررت.", "cta": "أرسل لي كلمة \"ظهر\" على واتساب وسأرسل لك البرنامج كاملًا." },
        "english": { "hook": "First time in the gym and no idea where to start? This is the easiest start for your back.", "body": "Pull the bar to your chest with a straight back. 3 sets of 10. You'll lose 5 kg in a week if you stick with it.", "cta": "Send me \"back\" on WhatsApp and I'll send you the full program." }
      },
      "busy": {
        "egyptian": { "hook": "معندكش غير 20 دقيقة؟ التمرين ده بيشتغل على ضهرك كله في وقت قليل.", "body": "اسحب البار ناحية صدرك وإنت ضهرك مفرود. 3 مجموعات، 10 عدات، راحة 45 ثانية بس.", "cta": "احفظ الفيديو وجربه في أول يوم فاضي عندك." },
        "gulf": { "hook": "ما عندك إلا 20 دقيقة؟ هالتمرين يشتغل على ظهرك كله بوقت قليل.", "body": "اسحب البار صوب صدرك وظهرك مستقيم. 3 مجموعات، 10 تكرارات، راحة 45 ثانية بس.", "cta": "احفظ الفيديو وجربه أول يوم فاضي عندك." },
        "msa": { "hook": "لديك 20 دقيقة فقط؟ هذا التمرين يعمل على ظهرك كله في وقت قصير.", "body": "اسحب البار نحو صدرك وظهرك مستقيم. 3 مجموعات، 10 تكرارات، راحة 45 ثانية فقط.", "cta": "احفظ الفيديو وجربه في أول يوم فراغ لديك." },
        "english": { "hook": "Only have 20 minutes? This exercise works your whole back fast.", "body": "Pull the bar to your chest with a straight back. 3 sets of 10, only 45 seconds of rest.", "cta": "Save this and try it on your next free day." }
      },
      "postpartum": {
        "egyptian": { "hook": "راجعة للتمرين بعد الولادة؟ مش عارفة تبدئي منين؟", "body": "الحركة دي بتقوي ضهرك من غير ضغط على البطن. اعمليها ببطء، 10 مرات، واتنفسي براحة مع كل مرة.", "cta": "ابدئي بيها بعد ما دكتورك يطمنك، وقوليلي في الكومنتات عملتيها إزاي." },
        "gulf": { "hook": "راجعة للرياضة بعد الولادة؟ ما تدرين من وين تبدين؟", "body": "هالحركة تقوي ظهرك بدون ضغط على البطن. سويها على راحتك، 10 مرات، وخذي نفسك زين.", "cta": "ابدي فيها بعد ما يطمنك دكتورك، وقولي لي في التعليقات شلون سويتيها." },
        "msa": { "hook": "هل تعودين إلى التمرين بعد الولادة ولا تعرفين من أين تبدئين؟", "body": "هذه الحركة تقوي ظهرك دون ضغط على البطن. نفذيها ببطء، 10 مرات، مع تنفس جيد.", "cta": "ابدئي بها بعد أن يطمئنك طبيبك، وأخبريني في التعليقات كيف نفذتِها." },
        "english": { "hook": "Coming back to training after giving birth? Not sure where to start?", "body": "This move strengthens your back without pressure on your belly. Do it slowly, 10 times, and breathe well.", "cta": "Start after your doctor clears you, and tell me in the comments how it went." }
      }
    },
    "flag": { "egyptian": "هتنزل 5 كيلو في أسبوع", "gulf": "بتنزل 5 كيلو في أسبوع", "msa": "ستنزل 5 كيلو في أسبوع", "english": "You'll lose 5 kg in a week" },
    "rewrite": { "egyptian": "هتحس بفرق في ضهرك، والنتيجة بتختلف من حد للتاني", "gulf": "بتحس بفرق في ظهرك، والنتيجة تختلف من شخص لشخص", "msa": "ستشعر بفرق في ظهرك، وتختلف النتائج من شخص لآخر", "english": "You'll feel a difference in your back; results differ from person to person" },
    "dictHint": { "word": "عدات", "note": { "ar": "جمهورك بيقول \"عدات\" مش \"تكرارات\".", "en": "Your audience says \"عدات\", not \"تكرارات\" (reps)." } },
    "history": [
      { "v": 3, "who": { "ar": "سارة", "en": "Sara" }, "when": "2026-12-02 11:20", "note": { "ar": "نسخة المبتدئين", "en": "Beginners variant" } },
      { "v": 2, "who": { "ar": "سارة", "en": "Sara" }, "when": "2026-12-01 16:05", "note": { "ar": "غيرت الهوك", "en": "Changed the hook" } },
      { "v": 1, "who": { "ar": "مولّد", "en": "Generated" }, "when": "2026-12-01 15:58", "note": { "ar": "أول مسودة من الشكل", "en": "First draft from the format" } }
    ]
  },
  "rule": {
    "id": "fit-promise-weight-001", "severity": "warn",
    "title": { "ar": "وعد برقم في نزول الوزن", "en": "Numeric weight-loss promise" },
    "reason": { "ar": "الجملة بتوعد بنتيجة محددة في وقت قصير. ده ممكن يضلل المتابع، وإعلانات نزول الوزن عند Meta ليها قيود.", "en": "This promises a specific result in a short time. It can mislead followers, and Meta restricts weight-loss ads." },
    "source": { "ar": "معايير الإعلانات عند Meta (الرابط هيتأكد في المرحلة 4)", "en": "Meta Advertising Standards (URL to verify in Stage 4)" }, "checked": "2026-12-02"
  },
  "approvals": [
    { "step": "team", "name": { "ar": "موافقة الفريق", "en": "Team sign-off" }, "who": { "ar": "سارة", "en": "Sara" }, "state": "done", "when": "2026-12-02 11:24" },
    { "step": "expert", "name": { "ar": "الكوتش", "en": "Coach" }, "who": { "ar": "أنا (صاحب القناة)", "en": "Me (channel owner)" }, "state": "current", "when": null },
    { "step": "client", "name": { "ar": "العميل", "en": "Client" }, "who": { "ar": "اتدمجت مع الكوتش", "en": "Merged with coach" }, "state": "skipped", "when": null }
  ],
  "audit": [
    { "when": "2026-12-02 11:24", "text": { "ar": "سارة بعتت السكريبت للكوتش ومعاه تنبيه واحد مفتوح (fit-promise-weight-001)", "en": "Sara sent the script to the coach with one open warning (fit-promise-weight-001)" } },
    { "when": "2026-12-02 11:22", "text": { "ar": "سارة شافت تنبيه fit-promise-weight-001", "en": "Sara viewed warning fit-promise-weight-001" } },
    { "when": "2026-12-02 11:20", "text": { "ar": "سارة عملت نسخة 3 لشريحة المبتدئين", "en": "Sara created version 3 for the beginners segment" } }
  ],
  "comments": [
    { "who": { "ar": "أنا (الكوتش)", "en": "Me (coach)" }, "initial": "م", "line": "body", "text": { "ar": "الكوع لازم يفضل جنب الجسم، قول ده في السطر التاني.", "en": "The elbow must stay close to the body; say that in line 2." }, "when": "11:40" }
  ],
  "videoComments": [
    { "t": "0:04", "who": { "ar": "أنا (الكوتش)", "en": "Me (coach)" }, "text": { "ar": "هنا الضهر مقوس. صوّر الحركة من الجنب.", "en": "The back is rounded here. Film it from the side." } },
    { "t": "0:17", "who": { "ar": "سارة", "en": "Sara" }, "text": { "ar": "حط النص على الشاشة: 3 × 10", "en": "Add on-screen text: 3 x 10" }, "internal": true }
  ],
  "report": {
    "month": { "ar": "نوفمبر 2026", "en": "November 2026" },
    "metrics": [
      { "id": "inquiries", "name": { "ar": "رسايل استفسار", "en": "Inquiry messages" }, "value": 46, "delta": 18, "how": { "ar": "روابط واتساب فيها كود لكل سكريبت (مثلًا BACK-12)", "en": "WhatsApp links with a code per script (for example BACK-12)" } },
      { "id": "bookings", "name": { "ar": "حجز استشارات", "en": "Consultation bookings" }, "value": 9, "delta": 3, "how": { "ar": "إدخال يدوي من الكوتش كل أسبوع", "en": "Entered by the coach every week" } },
      { "id": "subs", "name": { "ar": "اشتراكات أونلاين", "en": "Online coaching subscriptions" }, "value": 4, "delta": 1, "how": { "ar": "رابط تتبع على صفحة الاشتراك", "en": "Tracking link on the sign-up page" } }
    ],
    "best": [
      { "idea": { "ar": "أسهل بداية لضهرك", "en": "The easiest start for your back" }, "inquiries": 17, "code": "BACK-12" },
      { "idea": { "ar": "هل البيض بيرفع الكوليسترول؟", "en": "Do eggs raise cholesterol?" }, "inquiries": 11, "code": "EGG-07" },
      { "idea": { "ar": "غلطة عملتها أول شهر", "en": "A mistake I made in my first month" }, "inquiries": 8, "code": "MIST-03" }
    ]
  },
  "team": [
    { "name": { "ar": "سارة", "en": "Sara" }, "role": { "ar": "مديرة حسابات", "en": "Account manager" }, "kind": "member" },
    { "name": { "ar": "يوسف", "en": "Youssef" }, "role": { "ar": "كاتب سكريبت", "en": "Scriptwriter" }, "kind": "member" },
    { "name": { "ar": "كريم", "en": "Karim" }, "role": { "ar": "مونتير", "en": "Video editor" }, "kind": "member" },
    { "name": { "ar": "أنا (صاحب القناة)", "en": "Me (channel owner)" }, "role": { "ar": "مراجع متخصص (كوتش) بالرابط", "en": "Expert reviewer (coach), by link" }, "kind": "reviewer" }
  ],
  "goal": {
    "type": "leads",
    "detail": { "ar": "برنامج أونلاين 8 أسابيع للمبتدئين", "en": "An 8-week online program for beginners" },
    "target": { "ar": "40 استفسار في الشهر", "en": "40 inquiries a month" }
  },
  "references": {
    "own": [{ "url": "https://www.instagram.com/example.client", "platform": "Instagram" }],
    "competitors": [
      { "url": "https://www.instagram.com/example.rival.one", "platform": "Instagram" },
      { "url": "https://www.tiktok.com/@example.rival.two", "platform": "TikTok" }
    ],
    "inspiration": [
      { "url": "https://www.youtube.com/@example.foreign.coach", "platform": "YouTube" },
      { "url": "https://www.instagram.com/example.egyptian.food", "platform": "Instagram" }
    ]
  },
  "toneCount": {
    "words": [["يلا", 14], ["الجيم", 11], ["reps", 9], ["كارديو", 8], ["البروتين", 7], ["جسمك", 7], ["تمرين", 6], ["النهارده", 6], ["بطّل", 5], ["خطوة", 5]],
    "phrases": [["يلا بينا نبدأ", 6], ["متستعجلش النتيجة", 4], ["خطوة خطوة", 4], ["اكتبلي في الكومنتس", 3], ["الجيم مش عقاب", 3]]
  }
};
