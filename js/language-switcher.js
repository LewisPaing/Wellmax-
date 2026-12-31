(function () {
  'use strict';

  var storageKey = 'wellmax-language';
  var supported = ['en', 'zh', 'th', 'my'];
  var dictionaries = {
    zh: {
      'Skip to content': '跳至主要内容', 'Menu': '菜单', 'Home': '首页', 'About': '关于我们', 'Services': '服务', 'Work': '作品', 'Insights': '洞察', 'Client portal': '客户门户', 'Start a project': '开始项目', 'Language': '语言', 'Display and language preferences': '显示与语言偏好', 'Switch to light mode': '切换到浅色模式', 'Switch to dark mode': '切换到深色模式',
      'Creative advertising & digital marketing agency across Southeast Asia': '服务东南亚的创意广告与数字营销机构', 'We make brands': '我们让品牌', 'impossible to ignore.': '令人无法忽视。',
      'Based in Yangon, we create brand strategy, visual identity, campaigns, social media, content and websites for ambitious businesses in Myanmar and beyond.': '我们立足仰光，为缅甸及海外有抱负的企业打造品牌战略、视觉识别、营销活动、社交媒体、内容与网站。',
      'Explore our work': '浏览我们的作品', 'What we do': '我们的服务', 'Selected services': '精选服务', 'Brand identity': '品牌识别', 'Campaigns': '营销活动', 'Digital': '数字营销', 'Content': '内容创作',
      'Brand strategy': '品牌战略', 'Creative design': '创意设计', 'Digital experiences': '数字体验', 'WellMax in motion': 'WellMax 正在前进', 'Growing together': '共同成长', 'Clients & users': '客户与用户', 'Creative staff': '创意团队', 'Projects delivered': '已交付项目', 'Selected collaborations': '精选合作品牌',
      '01 · Who we are': '01 · 关于我们', 'Creative thinking.': '创意思维。', 'Commercial impact.': '商业影响力。', 'WellMax brings strategy, storytelling and design together to help brands find their voice, earn attention and build meaningful connections.': 'WellMax 融合战略、叙事与设计，帮助品牌找到独特声音、赢得关注并建立有意义的连接。', 'We work as an extension of your team—from the first idea to the final launch.': '从最初创意到最终发布，我们都像您团队的一部分一样协作。', 'Meet WellMax': '认识 WellMax', 'Creative support': '创意支持', 'Core services': '核心服务', 'Dedicated team': '专属团队',
      '02 · Capabilities': '02 · 专业能力', 'Everything your brand': '品牌所需的一切', 'needs to': '助力品牌', 'take flight.': '腾飞。', 'From first impression to lasting relationship, we build connected brand experiences that perform.': '从第一印象到长期关系，我们打造连贯且高效的品牌体验。',
      'Brand Strategy & Identity': '品牌战略与识别', 'Graphic & Packaging Design': '平面与包装设计', 'Digital & Social Marketing': '数字与社交营销', 'Web Design & Content': '网站设计与内容', 'View all services': '查看全部服务',
      '03 · Selected work': '03 · 精选作品', 'Designed to make a difference.': '为产生影响而设计。', 'A selection of visual stories, campaigns and brand moments created by WellMax.': '精选 WellMax 打造的视觉故事、营销活动与品牌时刻。', 'All work': '全部作品', 'Social media': '社交媒体', 'View': '查看',
      '04 · How we work': '04 · 工作方式', 'Simple process.': '简单流程。', 'Serious momentum.': '强劲动力。', 'Discover': '探索', 'Define': '定义', 'Create': '创造', 'Launch': '发布', 'We listen, research and define what success looks like.': '我们倾听、研究并定义成功。', 'We turn insight into a focused creative direction.': '我们把洞察转化为清晰的创意方向。', 'We design, refine and build every brand touchpoint.': '我们设计、完善并打造每一个品牌触点。', 'We deliver, activate and help your idea take flight.': '我们交付、激活，让您的创意腾飞。',
      '05 · Ideas & insights': '05 · 创意与洞察', 'Good thinking, shared.': '分享好想法。', 'All insights': '全部洞察', 'Have a project in mind?': '有项目想法吗？', 'Let’s make': '让我们一起', 'something fly.': '让创意腾飞。', 'Start a conversation': '开始沟通', 'Direct contact': '直接联系', 'Email us': '联系我们',
      'About WellMax': '关于 WellMax', 'Small team.': '精干团队。', 'Big brand energy.': '强大品牌能量。', 'Our point of view': '我们的观点', 'Brands grow when ideas connect.': '当创意相连，品牌便会成长。', 'What drives us': '我们的动力', 'How we show up.': '我们的工作态度。', 'Curious': '好奇', 'Clear': '清晰', 'Brave': '勇敢', 'Together': '同行', 'Ready to move?': '准备好前进了吗？', 'Let’s build what’s next.': '让我们共创下一步。', 'Talk to us': '联系我们',
      'Built to make': '为品牌表现', 'brands perform.': '而生。', 'Capabilities': '专业能力', 'Social Media Marketing': '社交媒体营销', 'Paid Media & Email': '付费媒体与电子邮件', 'Website Design': '网站设计', 'Copy & Content': '文案与内容', 'Flexible collaboration': '灵活合作', 'One project or ongoing partnership.': '单次项目或长期合作。', 'Sprint': '冲刺项目', 'Project': '项目合作', 'Partner': '长期伙伴', 'Campaign': '整合活动', 'Have a challenge?': '有挑战吗？', 'Let’s solve it creatively.': '让我们用创意解决。',
      'Research, positioning, naming, identity design and practical brand systems.': '研究、定位、命名、识别设计及实用的品牌系统。', 'Campaigns, publications, packaging and every visual touchpoint in between.': '营销活动、出版物、包装及所有视觉触点。', 'Channel strategy, content creation, community management and reporting.': '渠道战略、内容创作、社群管理与报告。', 'Targeted campaigns that turn reach into meaningful and measurable action.': '通过精准营销，将触达转化为有意义且可衡量的行动。', 'Responsive, user-friendly digital experiences built around clear goals.': '围绕清晰目标打造响应式、易用的数字体验。', 'Brand voice, web copy and content systems that make your message land.': '打造品牌语调、网站文案和内容系统，让信息有效传达。',
      'Start a conversation': '开启对话', 'Bring us your': '把您的', 'big ambition.': '宏大愿景交给我们。', 'Email WellMax': '发送邮件给 WellMax', 'Project enquiry': '项目咨询', 'Start with a clear brief.': '从清晰的需求开始。', 'Your name': '您的姓名', 'Company or brand': '公司或品牌', 'Email address': '电子邮箱', 'Service needed': '所需服务', 'Choose a service': '选择服务', 'Approximate budget': '大致预算', 'Prefer not to say': '暂不说明', 'Tell us about the project': '请介绍您的项目', 'Prepare enquiry': '准备咨询邮件', 'Follow WellMax': '关注 WellMax',
      'WellMax insights': 'WellMax 洞察', 'Ideas for brands': '为品牌提供灵感', 'ready to move.': '助力前进。', 'Read article': '阅读文章', 'Need a creative partner?': '需要创意伙伴吗？', 'Turn insight into impact.': '让洞察转化为影响力。', 'Back to top': '返回顶部'
    },
    th: {
      'Skip to content': 'ข้ามไปยังเนื้อหา', 'Menu': 'เมนู', 'Home': 'หน้าแรก', 'About': 'เกี่ยวกับเรา', 'Services': 'บริการ', 'Work': 'ผลงาน', 'Insights': 'บทความ', 'Client portal': 'พอร์ทัลลูกค้า', 'Start a project': 'เริ่มโปรเจกต์', 'Language': 'ภาษา', 'Display and language preferences': 'การแสดงผลและภาษา', 'Switch to light mode': 'เปลี่ยนเป็นโหมดสว่าง', 'Switch to dark mode': 'เปลี่ยนเป็นโหมดมืด',
      'Creative advertising & digital marketing agency across Southeast Asia': 'เอเจนซีโฆษณาสร้างสรรค์และการตลาดดิจิทัลทั่วเอเชียตะวันออกเฉียงใต้', 'We make brands': 'เราสร้างแบรนด์ให้', 'impossible to ignore.': 'โดดเด่นจนมองข้ามไม่ได้',
      'Based in Yangon, we create brand strategy, visual identity, campaigns, social media, content and websites for ambitious businesses in Myanmar and beyond.': 'จากย่างกุ้ง เราสร้างกลยุทธ์แบรนด์ อัตลักษณ์ แคมเปญ โซเชียลมีเดีย คอนเทนต์ และเว็บไซต์ให้ธุรกิจที่มุ่งเติบโตในเมียนมาและต่างประเทศ',
      'Explore our work': 'ชมผลงานของเรา', 'What we do': 'บริการของเรา', 'Selected services': 'บริการเด่น', 'Brand identity': 'อัตลักษณ์แบรนด์', 'Campaigns': 'แคมเปญ', 'Digital': 'ดิจิทัล', 'Content': 'คอนเทนต์',
      'Brand strategy': 'กลยุทธ์แบรนด์', 'Creative design': 'งานออกแบบสร้างสรรค์', 'Digital experiences': 'ประสบการณ์ดิจิทัล', 'WellMax in motion': 'WellMax กำลังก้าวไป', 'Growing together': 'เติบโตไปด้วยกัน', 'Clients & users': 'ลูกค้าและผู้ใช้', 'Creative staff': 'ทีมครีเอทีฟ', 'Projects delivered': 'โปรเจกต์ที่ส่งมอบ', 'Selected collaborations': 'แบรนด์ที่ร่วมงาน',
      '01 · Who we are': '01 · เราคือใคร', 'Creative thinking.': 'คิดอย่างสร้างสรรค์', 'Commercial impact.': 'สร้างผลลัพธ์ทางธุรกิจ', 'WellMax brings strategy, storytelling and design together to help brands find their voice, earn attention and build meaningful connections.': 'WellMax ผสานกลยุทธ์ การเล่าเรื่อง และงานออกแบบ เพื่อช่วยให้แบรนด์ค้นพบเสียงของตน ดึงดูดความสนใจ และสร้างความสัมพันธ์ที่มีความหมาย', 'We work as an extension of your team—from the first idea to the final launch.': 'เราทำงานเสมือนเป็นส่วนหนึ่งของทีมคุณ ตั้งแต่แนวคิดแรกจนถึงวันเปิดตัว', 'Meet WellMax': 'รู้จัก WellMax', 'Creative support': 'การสนับสนุนด้านครีเอทีฟ', 'Core services': 'บริการหลัก', 'Dedicated team': 'ทีมเฉพาะของคุณ',
      '02 · Capabilities': '02 · ความเชี่ยวชาญ', 'Everything your brand': 'ทุกสิ่งที่แบรนด์ต้องการ', 'needs to': 'เพื่อพร้อม', 'take flight.': 'ทะยานไปข้างหน้า', 'From first impression to lasting relationship, we build connected brand experiences that perform.': 'ตั้งแต่ความประทับใจแรกจนถึงความสัมพันธ์ระยะยาว เราสร้างประสบการณ์แบรนด์ที่เชื่อมโยงและสร้างผลลัพธ์',
      'Brand Strategy & Identity': 'กลยุทธ์และอัตลักษณ์แบรนด์', 'Graphic & Packaging Design': 'กราฟิกและบรรจุภัณฑ์', 'Digital & Social Marketing': 'การตลาดดิจิทัลและโซเชียล', 'Web Design & Content': 'ออกแบบเว็บไซต์และคอนเทนต์', 'View all services': 'ดูบริการทั้งหมด',
      '03 · Selected work': '03 · ผลงานที่คัดสรร', 'Designed to make a difference.': 'ออกแบบเพื่อสร้างความแตกต่าง', 'A selection of visual stories, campaigns and brand moments created by WellMax.': 'เรื่องราวภาพ แคมเปญ และช่วงเวลาของแบรนด์ที่สร้างสรรค์โดย WellMax', 'All work': 'ผลงานทั้งหมด', 'Social media': 'โซเชียลมีเดีย', 'View': 'ดู',
      '04 · How we work': '04 · วิธีทำงาน', 'Simple process.': 'ขั้นตอนเรียบง่าย', 'Serious momentum.': 'ขับเคลื่อนอย่างจริงจัง', 'Discover': 'ค้นหา', 'Define': 'กำหนด', 'Create': 'สร้างสรรค์', 'Launch': 'เปิดตัว', 'We listen, research and define what success looks like.': 'เรารับฟัง วิจัย และกำหนดความสำเร็จร่วมกัน', 'We turn insight into a focused creative direction.': 'เราเปลี่ยนอินไซต์เป็นทิศทางสร้างสรรค์ที่ชัดเจน', 'We design, refine and build every brand touchpoint.': 'เราออกแบบ พัฒนา และสร้างทุกจุดสัมผัสของแบรนด์', 'We deliver, activate and help your idea take flight.': 'เราส่งมอบ เปิดใช้งาน และช่วยให้ไอเดียของคุณทะยานขึ้น',
      '05 · Ideas & insights': '05 · ไอเดียและบทความ', 'Good thinking, shared.': 'แบ่งปันความคิดที่ดี', 'All insights': 'บทความทั้งหมด', 'Have a project in mind?': 'มีโปรเจกต์ในใจไหม?', 'Let’s make': 'มาร่วมกันทำให้', 'something fly.': 'ไอเดียทะยานขึ้น', 'Start a conversation': 'เริ่มพูดคุย', 'Direct contact': 'ติดต่อโดยตรง', 'Email us': 'อีเมลหาเรา',
      'About WellMax': 'เกี่ยวกับ WellMax', 'Small team.': 'ทีมเล็ก', 'Big brand energy.': 'พลังแบรนด์ยิ่งใหญ่', 'Our point of view': 'มุมมองของเรา', 'Brands grow when ideas connect.': 'แบรนด์เติบโตเมื่อไอเดียเชื่อมโยงกัน', 'What drives us': 'สิ่งที่ขับเคลื่อนเรา', 'How we show up.': 'แนวทางการทำงานของเรา', 'Curious': 'ใฝ่รู้', 'Clear': 'ชัดเจน', 'Brave': 'กล้าแตกต่าง', 'Together': 'ร่วมมือกัน', 'Ready to move?': 'พร้อมก้าวต่อไหม?', 'Let’s build what’s next.': 'มาสร้างก้าวต่อไปด้วยกัน', 'Talk to us': 'คุยกับเรา',
      'Built to make': 'สร้างมาเพื่อให้', 'brands perform.': 'แบรนด์ทำผลงาน', 'Capabilities': 'ความเชี่ยวชาญ', 'Social Media Marketing': 'การตลาดโซเชียลมีเดีย', 'Paid Media & Email': 'สื่อแบบชำระเงินและอีเมล', 'Website Design': 'ออกแบบเว็บไซต์', 'Copy & Content': 'ข้อความและคอนเทนต์', 'Flexible collaboration': 'รูปแบบการร่วมงานที่ยืดหยุ่น', 'One project or ongoing partnership.': 'ทั้งโปรเจกต์เดียวหรือพาร์ตเนอร์ระยะยาว', 'Sprint': 'สปรินต์', 'Project': 'โปรเจกต์', 'Partner': 'พาร์ตเนอร์', 'Campaign': 'แคมเปญ', 'Have a challenge?': 'มีโจทย์ท้าทายไหม?', 'Let’s solve it creatively.': 'มาคิดทางออกอย่างสร้างสรรค์',
      'Research, positioning, naming, identity design and practical brand systems.': 'การวิจัย การวางตำแหน่ง การตั้งชื่อ การออกแบบอัตลักษณ์ และระบบแบรนด์ที่ใช้งานได้จริง', 'Campaigns, publications, packaging and every visual touchpoint in between.': 'แคมเปญ สิ่งพิมพ์ บรรจุภัณฑ์ และทุกจุดสัมผัสทางภาพ', 'Channel strategy, content creation, community management and reporting.': 'กลยุทธ์ช่องทาง การสร้างคอนเทนต์ การดูแลชุมชน และรายงานผล', 'Targeted campaigns that turn reach into meaningful and measurable action.': 'แคมเปญตรงกลุ่มที่เปลี่ยนการเข้าถึงเป็นผลลัพธ์ที่มีความหมายและวัดได้', 'Responsive, user-friendly digital experiences built around clear goals.': 'ประสบการณ์ดิจิทัลที่ตอบสนอง ใช้งานง่าย และสร้างตามเป้าหมายที่ชัดเจน', 'Brand voice, web copy and content systems that make your message land.': 'น้ำเสียงแบรนด์ ข้อความเว็บไซต์ และระบบคอนเทนต์ที่ทำให้สารของคุณเข้าถึงผู้คน',
      'Start a conversation': 'เริ่มพูดคุย', 'Bring us your': 'นำเป้าหมายใหญ่', 'big ambition.': 'ของคุณมาให้เรา', 'Email WellMax': 'อีเมลหา WellMax', 'Project enquiry': 'สอบถามโปรเจกต์', 'Start with a clear brief.': 'เริ่มด้วยบรีฟที่ชัดเจน', 'Your name': 'ชื่อของคุณ', 'Company or brand': 'บริษัทหรือแบรนด์', 'Email address': 'อีเมล', 'Service needed': 'บริการที่ต้องการ', 'Choose a service': 'เลือกบริการ', 'Approximate budget': 'งบประมาณโดยประมาณ', 'Prefer not to say': 'ยังไม่ต้องการระบุ', 'Tell us about the project': 'เล่าเกี่ยวกับโปรเจกต์', 'Prepare enquiry': 'เตรียมข้อความสอบถาม', 'Follow WellMax': 'ติดตาม WellMax',
      'WellMax insights': 'บทความจาก WellMax', 'Ideas for brands': 'ไอเดียสำหรับแบรนด์', 'ready to move.': 'ที่พร้อมก้าวต่อ', 'Read article': 'อ่านบทความ', 'Need a creative partner?': 'กำลังมองหาพาร์ตเนอร์ครีเอทีฟ?', 'Turn insight into impact.': 'เปลี่ยนอินไซต์ให้เป็นผลลัพธ์', 'Back to top': 'กลับขึ้นด้านบน'
    },
    my: {
      'Skip to content': 'အဓိကအကြောင်းအရာသို့ သွားရန်', 'Menu': 'မီနူး', 'Home': 'ပင်မစာမျက်နှာ', 'About': 'ကျွန်ုပ်တို့အကြောင်း', 'Services': 'ဝန်ဆောင်မှုများ', 'Work': 'လက်ရာများ', 'Insights': 'အတွေးအမြင်များ', 'Client portal': 'ဖောက်သည်ပေါ်တယ်', 'Start a project': 'ပရောဂျက်စတင်ရန်', 'Language': 'ဘာသာစကား', 'Display and language preferences': 'မြင်ကွင်းနှင့် ဘာသာစကားရွေးချယ်မှု', 'Switch to light mode': 'အလင်းမုဒ်သို့ ပြောင်းရန်', 'Switch to dark mode': 'အမှောင်မုဒ်သို့ ပြောင်းရန်',
      'Creative advertising & digital marketing agency across Southeast Asia': 'အရှေ့တောင်အာရှတစ်ဝှမ်း ဝန်ဆောင်မှုပေးသော ဖန်တီးမှုကြော်ငြာနှင့် ဒစ်ဂျစ်တယ်မားကတ်တင်း အေဂျင်စီ', 'We make brands': 'အမှတ်တံဆိပ်များကို', 'impossible to ignore.': 'လျစ်လျူရှုမရအောင် ဖန်တီးပေးပါသည်။',
      'Based in Yangon, we create brand strategy, visual identity, campaigns, social media, content and websites for ambitious businesses in Myanmar and beyond.': 'ရန်ကုန်အခြေစိုက် WellMax သည် မြန်မာနိုင်ငံနှင့် နိုင်ငံတကာရှိ တိုးတက်လိုသော လုပ်ငန်းများအတွက် အမှတ်တံဆိပ်မဟာဗျူဟာ၊ ပုံရိပ်၊ ကမ်ပိန်း၊ ဆိုရှယ်မီဒီယာ၊ အကြောင်းအရာနှင့် ဝဘ်ဆိုဒ်များကို ဖန်တီးပေးပါသည်။',
      'Explore our work': 'ကျွန်ုပ်တို့၏လက်ရာများ ကြည့်ရန်', 'What we do': 'ကျွန်ုပ်တို့၏ဝန်ဆောင်မှု', 'Selected services': 'ရွေးချယ်ထားသော ဝန်ဆောင်မှုများ', 'Brand identity': 'အမှတ်တံဆိပ်ပုံရိပ်', 'Campaigns': 'ကမ်ပိန်းများ', 'Digital': 'ဒစ်ဂျစ်တယ်', 'Content': 'အကြောင်းအရာ',
      'Brand strategy': 'အမှတ်တံဆိပ်မဟာဗျူဟာ', 'Creative design': 'ဖန်တီးမှုဒီဇိုင်း', 'Digital experiences': 'ဒစ်ဂျစ်တယ်အတွေ့အကြုံ', 'WellMax in motion': 'WellMax ရှေ့ဆက်နေသည်', 'Growing together': 'အတူတကွ တိုးတက်မည်', 'Clients & users': 'ဖောက်သည်နှင့် အသုံးပြုသူများ', 'Creative staff': 'ဖန်တီးမှုအဖွဲ့', 'Projects delivered': 'ပြီးစီးပရောဂျက်များ', 'Selected collaborations': 'ရွေးချယ်ထားသော ပူးပေါင်းမှုများ',
      '01 · Who we are': '01 · ကျွန်ုပ်တို့အကြောင်း', 'Creative thinking.': 'ဖန်တီးမှုအတွေး။', 'Commercial impact.': 'စီးပွားရေးအကျိုးသက်ရောက်မှု။', 'WellMax brings strategy, storytelling and design together to help brands find their voice, earn attention and build meaningful connections.': 'WellMax သည် မဟာဗျူဟာ၊ ဇာတ်လမ်းပြောခြင်းနှင့် ဒီဇိုင်းတို့ကို ပေါင်းစပ်ကာ အမှတ်တံဆိပ်များ၏ ကိုယ်ပိုင်အသံကို ရှာဖွေပြီး အာရုံစိုက်မှုနှင့် အဓိပ္ပာယ်ရှိသော ဆက်သွယ်မှုများ ရရှိစေပါသည်။', 'We work as an extension of your team—from the first idea to the final launch.': 'ပထမဆုံးအကြံအစည်မှ စတင်ဖြန့်ချိသည့်အထိ သင့်အဖွဲ့၏ အစိတ်အပိုင်းတစ်ခုကဲ့သို့ ပူးပေါင်းလုပ်ကိုင်ပါသည်။', 'Meet WellMax': 'WellMax ကို သိရှိရန်', 'Creative support': 'ဖန်တီးမှုအကူအညီ', 'Core services': 'အဓိကဝန်ဆောင်မှုများ', 'Dedicated team': 'သီးသန့်အဖွဲ့',
      '02 · Capabilities': '02 · ကျွမ်းကျင်မှုများ', 'Everything your brand': 'သင့်အမှတ်တံဆိပ်အတွက်', 'needs to': 'လိုအပ်သမျှဖြင့်', 'take flight.': 'ပျံသန်းစေမည်။', 'From first impression to lasting relationship, we build connected brand experiences that perform.': 'ပထမဆုံးအထင်အမြင်မှ ရေရှည်ဆက်ဆံရေးအထိ ထိရောက်သော အမှတ်တံဆိပ်အတွေ့အကြုံကို ဖန်တီးပေးပါသည်။',
      'Brand Strategy & Identity': 'အမှတ်တံဆိပ်မဟာဗျူဟာနှင့် ပုံရိပ်', 'Graphic & Packaging Design': 'ဂရပ်ဖစ်နှင့် ထုပ်ပိုးမှုဒီဇိုင်း', 'Digital & Social Marketing': 'ဒစ်ဂျစ်တယ်နှင့် ဆိုရှယ်မားကတ်တင်း', 'Web Design & Content': 'ဝဘ်ဒီဇိုင်းနှင့် အကြောင်းအရာ', 'View all services': 'ဝန်ဆောင်မှုအားလုံး ကြည့်ရန်',
      '03 · Selected work': '03 · ရွေးချယ်ထားသော လက်ရာများ', 'Designed to make a difference.': 'ကွဲပြားမှုဖြစ်စေရန် ဒီဇိုင်းပြုလုပ်ထားသည်။', 'A selection of visual stories, campaigns and brand moments created by WellMax.': 'WellMax ဖန်တီးထားသော အမြင်ဇာတ်လမ်းများ၊ ကမ်ပိန်းများနှင့် အမှတ်တံဆိပ်အခိုက်အတန့်များ။', 'All work': 'လက်ရာအားလုံး', 'Social media': 'ဆိုရှယ်မီဒီယာ', 'View': 'ကြည့်ရန်',
      '04 · How we work': '04 · လုပ်ကိုင်ပုံ', 'Simple process.': 'ရိုးရှင်းသော လုပ်ငန်းစဉ်။', 'Serious momentum.': 'ခိုင်မာသော အရှိန်အဟုန်။', 'Discover': 'လေ့လာရန်', 'Define': 'သတ်မှတ်ရန်', 'Create': 'ဖန်တီးရန်', 'Launch': 'စတင်ဖြန့်ချိရန်', 'We listen, research and define what success looks like.': 'ကျွန်ုပ်တို့ နားထောင်၊ လေ့လာပြီး အောင်မြင်မှုကို အတူတကွ သတ်မှတ်ပါသည်။', 'We turn insight into a focused creative direction.': 'သိမြင်မှုကို ရှင်းလင်းသော ဖန်တီးမှုလမ်းကြောင်းသို့ ပြောင်းလဲပါသည်။', 'We design, refine and build every brand touchpoint.': 'အမှတ်တံဆိပ်ထိတွေ့မှုတိုင်းကို ဒီဇိုင်းဆွဲ၊ မွမ်းမံပြီး တည်ဆောက်ပါသည်။', 'We deliver, activate and help your idea take flight.': 'အကြံအစည်ကို အကောင်အထည်ဖော်ပြီး ရှေ့သို့ပျံသန်းနိုင်အောင် ကူညီပါသည်။',
      '05 · Ideas & insights': '05 · အကြံအစည်နှင့် အတွေးအမြင်များ', 'Good thinking, shared.': 'ကောင်းမွန်သောအတွေးများကို မျှဝေခြင်း။', 'All insights': 'အတွေးအမြင်အားလုံး', 'Have a project in mind?': 'စိတ်ကူးထားသော ပရောဂျက်ရှိပါသလား။', 'Let’s make': 'အတူတကွ', 'something fly.': 'အကြံအစည်ကို ပျံသန်းစို့။', 'Start a conversation': 'စကားစတင်ပြောရန်', 'Direct contact': 'တိုက်ရိုက်ဆက်သွယ်ရန်', 'Email us': 'အီးမေးလ်ပို့ရန်',
      'About WellMax': 'WellMax အကြောင်း', 'Small team.': 'အဖွဲ့ငယ်။', 'Big brand energy.': 'ကြီးမားသော အမှတ်တံဆိပ်စွမ်းအား။', 'Our point of view': 'ကျွန်ုပ်တို့၏အမြင်', 'Brands grow when ideas connect.': 'အကြံအစည်များ ချိတ်ဆက်သောအခါ အမှတ်တံဆိပ်များ တိုးတက်သည်။', 'What drives us': 'ကျွန်ုပ်တို့ကို ရှေ့ဆက်စေသောအရာ', 'How we show up.': 'ကျွန်ုပ်တို့၏ လုပ်ဆောင်ပုံ။', 'Curious': 'စူးစမ်းလိုစိတ်', 'Clear': 'ရှင်းလင်းမှု', 'Brave': 'ရဲရင့်မှု', 'Together': 'အတူတကွ', 'Ready to move?': 'ရှေ့ဆက်ရန် အသင့်ဖြစ်ပြီလား။', 'Let’s build what’s next.': 'နောက်တစ်ဆင့်ကို အတူတည်ဆောက်စို့။', 'Talk to us': 'ဆက်သွယ်ရန်',
      'Built to make': 'အမှတ်တံဆိပ်များ', 'brands perform.': 'ထိရောက်စေရန် ဖန်တီးထားသည်။', 'Capabilities': 'ကျွမ်းကျင်မှုများ', 'Social Media Marketing': 'ဆိုရှယ်မီဒီယာမားကတ်တင်း', 'Paid Media & Email': 'အခကြေးငွေမီဒီယာနှင့် အီးမေးလ်', 'Website Design': 'ဝဘ်ဆိုဒ်ဒီဇိုင်း', 'Copy & Content': 'စာသားနှင့် အကြောင်းအရာ', 'Flexible collaboration': 'လိုက်လျောညီထွေ ပူးပေါင်းမှု', 'One project or ongoing partnership.': 'ပရောဂျက်တစ်ခု သို့မဟုတ် ရေရှည်ပူးပေါင်းမှု။', 'Sprint': 'အမြန်ပရောဂျက်', 'Project': 'ပရောဂျက်', 'Partner': 'မိတ်ဖက်', 'Campaign': 'ကမ်ပိန်း', 'Have a challenge?': 'စိန်ခေါ်မှုရှိပါသလား။', 'Let’s solve it creatively.': 'ဖန်တီးမှုဖြင့် ဖြေရှင်းကြစို့။',
      'Research, positioning, naming, identity design and practical brand systems.': 'သုတေသန၊ နေရာချထားမှု၊ အမည်ပေးခြင်း၊ ပုံရိပ်ဒီဇိုင်းနှင့် လက်တွေ့အသုံးချနိုင်သော အမှတ်တံဆိပ်စနစ်များ။', 'Campaigns, publications, packaging and every visual touchpoint in between.': 'ကမ်ပိန်း၊ ပုံနှိပ်ထုတ်ဝေမှု၊ ထုပ်ပိုးမှုနှင့် မြင်ကွင်းထိတွေ့မှုအားလုံး။', 'Channel strategy, content creation, community management and reporting.': 'ချန်နယ်မဟာဗျူဟာ၊ အကြောင်းအရာဖန်တီးမှု၊ အသိုင်းအဝိုင်းစီမံခန့်ခွဲမှုနှင့် အစီရင်ခံမှု။', 'Targeted campaigns that turn reach into meaningful and measurable action.': 'ရောက်ရှိမှုကို အဓိပ္ပာယ်ရှိပြီး တိုင်းတာနိုင်သော လုပ်ဆောင်ချက်အဖြစ် ပြောင်းလဲပေးသည့် ပစ်မှတ်ထားကမ်ပိန်းများ။', 'Responsive, user-friendly digital experiences built around clear goals.': 'ရှင်းလင်းသော ရည်မှန်းချက်အပေါ် အခြေခံသည့် တုံ့ပြန်မှုမြန်ပြီး အသုံးပြုရလွယ်ကူသော ဒစ်ဂျစ်တယ်အတွေ့အကြုံ။', 'Brand voice, web copy and content systems that make your message land.': 'သင့်မက်ဆေ့ချ် ထိရောက်စေရန် အမှတ်တံဆိပ်အသံ၊ ဝဘ်စာသားနှင့် အကြောင်းအရာစနစ်များ။',
      'Bring us your': 'သင့်၏ကြီးမားသော', 'big ambition.': 'ရည်မှန်းချက်ကို ပြောပြပါ။', 'Email WellMax': 'WellMax သို့ အီးမေးလ်ပို့ရန်', 'Project enquiry': 'ပရောဂျက်စုံစမ်းရန်', 'Start with a clear brief.': 'ရှင်းလင်းသော အကျဉ်းချုပ်ဖြင့် စတင်ပါ။', 'Your name': 'သင့်အမည်', 'Company or brand': 'ကုမ္ပဏီ သို့မဟုတ် အမှတ်တံဆိပ်', 'Email address': 'အီးမေးလ်လိပ်စာ', 'Service needed': 'လိုအပ်သောဝန်ဆောင်မှု', 'Choose a service': 'ဝန်ဆောင်မှုရွေးရန်', 'Approximate budget': 'ခန့်မှန်းဘတ်ဂျက်', 'Prefer not to say': 'မဖော်ပြလိုသေးပါ', 'Tell us about the project': 'ပရောဂျက်အကြောင်း ပြောပြပါ', 'Prepare enquiry': 'စုံစမ်းစာ ပြင်ဆင်ရန်', 'Follow WellMax': 'WellMax ကို လိုက်ရန်',
      'WellMax insights': 'WellMax အတွေးအမြင်များ', 'Ideas for brands': 'အမှတ်တံဆိပ်များအတွက် အကြံအစည်များ', 'ready to move.': 'ရှေ့ဆက်ရန် အသင့်။', 'Read article': 'ဆောင်းပါးဖတ်ရန်', 'Need a creative partner?': 'ဖန်တီးမှုမိတ်ဖက် လိုအပ်ပါသလား။', 'Turn insight into impact.': 'အတွေးအမြင်မှ အကျိုးသက်ရောက်မှုသို့။', 'Back to top': 'အပေါ်သို့ ပြန်ရန်'
    }
  };

  // Shared controls and page copy; each row has English, Chinese, Thai and Burmese.
  var additionalTranslations = [
    ["Designed to make", "以设计创造", "ออกแบบเพื่อสร้าง", "ဒီဇိုင်းဖြင့် ဖန်တီးမည်"],
    ["difference.", "非凡影响。", "ความแตกต่าง", "ကွဲပြားမှုကို။"],
    ["Good thinking,", "好想法，", "ไอเดียดี ๆ", "ကောင်းမွန်သော အတွေးအမြင်များ၊"],
    ["shared.", "共同分享。", "แบ่งปันกัน", "အတူမျှဝေကြမည်။"],
    ["Ideas that move", "推动", "ไอเดียที่ขับเคลื่อน", "ရှေ့သို့ တွန်းပို့မည့် အကြံဉာဏ်များ"],
    ["Brands forward.", "品牌前行的创意。", "แบรนด์ให้ก้าวหน้า", "အမှတ်တံဆိပ်များအတွက်။"],
    ["Content built to", "打造令人", "สร้างคอนเทนต์ให้", "အာရုံစိုက်စေမည့် အကြောင်းအရာ"],
    ["stop the scroll.", "驻足的内容。", "หยุดเลื่อนดู", "ဖန်တီးခြင်း။"],
    ["made to be noticed.", "为吸引关注而生。", "สร้างมาให้โดดเด่น", "သတိပြုမိစေရန် ဖန်တီးထားသည်။"],
    ["Brands grow when", "品牌因", "แบรนด์เติบโตเมื่อ", "အမှတ်တံဆိပ်များ တိုးတက်လာသည်"],
    ["ideas connect.", "创意相连而成长。", "ไอเดียเชื่อมโยงกัน", "အကြံဉာဏ်များ ပေါင်းစပ်သောအခါ။"],
    ["Let’s build what’s", "让我们共同创造", "มาร่วมสร้าง", "အတူတကွ ဖန်တီးကြမည်"],
    ["next.", "未来。", "สิ่งต่อไป", "အနာဂတ်ကို။"],
    ["One project or", "单个项目或", "โปรเจกต์เดียวหรือ", "ပရောဂျက်တစ်ခု သို့မဟုတ်"],
    ["ongoing partnership.", "长期合作。", "ความร่วมมือระยะยาว", "ရေရှည်ပူးပေါင်းဆောင်ရွက်မှု။"],
    ["Let’s solve it", "让我们用创意", "มาร่วมแก้ปัญหา", "အတူတကွ ဖြေရှင်းကြမည်"],
    ["creatively.", "解决问题。", "อย่างสร้างสรรค์", "ဖန်တီးမှုဖြင့်။"],
    ["Start with a", "从一份", "เริ่มต้นด้วย", "စတင်ကြပါစို့"],
    ["clear brief.", "清晰的项目简报开始。", "บรีฟที่ชัดเจน", "ရှင်းလင်းသည့် လုပ်ငန်းအကျဉ်းချုပ်ဖြင့်။"],
    ["ready to", "准备好", "พร้อมที่จะ", "အဆင်သင့်ဖြစ်နေသော"],
    ["move.", "迈步向前。", "ก้าวไปข้างหน้า", "ရှေ့သို့ တိုးတက်ရန်။"],
    ["Turn insight into", "将洞察转化为", "เปลี่ยนข้อมูลเชิงลึกให้เป็น", "အတွေးအမြင်များကို"],
    ["impact.", "实际影响力。", "ผลลัพธ์ที่จับต้องได้", "လက်တွေ့ရလဒ် ဖြစ်လာစေပါ။"],
    ["App privacy", "应用隐私政策", "ความเป็นส่วนตัวของแอป", "အက်ပ် ကိုယ်ရေးလုံခြုံမှု"],
    ["Language", "语言", "ภาษา", "ဘာသာစကား"],
    ["Primary navigation", "主导航", "เมนูหลัก", "အဓိက လမ်းညွှန်မီနူး"],
    ["WellMax home", "WellMax 首页", "หน้าแรก WellMax", "WellMax ပင်မစာမျက်နှာ"],
    ["WellMax impact numbers", "WellMax 影响力数据", "ตัวเลขผลลัพธ์ของ WellMax", "WellMax ၏ အကျိုးသက်ရောက်မှု ကိန်းဂဏန်းများ"],
    ["Selected WellMax collaborations", "WellMax 精选合作案例", "ผลงานความร่วมมือเด่นของ WellMax", "WellMax ၏ ရွေးချယ်ထားသော ပူးပေါင်းလက်ရာများ"],
    ["WellMax on Facebook", "WellMax 的 Facebook 主页", "WellMax บน Facebook", "WellMax ၏ Facebook"],
    ["WellMax on Instagram", "WellMax 的 Instagram 主页", "WellMax บน Instagram", "WellMax ၏ Instagram"],
    ["WellMax on TikTok", "WellMax 的 TikTok 主页", "WellMax บน TikTok", "WellMax ၏ TikTok"],
    ["WellMax Advertising Media. All rights reserved.", "WellMax Advertising Media。保留所有权利。", "WellMax Advertising Media สงวนลิขสิทธิ์", "WellMax Advertising Media။ မူပိုင်ခွင့်အားလုံး ရယူထားသည်။"],
    ["Campaign focus", "营销重点", "จุดเน้นแคมเปญ", "ကမ်ပိန်း အဓိကဦးတည်ချက်"],
    ["Campaign posters", "营销海报", "โปสเตอร์แคมเปญ", "ကမ်ပိန်း ပိုစတာများ"],
    ["Campaign poster navigation", "营销海报导航", "เมนูโปสเตอร์แคมเปญ", "ကမ်ပိန်း ပိုစတာ လမ်းညွှန်"],
    ["Choose a poster", "选择海报", "เลือกโปสเตอร์", "ပိုစတာ ရွေးချယ်ပါ"],
    ["Close poster preview", "关闭海报预览", "ปิดตัวอย่างโปสเตอร์", "ပိုစတာ အစမ်းကြည့်ခြင်းကို ပိတ်ပါ"],
    ["Next poster", "下一张海报", "โปสเตอร์ถัดไป", "နောက်ပိုစတာ"],
    ["Previous poster", "上一张海报", "โปสเตอร์ก่อนหน้า", "ယခင်ပိုစတာ"],
    ["Filter portfolio", "筛选作品", "กรองผลงาน", "လက်ရာများ စိစစ်ရွေးချယ်ရန်"],
    ["Print-ready design", "可直接印刷的设计", "ดีไซน์พร้อมพิมพ์", "ပုံနှိပ်ရန် အသင့်ဖြစ်သော ဒီဇိုင်း"],
    ["Social adaptation", "社交媒体适配", "การปรับใช้บนโซเชียล", "လူမှုကွန်ရက်အတွက် လိုက်လျောညီထွေ ပြင်ဆင်မှု"],
    ["Social media campaign gallery", "社交媒体营销图库", "แกลเลอรีแคมเปญโซเชียล", "လူမှုကွန်ရက် ကမ်ပိန်း ပြခန်း"],
    ["Social media campaign", "社交媒体营销", "แคมเปญโซเชียลมีเดีย", "လူမှုကွန်ရက် ကမ်ပိန်း"],
    ["Art direction", "艺术指导", "กำกับศิลป์", "အနုပညာ လမ်းညွှန်မှု"],
    ["Automotive social media", "汽车社交媒体营销", "โซเชียลมีเดียสำหรับยานยนต์", "မော်တော်ယာဉ် လူမှုကွန်ရက် မားကတ်တင်း"],
    ["Bilingual communication", "双语传播", "การสื่อสารสองภาษา", "ဘာသာစကားနှစ်မျိုးဖြင့် ဆက်သွယ်မှု"],
    ["Community", "社群", "ชุมชน", "အသိုင်းအဝိုင်း"],
    ["Content systems", "内容体系", "ระบบคอนเทนต์", "အကြောင်းအရာ စနစ်များ"],
    ["Corporate identity", "企业形象", "อัตลักษณ์องค์กร", "လုပ်ငန်း အမှတ်တံဆိပ်ပုံရိပ်"],
    ["Education branding", "教育品牌建设", "การสร้างแบรนด์การศึกษา", "ပညာရေး အမှတ်တံဆိပ် တည်ဆောက်မှု"],
    ["Food & beverage campaign", "餐饮营销", "แคมเปญอาหารและเครื่องดื่ม", "အစားအသောက်နှင့် အဖျော်ယမကာ ကမ်ပိန်း"],
    ["Identity exploration", "品牌识别探索", "การสำรวจอัตลักษณ์", "အမှတ်တံဆိပ် ပုံရိပ် ရှာဖွေမှု"],
    ["Integrated campaign", "整合营销", "แคมเปญแบบบูรณาการ", "ပေါင်းစပ် မားကတ်တင်း ကမ်ပိန်း"],
    ["Promotion campaign artwork", "促销活动设计", "งานออกแบบภาพโปรโมชัน", "ပရိုမိုးရှင်း ကမ်ပိန်း ဒီဇိုင်း"],
    ["Promotion design", "促销设计", "ดีไซน์โปรโมชัน", "ပရိုမိုးရှင်း ဒီဇိုင်း"],
    ["Promotional strategy", "促销策略", "กลยุทธ์โปรโมชัน", "ပရိုမိုးရှင်း မဟာဗျူဟာ"],
    ["Restaurant Campaigns", "餐厅营销", "แคมเปญร้านอาหาร", "စားသောက်ဆိုင် ကမ်ပိန်းများ"],
    ["Strategy", "战略", "กลยุทธ์", "မဟာဗျူဟာ"],
    ["CAMPAIGN REACH", "营销触达", "การเข้าถึงแคมเปญ", "ကမ်ပိန်း ရောက်ရှိမှု"],
    ["MAKE NOISE", "引发关注", "สร้างกระแส", "လူသိများစေပါ"],
    ["STRATEGY · DESIGN · DIGITAL ·", "战略 · 设计 · 数字 ·", "กลยุทธ์ · ดีไซน์ · ดิจิทัล ·", "မဟာဗျူဟာ · ဒီဇိုင်း · ဒစ်ဂျစ်တယ် ·"],
    ["CREATE", "创造", "สร้างสรรค์", "ဖန်တီးမှု"],
    ["IDEA", "创意", "ไอเดีย", "အကြံဉာဏ်"],
    ["IDEAS", "创意", "ไอเดีย", "အကြံဉာဏ်များ"],
    ["IMPACT", "影响力", "ผลลัพธ์", "အကျိုးသက်ရောက်မှု"],
    ["BRAND MOMENTUM", "品牌增长动力", "พลังขับเคลื่อนแบรนด์", "အမှတ်တံဆိပ် တိုးတက်မှု"],
    ["SOCIAL", "社交媒体", "โซเชียล", "လူမှုကွန်ရက်"],
    ["HELLO!", "您好！", "สวัสดี!", "မင်္ဂလာပါ။"],
    ["LET’S GO", "即刻出发", "เริ่มกันเลย", "စတင်ကြစို့"],
    ["NEW BRIEF", "新项目简报", "บรีฟใหม่", "လုပ်ငန်းအကျဉ်းချုပ်အသစ်"],
    ["✦ IDEA", "✦ 创意", "✦ ไอเดีย", "✦ အကြံဉာဏ်"],
    ["Animated Xideju logo concepts", "Xideju 标识动画概念", "แนวคิดโลโก้เคลื่อนไหวของ Xideju", "Xideju လှုပ်ရှားပုံ လိုဂို အယူအဆများ"],
    ["01 · Dumpling mark", "01 · 饺子标志", "01 · สัญลักษณ์เกี๊ยว", "01 · ဖက်ထုပ် အမှတ်အသား"],
    ["02 · Character mascot", "02 · 卡通吉祥物", "02 · มาสคอตตัวละคร", "02 · ကာတွန်း ကိုယ်စားပြုသင်္ကေတ"],
    ["03 · Brush lettering", "03 · 毛笔字体", "03 · ตัวอักษรพู่กัน", "03 · စုတ်တံ လက်ရေးစာ"],
    ["04 · Heritage seal", "04 · 传统印章", "04 · ตราประทับดั้งเดิม", "04 · ရိုးရာ တံဆိပ်တုံး"],
    ["05 · Circular badge", "05 · 圆形徽章", "05 · ตราวงกลม", "05 · စက်ဝိုင်း တံဆိပ်"],
    ["06 · Store emblem", "06 · 门店徽标", "06 · ตราร้านค้า", "06 · ဆိုင် အမှတ်တံဆိပ်"],
    ["07 · Orange signature", "07 · 橙色标识", "07 · เอกลักษณ์สีส้ม", "07 · လိမ္မော်ရောင် အမှတ်အသား"],
    ["08 · Fresh seal", "08 · 清新印章", "08 · ตราประทับสดใหม่", "08 · လန်းဆန်းသည့် တံဆိပ်တုံး"],
    ["09 · Bold signature", "09 · 醒目标识", "09 · เอกลักษณ์โดดเด่น", "09 · ထင်ရှားသော အမှတ်အသား"],
    ["7 types of digital marketing commonly used by businesses", "企业常用的7种数字营销方式", "การตลาดดิจิทัล 7 รูปแบบที่ธุรกิจนิยมใช้", "လုပ်ငန်းများ အသုံးများသည့် ဒစ်ဂျစ်တယ် မားကတ်တင်း ၇ မျိုး"],
    ["8 ways a digital agency can help your small business", "数字营销机构助力小企业的8种方式", "8 วิธีที่เอเจนซีดิจิทัลช่วยธุรกิจขนาดเล็กของคุณได้", "ဒစ်ဂျစ်တယ် အေဂျင်စီက သင့်လုပ်ငန်းငယ်ကို ကူညီနိုင်သည့် နည်းလမ်း ၈ ခု"],
    ["Digital marketing: the ultimate beginner’s guide", "数字营销：新手全面指南", "การตลาดดิจิทัล: คู่มือฉบับสมบูรณ์สำหรับมือใหม่", "ဒစ်ဂျစ်တယ် မားကတ်တင်း - အခြေခံလေ့လာသူများအတွက် ပြည့်စုံသော လမ်းညွှန်"],
    ["Business growth · Agency guide", "业务增长 · 机构指南", "การเติบโตของธุรกิจ · คู่มือเอเจนซี", "လုပ်ငန်း တိုးတက်မှု · အေဂျင်စီ လမ်းညွှန်"],
    ["Digital marketing · Beginner guide", "数字营销 · 入门指南", "การตลาดดิจิทัล · คู่มือสำหรับมือใหม่", "ဒစ်ဂျစ်တယ် မားကတ်တင်း · အခြေခံ လမ်းညွှန်"],
    ["Digital marketing · Practical guide", "数字营销 · 实用指南", "การตลาดดิจิทัล · คู่มือปฏิบัติ", "ဒစ်ဂျစ်တယ် မားကတ်တင်း · လက်တွေ့ လမ်းညွှန်"],
    ["Positioning, naming, visual identity and brand systems built for recognition.", "通过定位、命名、视觉识别和品牌体系打造辨识度。", "การวางตำแหน่ง ตั้งชื่อ อัตลักษณ์ภาพ และระบบแบรนด์เพื่อสร้างการจดจำ", "မှတ်မိလွယ်စေရန် နေရာသတ်မှတ်မှု၊ အမည်ပေးခြင်း၊ အမြင်ဆိုင်ရာ ပုံရိပ်နှင့် အမှတ်တံဆိပ်စနစ်များ။"],
    ["Distinctive print, campaign and packaging design that turns attention into action.", "以独特的印刷品、营销和包装设计，将关注转化为行动。", "งานออกแบบสิ่งพิมพ์ แคมเปญ และบรรจุภัณฑ์ที่โดดเด่น เปลี่ยนความสนใจเป็นการลงมือทำ", "ထူးခြားသော ပုံနှိပ်၊ ကမ်ပိန်းနှင့် ထုပ်ပိုးမှု ဒီဇိုင်းများဖြင့် စိတ်ဝင်စားမှုကို လက်တွေ့လုပ်ဆောင်မှုအဖြစ် ပြောင်းလဲပေးသည်။"],
    ["Content, communities, paid campaigns and email journeys designed for growth.", "为增长打造内容、社群、付费营销和电子邮件营销流程。", "คอนเทนต์ ชุมชน แคมเปญแบบชำระเงิน และเส้นทางอีเมลที่ออกแบบเพื่อการเติบโต", "တိုးတက်မှုအတွက် ဖန်တီးထားသည့် အကြောင်းအရာ၊ အသိုင်းအဝိုင်း၊ အခပေး ကမ်ပိန်းနှင့် အီးမေးလ် ဆက်သွယ်မှု။"],
    ["Responsive websites and clear copy that make every interaction feel effortless.", "响应式网站配合清晰文案，让每次互动轻松自然。", "เว็บไซต์ที่รองรับทุกหน้าจอและข้อความที่ชัดเจน ทำให้ทุกการใช้งานง่ายดาย", "တုံ့ပြန်မှုကောင်းသော ဝက်ဘ်ဆိုက်နှင့် ရှင်းလင်းသည့် စာသားများဖြင့် အသုံးပြုမှု လွယ်ကူစေသည်။"],
    ["A vibrant promotional system designed to turn food offers into immediate visual impact across print and digital placements.", "鲜活的促销体系，让餐饮优惠在印刷及数字渠道中迅速吸引关注。", "ระบบโปรโมชันที่มีชีวิตชีวา ทำให้ข้อเสนออาหารโดดเด่นทันทีทั้งสื่อสิ่งพิมพ์และดิจิทัล", "ပုံနှိပ်နှင့် ဒစ်ဂျစ်တယ် မီဒီယာများပေါ်တွင် အစားအသောက် ကမ်းလှမ်းချက်များကို ချက်ချင်း ထင်ရှားစေမည့် အသက်ဝင်သော ပရိုမိုးရှင်းစနစ်။"],
    ["Always-on social creative shaped for culture, conversation and the speed of the feed.", "持续创作贴合文化、对话和社交信息流节奏的内容。", "คอนเทนต์โซเชียลต่อเนื่องที่สอดคล้องกับวัฒนธรรม บทสนทนา และความเร็วของฟีด", "ယဉ်ကျေးမှု၊ အပြန်အလှန် ပြောဆိုမှုနှင့် သတင်းစီးဆင်းမှုနှုန်းတို့နှင့် ကိုက်ညီသော စဉ်ဆက်မပြတ် လူမှုကွန်ရက် ဖန်တီးမှု။"],
    ["Food promotion designed for immediate attention and action.", "迅速吸引关注并推动行动的餐饮促销设计。", "โปรโมชันอาหารที่ออกแบบเพื่อดึงดูดความสนใจและกระตุ้นการตัดสินใจทันที", "ချက်ချင်း အာရုံစိုက်၍ တုံ့ပြန်လုပ်ဆောင်စေမည့် အစားအသောက် ပရိုမိုးရှင်း ဒီဇိုင်း။"],
    ["Nine logo directions developed as one evolving food-and-culture identity system.", "九种标识方向组成一个不断发展的饮食文化品牌体系。", "แนวทางโลโก้เก้าแบบที่พัฒนาเป็นระบบอัตลักษณ์อาหารและวัฒนธรรมเดียวกัน", "အစားအသောက်နှင့် ယဉ်ကျေးမှု အမှတ်တံဆိပ်စနစ်တစ်ခုအဖြစ် ဖွံ့ဖြိုးလာသည့် လိုဂို လမ်းကြောင်း ကိုးမျိုး။"],
    ["Tell us what you are building, where you need help and what success should look like.", "请告诉我们您正在打造什么、需要哪些帮助，以及您期望的成果。", "บอกเราว่าคุณกำลังสร้างอะไร ต้องการความช่วยเหลือด้านใด และความสำเร็จที่คาดหวังคืออะไร", "သင် ဖန်တီးနေသည့်အရာ၊ အကူအညီလိုအပ်သည့် နေရာနှင့် မျှော်မှန်းထားသည့် အောင်မြင်မှုတို့ကို ပြောပြပါ။"],
    ["Explore WellMax services", "了解 WellMax 服务", "สำรวจบริการของ WellMax", "WellMax ဝန်ဆောင်မှုများကို ကြည့်ရှုပါ"],
    ["Copy & content", "文案与内容", "ข้อความและคอนเทนต์", "စာသားနှင့် အကြောင်းအရာ"],
    ["Website design", "网站设计", "ออกแบบเว็บไซต์", "ဝက်ဘ်ဆိုက် ဒီဇိုင်း"],
    ["We are Yangon-based strategists, designers and digital thinkers who believe the strongest ideas are clear, brave and built to move people.", "我们是来自仰光的战略策划师、设计师与数字创意团队，相信最有力的创意清晰、大胆，并能打动人心。", "เราคือนักกลยุทธ์ นักออกแบบ และนักคิดดิจิทัลจากย่างกุ้ง เชื่อว่าไอเดียทรงพลังต้องชัดเจน กล้าหาญ และเข้าถึงผู้คน", "ကျွန်ုပ်တို့သည် ရန်ကုန်အခြေစိုက် မဟာဗျူဟာရှင်များ၊ ဒီဇိုင်နာများနှင့် ဒစ်ဂျစ်တယ် ဖန်တီးသူများဖြစ်ပြီး အကောင်းဆုံးအကြံဉာဏ်များသည် ရှင်းလင်း၊ ရဲရင့်၍ လူတို့၏စိတ်ကို ထိမိရမည်ဟု ယုံကြည်ပါသည်။"],
    ["We ask better questions before reaching for answers.", "在寻求答案之前，我们先提出更好的问题。", "เราตั้งคำถามที่ดีก่อนมองหาคำตอบ", "အဖြေမရှာမီ ပိုကောင်းသော မေးခွန်းများကို ကျွန်ုပ်တို့ မေးမြန်းသည်။"],
    ["We create distinctive work instead of blending into the category.", "我们创造独特作品，而不是随波逐流。", "เราสร้างผลงานที่โดดเด่นแทนการกลมกลืนไปกับตลาด", "စျေးကွက်အတွင်း ရောနှောပျောက်ကွယ်မည့်အစား ထူးခြားသော လက်ရာများကို ဖန်တီးသည်။"],
    ["We remove noise and make every idea easy to understand.", "我们去除冗余，让每个创意易于理解。", "เราตัดสิ่งรบกวนออกเพื่อให้ทุกไอเดียเข้าใจง่าย", "မလိုအပ်သောအရာများကို ဖယ်ရှား၍ အကြံဉာဏ်တိုင်း နားလည်လွယ်စေသည်။"],
    ["We work openly, closely and without unnecessary layers.", "我们以开放、紧密、高效的方式开展合作。", "เราทำงานอย่างเปิดเผย ใกล้ชิด และไม่มีขั้นตอนที่ไม่จำเป็น", "ပွင့်လင်းစွာ၊ ရင်းနှီးစွာနှင့် မလိုအပ်သော အဆင့်များမရှိဘဲ အလုပ်လုပ်သည်။"],
    ["We bring brand strategy, visual identity, campaign design, social media marketing, website design and content creation into one connected creative process—from the first insight to launch.", "我们将品牌战略、视觉识别、活动设计、社交媒体营销、网站设计和内容创作整合为从洞察到发布的一体化创意流程。", "เราผสานกลยุทธ์แบรนด์ อัตลักษณ์ภาพ การออกแบบแคมเปญ การตลาดโซเชียล เว็บไซต์ และการสร้างคอนเทนต์เป็นกระบวนการเดียว ตั้งแต่ข้อมูลเชิงลึกจนถึงการเปิดตัว", "အမှတ်တံဆိပ် မဟာဗျူဟာ၊ အမြင်ဆိုင်ရာ ပုံရိပ်၊ ကမ်ပိန်း ဒီဇိုင်း၊ လူမှုကွန်ရက် မားကတ်တင်း၊ ဝက်ဘ်ဆိုက် ဒီဇိုင်းနှင့် အကြောင်းအရာဖန်တီးမှုတို့ကို အစပြုလေ့လာမှုမှ စတင်မိတ်ဆက်ချိန်ထိ တစ်ဆက်တည်း ပေါင်းစည်းဆောင်ရွက်သည်။"],
    ["WellMax is a creative advertising and digital marketing agency in Yangon helping businesses across Myanmar build distinctive brands and stronger customer connections.", "WellMax 是一家位于仰光的创意广告和数字营销机构，帮助缅甸各地的企业打造独特品牌，建立更紧密的客户联系。", "WellMax คือเอเจนซีโฆษณาสร้างสรรค์และการตลาดดิจิทัลในย่างกุ้ง ช่วยธุรกิจทั่วเมียนมาสร้างแบรนด์ที่โดดเด่นและความสัมพันธ์กับลูกค้าที่แข็งแกร่ง", "WellMax သည် ရန်ကုန်အခြေစိုက် ဖန်တီးမှုကြော်ငြာနှင့် ဒစ်ဂျစ်တယ် မားကတ်တင်း အေဂျင်စီဖြစ်ပြီး မြန်မာနိုင်ငံတစ်ဝှမ်း လုပ်ငန်းများကို ထူးခြားသော အမှတ်တံဆိပ်များနှင့် ဖောက်သည်ဆက်ဆံရေး ပိုမိုအားကောင်းလာစေရန် ကူညီပေးသည်။"],
    ["A focused engagement for one clear creative challenge.", "针对一个明确创意挑战的专项合作。", "การร่วมงานที่มุ่งเน้นโจทย์สร้างสรรค์ที่ชัดเจนหนึ่งเรื่อง", "ရှင်းလင်းသော ဖန်တီးမှု စိန်ခေါ်မှုတစ်ခုအတွက် အာရုံစိုက် ပူးပေါင်းဆောင်ရွက်မှု။"],
    ["Connected creative and media designed around measurable goals.", "围绕可衡量目标设计的创意与媒体整合方案。", "งานสร้างสรรค์และสื่อที่เชื่อมโยงกันโดยยึดเป้าหมายที่วัดผลได้", "တိုင်းတာနိုင်သော ရည်မှန်းချက်များကို ဗဟိုပြုသော ဖန်တီးမှုနှင့် မီဒီယာ ပေါင်းစပ်မှု။"],
    ["Continuous creative support that works like part of your team.", "像您团队的一员一样提供持续创意支持。", "การสนับสนุนงานสร้างสรรค์อย่างต่อเนื่องเสมือนเป็นส่วนหนึ่งของทีมคุณ", "သင့်အဖွဲ့၏ အစိတ်အပိုင်းတစ်ခုကဲ့သို့ စဉ်ဆက်မပြတ် ဖန်တီးမှု ပံ့ပိုးပေးခြင်း။"],
    ["End-to-end strategy and execution for a defined launch.", "为明确的发布目标提供端到端战略和执行。", "กลยุทธ์และการดำเนินงานครบวงจรสำหรับการเปิดตัวที่กำหนดไว้", "သတ်မှတ်ထားသော မိတ်ဆက်မှုအတွက် အစမှအဆုံး မဟာဗျူဟာနှင့် အကောင်အထည်ဖော်မှု။"],
    ["One Yangon-based team for brand strategy, creative design, social media marketing, content, paid campaigns and digital growth across Myanmar.", "一支仰光团队，为缅甸各地提供品牌战略、创意设计、社交媒体营销、内容、付费营销和数字增长服务。", "ทีมเดียวจากย่างกุ้ง ครอบคลุมกลยุทธ์แบรนด์ งานออกแบบ การตลาดโซเชียล คอนเทนต์ แคมเปญแบบชำระเงิน และการเติบโตทางดิจิทัลทั่วเมียนมา", "မြန်မာနိုင်ငံတစ်ဝှမ်း အမှတ်တံဆိပ် မဟာဗျူဟာ၊ ဖန်တီးမှု ဒီဇိုင်း၊ လူမှုကွန်ရက် မားကတ်တင်း၊ အကြောင်းအရာ၊ အခပေး ကမ်ပိန်းနှင့် ဒစ်ဂျစ်တယ် တိုးတက်မှုတို့အတွက် ရန်ကုန်အခြေစိုက် အဖွဲ့တစ်ဖွဲ့။"],
    ["Brand strategy & identity", "品牌战略与识别", "กลยุทธ์และอัตลักษณ์แบรนด์", "အမှတ်တံဆိပ် မဟာဗျူဟာနှင့် ပုံရိပ်"],
    ["Graphic & packaging design", "平面与包装设计", "กราฟิกและบรรจุภัณฑ์", "ဂရပ်ဖစ်နှင့် ထုပ်ပိုးမှု ဒီဇိုင်း"],
    ["Paid media & email", "付费媒体与电子邮件", "สื่อแบบชำระเงินและอีเมล", "အခပေး မီဒီယာနှင့် အီးမေးလ်"],
    ["Social media marketing", "社交媒体营销", "การตลาดโซเชียลมีเดีย", "လူမှုကွန်ရက် မားကတ်တင်း"],
    ["Under US$1,000", "低于 1,000 美元", "ต่ำกว่า US$1,000", "US$1,000 အောက်"],
    ["Share the essentials and we will continue the conversation by email.", "请提供基本信息，我们将通过电子邮件继续沟通。", "แชร์ข้อมูลสำคัญ แล้วเราจะติดต่อพูดคุยต่อทางอีเมล", "အခြေခံ အချက်အလက်များကို မျှဝေပေးပါ၊ အီးမေးလ်မှတစ်ဆင့် ဆက်လက် ဆွေးနွေးပါမည်။"],
    ["Submitting opens your email app with the brief prepared. Your information is not stored on this website.", "提交后将打开您的电子邮件应用，并自动填入项目简报。您的信息不会保存在本网站。", "เมื่อส่งแล้ว แอปอีเมลของคุณจะเปิดขึ้นพร้อมบรีฟที่เตรียมไว้ ข้อมูลของคุณจะไม่ถูกจัดเก็บบนเว็บไซต์นี้", "ပေးပို့သောအခါ ပြင်ဆင်ထားသည့် လုပ်ငန်းအကျဉ်းချုပ်နှင့်အတူ သင့်အီးမေးလ်အက်ပ် ဖွင့်လာမည်။ သင့်အချက်အလက်များကို ဤဝက်ဘ်ဆိုက်တွင် မသိမ်းဆည်းပါ။"],
    ["Tell our Yangon creative team where you want your brand to go. We work with businesses in Myanmar and international partners to find the right way forward.", "告诉我们您希望品牌走向何方。我们的仰光创意团队与缅甸企业及国际合作伙伴共同寻找合适的发展方向。", "บอกทีมสร้างสรรค์ของเราในย่างกุ้งว่าอยากให้แบรนด์ก้าวไปทางไหน เราร่วมงานกับธุรกิจในเมียนมาและพันธมิตรต่างประเทศเพื่อค้นหาเส้นทางที่เหมาะสม", "သင့်အမှတ်တံဆိပ်ကို မည်သည့်ဘက်သို့ ဦးတည်စေလိုကြောင်း ရန်ကုန်အခြေစိုက် ဖန်တီးမှုအဖွဲ့အား ပြောပြပါ။ မြန်မာနိုင်ငံရှိ လုပ်ငန်းများနှင့် နိုင်ငံတကာ မိတ်ဖက်များကို သင့်တော်သော ရှေ့ဆက်မည့် လမ်းကြောင်း ရှာဖွေရာတွင် ကူညီပါသည်။"],
    ["What are you building, what do you need and when would you like to launch?", "您正在打造什么、需要什么帮助，以及希望何时发布？", "คุณกำลังสร้างอะไร ต้องการอะไร และอยากเปิดตัวเมื่อใด", "သင် ဘာကို ဖန်တီးနေပါသလဲ၊ ဘာလိုအပ်ပါသလဲ၊ ဘယ်အချိန်တွင် မိတ်ဆက်လိုပါသလဲ။"],
    ["CAMPAIGN FOCUS", "营销重点", "จุดเน้นแคมเปญ", "ကမ်ပိန်း အဓိကဦးတည်ချက်"],
    ["Creative", "创意", "งานสร้างสรรค์", "ဖန်တီးမှု"],
    ["Strategy + design", "战略 + 设计", "กลยุทธ์ + ดีไซน์", "မဟာဗျူဟာ + ဒီဇိုင်း"],
    ["Copy enquiry", "复制咨询内容", "คัดลอกข้อความสอบถาม", "စုံစမ်းမေးမြန်းချက် ကူးယူရန်"],
    ["Open email draft", "打开电子邮件草稿", "เปิดอีเมลฉบับร่าง", "အီးမေးလ် မူကြမ်းဖွင့်ရန်"],
    ["Open your email app with the enquiry prepared, or copy it to send yourself. Nothing is sent automatically.", "打开您的电子邮件应用并填入咨询内容，或复制内容后自行发送。不会自动发送任何信息。", "เปิดแอปอีเมลพร้อมข้อความสอบถามที่เตรียมไว้ หรือคัดลอกเพื่อส่งเอง ระบบจะไม่ส่งอะไรโดยอัตโนมัติ", "ပြင်ဆင်ထားသော စုံစမ်းမေးမြန်းချက်နှင့်အတူ အီးမေးလ်အက်ပ်ကို ဖွင့်ပါ၊ သို့မဟုတ် ကိုယ်တိုင်ပေးပို့ရန် ကူးယူပါ။ မည်သည့်အရာမျှ အလိုအလျောက် ပေးပို့မည်မဟုတ်ပါ။"],
    ["Enquiry copied. Paste it into an email to WellMax.", "已复制咨询内容。请粘贴到发送给 WellMax 的电子邮件中。", "คัดลอกข้อความสอบถามแล้ว วางลงในอีเมลถึง WellMax", "စုံစမ်းမေးမြန်းချက်ကို ကူးယူပြီးပါပြီ။ WellMax သို့ ပေးပို့မည့် အီးမေးလ်ထဲတွင် ထည့်ပါ။"],
    ["Copy the prepared enquiry below and email it to WellMax.", "复制下方已准备好的咨询内容，并通过电子邮件发送给 WellMax。", "คัดลอกข้อความสอบถามที่เตรียมไว้ด้านล่างและส่งอีเมลถึง WellMax", "အောက်ရှိ ပြင်ဆင်ထားသော စုံစမ်းမေးမြန်းချက်ကို ကူးယူ၍ WellMax သို့ အီးမေးလ်ပေးပို့ပါ။"],
    ["Prepared enquiry", "已准备的咨询内容", "ข้อความสอบถามที่เตรียมไว้", "ပြင်ဆင်ထားသော စုံစမ်းမေးမြန်းချက်"],
    ["Please email WellMax directly if this form is unavailable.", "如果无法使用此表单，请直接发送电子邮件给 WellMax。", "หากไม่สามารถใช้แบบฟอร์มนี้ได้ โปรดส่งอีเมลถึง WellMax โดยตรง", "ဤဖောင်ကို အသုံးမပြုနိုင်ပါက WellMax သို့ တိုက်ရိုက် အီးမေးလ်ပေးပို့ပါ။"],
    ["How to Build a Brand Strategy People Remember", "如何构建令人难忘的品牌战略", "วิธีสร้างกลยุทธ์แบรนด์ที่ผู้คนจดจำ", "လူများ မှတ်မိနေမည့် အမှတ်တံဆိပ် မဟာဗျူဟာ တည်ဆောက်နည်း"],
    ["Packaging Design That Wins Attention and Trust", "赢得关注与信任的包装设计", "ดีไซน์บรรจุภัณฑ์ที่ดึงดูดความสนใจและสร้างความไว้วางใจ", "စိတ်ဝင်စားမှုနှင့် ယုံကြည်မှု ရရှိစေမည့် ထုပ်ပိုးမှု ဒီဇိုင်း"],
    ["Build a Social Media System, Not Just a Feed", "构建社交媒体体系，而不只是发布内容", "สร้างระบบโซเชียลมีเดีย ไม่ใช่แค่ฟีด", "ဖိဒ်တစ်ခုတည်းမဟုတ်ဘဲ လူမှုကွန်ရက်စနစ်ကို တည်ဆောက်ပါ။"],
    ["What Makes a Business Website Actually Work?", "什么让企业网站真正发挥作用？", "อะไรทำให้เว็บไซต์ธุรกิจใช้งานได้ผลจริง?", "လုပ်ငန်း ဝက်ဘ်ဆိုက် တစ်ခု အမှန်တကယ် ထိရောက်စေသည့်အရာက ဘာလဲ။"],
    ["Paid Media and Email: A Smarter Growth Loop", "付费媒体与电子邮件：更智能的增长循环", "สื่อแบบชำระเงินและอีเมล: วงจรการเติบโตที่ชาญฉลาดกว่า", "အခပေး မီဒီယာနှင့် အီးမေးလ် - ပိုမိုထိရောက်သော တိုးတက်မှု စက်ဝန်း"],
    ["Find a Brand Voice That Sounds Like You", "找到属于您的品牌语调", "ค้นหาเสียงแบรนด์ที่สะท้อนตัวตนของคุณ", "သင့်ကိုယ်ပိုင်လက္ခဏာကို ဖော်ပြသည့် အမှတ်တံဆိပ် ပြောဟန်ကို ရှာဖွေပါ။"],
    ["Strategy · 8 min", "战略 · 8 分钟", "กลยุทธ์ · 8 นาที", "မဟာဗျူဟာ · ၈ မိနစ်"],
    ["Design · 7 min", "设计 · 7 分钟", "ดีไซน์ · 7 นาที", "ဒီဇိုင်း · ၇ မိနစ်"],
    ["Social · 9 min", "社交媒体 · 9 分钟", "โซเชียล · 9 นาที", "လူမှုကွန်ရက် · ၉ မိနစ်"],
    ["Digital · 10 min", "数字 · 10 分钟", "ดิจิทัล · 10 นาที", "ဒစ်ဂျစ်တယ် · ၁၀ မိနစ်"],
    ["Performance · 8 min", "效果营销 · 8 分钟", "ประสิทธิภาพ · 8 นาที", "ရလဒ် · ၈ မိနစ်"],
    ["Content · 7 min", "内容 · 7 分钟", "คอนเทนต์ · 7 นาที", "အကြောင်းအရာ · ၇ မိနစ်"],
    ["A practical framework for positioning, purpose and identity that keeps every brand decision connected.", "以定位、使命和识别为核心的实用框架，让每项品牌决策环环相扣。", "กรอบการทำงานด้านตำแหน่ง จุดประสงค์ และอัตลักษณ์ที่เชื่อมโยงทุกการตัดสินใจของแบรนด์", "အမှတ်တံဆိပ် ဆုံးဖြတ်ချက်တိုင်း ချိတ်ဆက်နေစေမည့် နေရာသတ်မှတ်မှု၊ ရည်ရွယ်ချက်နှင့် ပုံရိပ်ဆိုင်ရာ လက်တွေ့ မူဘောင်။"],
    ["Build a practical voice system that makes every headline, caption and campaign feel unmistakably yours.", "建立实用的品牌语调体系，让每个标题、文案和营销活动都具有独特的品牌辨识度。", "สร้างระบบเสียงแบรนด์ที่ใช้งานได้จริง ทำให้ทุกพาดหัว แคปชัน และแคมเปญสะท้อนตัวตนของคุณ", "ခေါင်းစဉ်၊ စာတန်းနှင့် ကမ်ပိန်းတိုင်း သင့်ကိုယ်ပိုင်ဟန်ဖြစ်စေရန် လက်တွေ့ အသုံးချနိုင်သော ပြောဟန် စနစ်ကို တည်ဆောက်ပါ။"],
    ["Connect targeting, creative, landing pages and follow-up to turn paid reach into lasting relationships.", "连接目标受众定位、创意、落地页和后续沟通，将付费触达转化为长期关系。", "เชื่อมโยงการกำหนดกลุ่มเป้าหมาย งานสร้างสรรค์ หน้าแลนดิ้งเพจ และการติดตามผล เพื่อเปลี่ยนการเข้าถึงแบบชำระเงินเป็นความสัมพันธ์ระยะยาว", "ပစ်မှတ် သတ်မှတ်မှု၊ ဖန်တီးမှု၊ ဆင်းသက်စာမျက်နှာနှင့် နောက်ဆက်တွဲ ဆက်သွယ်မှုတို့ကို ချိတ်ဆက်၍ အခပေး ရောက်ရှိမှုကို ရေရှည် ဆက်ဆံရေးအဖြစ် ပြောင်းလဲပါ။"],
    ["Create a channel strategy that balances attention, consistency, community and measurable growth.", "制定兼顾关注度、一致性、社群和可衡量增长的渠道战略。", "สร้างกลยุทธ์ช่องทางที่สมดุลระหว่างความสนใจ ความสม่ำเสมอ ชุมชน และการเติบโตที่วัดผลได้", "အာရုံစိုက်မှု၊ တစ်သမတ်တည်း ဖြစ်မှု၊ အသိုင်းအဝိုင်းနှင့် တိုင်းတာနိုင်သော တိုးတက်မှုတို့ကို ဟန်ချက်ညီစေသည့် လမ်းကြောင်း မဟာဗျူဟာ ဖန်တီးပါ။"],
    ["How hierarchy, structure and brand storytelling turn packaging into a powerful sales tool.", "视觉层级、结构与品牌叙事如何让包装成为强大的销售工具。", "ลำดับชั้น โครงสร้าง และการเล่าเรื่องแบรนด์ เปลี่ยนบรรจุภัณฑ์ให้เป็นเครื่องมือขายที่ทรงพลังได้อย่างไร", "အဆင့်ဆင့် စီစဉ်ပုံ၊ ဖွဲ့စည်းပုံနှင့် အမှတ်တံဆိပ် ဇာတ်ကြောင်းတို့က ထုပ်ပိုးမှုကို အစွမ်းထက် အရောင်းကိရိယာ ဖြစ်စေပုံ။"],
    ["The essential principles behind clear, responsive websites that earn trust and create action.", "清晰、响应式网站赢得信任并推动行动的核心原则。", "หลักการสำคัญของเว็บไซต์ที่ชัดเจน รองรับทุกหน้าจอ สร้างความไว้วางใจและกระตุ้นการลงมือทำ", "ယုံကြည်မှုရရှိ၍ လက်တွေ့လုပ်ဆောင်စေမည့် ရှင်းလင်းပြီး တုံ့ပြန်မှုကောင်းသော ဝက်ဘ်ဆိုက်များ၏ အခြေခံမူများ။"],
    ["Practical thinking across strategy, design, digital marketing and content—written in Yangon for ambitious teams in Myanmar and beyond.", "涵盖战略、设计、数字营销与内容的实用洞察，在仰光撰写，献给缅甸及海外锐意进取的团队。", "แนวคิดเชิงปฏิบัติด้านกลยุทธ์ ดีไซน์ การตลาดดิจิทัล และคอนเทนต์ เขียนจากย่างกุ้งเพื่อทีมที่มีความมุ่งมั่นในเมียนมาและที่อื่น ๆ", "မဟာဗျူဟာ၊ ဒီဇိုင်း၊ ဒစ်ဂျစ်တယ် မားကတ်တင်းနှင့် အကြောင်းအရာဆိုင်ရာ လက်တွေ့ အတွေးအမြင်များကို ရန်ကုန်မှ ရေးသားပြီး မြန်မာနှင့် နိုင်ငံတကာရှိ ရည်မှန်းချက်ကြီးမားသည့် အဖွဲ့များအတွက် ရည်ရွယ်ပါသည်။"],
    ["01 · Challenge", "01 · 挑战", "01 · ความท้าทาย", "01 · စိန်ခေါ်မှု"],
    ["02 · Approach", "02 · 解决思路", "02 · แนวทาง", "02 · ချဉ်းကပ်နည်း"],
    ["03 · Deliverables", "03 · 交付成果", "03 · สิ่งส่งมอบ", "03 · ပေးအပ်သည့် ရလဒ်များ"],
    ["A connected creative system", "一体化创意体系", "ระบบสร้างสรรค์ที่เชื่อมโยงกัน", "ပေါင်းစပ်ထားသည့် ဖန်တီးမှုစနစ်"],
    ["Explore more", "探索更多", "สำรวจเพิ่มเติม", "နောက်ထပ် ကြည့်ရှုရန်"],
    ["Have a similar challenge?", "面临类似挑战？", "มีความท้าทายคล้ายกันไหม?", "အလားတူ စိန်ခေါ်မှု ရှိပါသလား။"],
    ["How WellMax shaped the solution", "WellMax 如何构建解决方案", "WellMax วางแนวทางแก้ไขอย่างไร", "WellMax က ဖြေရှင်းနည်းကို ဖန်တီးပုံ"],
    ["Let’s build the next", "让我们共同打造下一个", "มาร่วมสร้าง", "အတူတကွ ဖန်တီးကြပါစို့"],
    ["brand story.", "品牌故事。", "เรื่องราวแบรนด์บทต่อไป", "နောက်လာမည့် အမှတ်တံဆိပ် ဇာတ်ကြောင်းကို။"],
    ["Start a similar project", "启动类似项目", "เริ่มโปรเจกต์ที่คล้ายกัน", "အလားတူ ပရောဂျက် စတင်ရန်"],
    ["Tell us about your project", "告诉我们您的项目需求", "บอกเราเกี่ยวกับโปรเจกต์ของคุณ", "သင့်ပရောဂျက် အကြောင်း ပြောပြပါ။"],
    ["What the work needed to solve", "项目需要解决的问题", "โจทย์ที่งานนี้ต้องแก้", "လက်ရာက ဖြေရှင်းရန် လိုအပ်သည့်အရာ"],
    ["Selected work", "精选作品", "ผลงานที่คัดสรร", "ရွေးချယ်ထားသော လက်ရာများ"],
    ["Practical checklist", "实用检查清单", "รายการตรวจสอบเพื่อการใช้งานจริง", "လက်တွေ့ စစ်ဆေးရန် စာရင်း"],
    ["Ready to put the thinking into practice?", "准备好将想法付诸实践了吗？", "พร้อมนำแนวคิดไปใช้จริงแล้วหรือยัง?", "အတွေးအမြင်များကို လက်တွေ့ အသုံးချရန် အဆင်သင့် ဖြစ်ပြီလား။"],
    ["Advertising & Media", "广告与媒体", "โฆษณาและสื่อ", "ကြော်ငြာနှင့် မီဒီယာ"],
    ["How we can help", "我们如何提供帮助", "เราช่วยได้อย่างไร", "မည်သို့ ကူညီနိုင်မည်နည်း"],
    ["Before we begin", "开始之前", "ก่อนเริ่มงาน", "မစတင်မီ"],
    ["Relevant projects", "相关项目", "โปรเจกต์ที่เกี่ยวข้อง", "သက်ဆိုင်သော ပရောဂျက်များ"],
    ["Related insight", "相关洞察", "บทความที่เกี่ยวข้อง", "သက်ဆိုင်သော အတွေးအမြင်"],
    ["All services", "全部服务", "บริการทั้งหมด", "ဝန်ဆောင်မှုအားလုံး"],
    ["Discuss your project", "讨论您的项目", "พูดคุยเกี่ยวกับโปรเจกต์ของคุณ", "သင့်ပရောဂျက်ကို ဆွေးနွေးပါ"],
    ["Brand strategy and branding services in Yangon, Myanmar", "品牌战略与品牌识别服务 · 缅甸仰光", "บริการกลยุทธ์และอัตลักษณ์แบรนด์ในย่างกุ้ง เมียนมา", "ရန်ကုန်၊ မြန်မာနိုင်ငံရှိ အမှတ်တံဆိပ် မဟာဗျူဟာနှင့် ပုံရိပ် ဝန်ဆောင်မှုများ"],
    ["Build a recognisable brand with positioning, naming, logo design and a visual identity system that your team can consistently apply.", "通过定位、命名、标志设计和视觉识别体系，打造团队能够始终如一运用的鲜明品牌。", "สร้างแบรนด์ที่จดจำได้ด้วยการวางตำแหน่ง การตั้งชื่อ การออกแบบโลโก้ และระบบอัตลักษณ์ที่ทีมของคุณใช้ได้อย่างสม่ำเสมอ", "နေရာချထားမှု၊ အမည်ပေးခြင်း၊ လိုဂိုဒီဇိုင်းနှင့် အမြင်ဆိုင်ရာ ပုံရိပ်စနစ်တို့ဖြင့် သင့်အဖွဲ့ တစ်သမတ်တည်း အသုံးချနိုင်သော မှတ်မိလွယ်သည့် အမှတ်တံဆိပ် ဖန်တီးပါ။"],
    ["This service suits launches, rebrands and businesses whose existing identity feels inconsistent across packaging, signage and social channels. We first align the audience, purpose and competitive position, then develop a practical visual and verbal direction.", "适合新品牌发布、品牌升级，以及包装、标识与社交渠道形象不一致的企业。我们先明确受众、使命和市场定位，再制定实用的视觉与语言方向。", "เหมาะสำหรับการเปิดตัว รีแบรนด์ หรือธุรกิจที่อัตลักษณ์บนบรรจุภัณฑ์ ป้าย และโซเชียลไม่สอดคล้องกัน เราเริ่มจากกลุ่มเป้าหมาย จุดประสงค์ และตำแหน่งการแข่งขัน ก่อนพัฒนาแนวทางภาพและข้อความที่ใช้งานได้จริง", "အမှတ်တံဆိပ်အသစ် မိတ်ဆက်ခြင်း၊ အမှတ်တံဆိပ် ပြန်လည်တည်ဆောက်ခြင်းနှင့် ထုပ်ပိုးမှု၊ ဆိုင်းဘုတ်၊ လူမှုကွန်ရက်တို့တွင် ပုံရိပ် မညီညွတ်သော လုပ်ငန်းများအတွက် သင့်တော်သည်။ ဦးစွာ ပရိသတ်၊ ရည်ရွယ်ချက်နှင့် စျေးကွက်နေရာကို သတ်မှတ်ပြီး လက်တွေ့သုံးနိုင်သော ပုံရိပ်နှင့် စာသား လမ်းညွှန်ချက်များ ဖန်တီးသည်။"],
    ["Send your existing logo, brand background, target customers and examples of where the identity needs to appear. Together we can define the right scope before design begins.", "请提供现有标志、品牌背景、目标客户及识别体系需要应用的场景示例。我们将在开始设计前共同确定合适的项目范围。", "ส่งโลโก้เดิม ข้อมูลแบรนด์ กลุ่มลูกค้า และตัวอย่างจุดที่ต้องใช้อัตลักษณ์ เราจะร่วมกันกำหนดขอบเขตที่เหมาะสมก่อนเริ่มออกแบบ", "လက်ရှိလိုဂို၊ အမှတ်တံဆိပ် နောက်ခံအကြောင်းအရာ၊ ပစ်မှတ်ဖောက်သည်များနှင့် အသုံးပြုရန် နေရာနမူနာများကို ပေးပါ။ ဒီဇိုင်းမစတင်မီ သင့်တော်သည့် လုပ်ငန်းအတိုင်းအတာကို အတူသတ်မှတ်နိုင်သည်။"],
    ["Graphic and packaging design services in Yangon, Myanmar", "平面与包装设计服务 · 缅甸仰光", "บริการออกแบบกราฟิกและบรรจุภัณฑ์ในย่างกุ้ง เมียนมา", "ရန်ကုန်၊ မြန်မာနိုင်ငံရှိ ဂရပ်ဖစ်နှင့် ထုပ်ပိုးမှု ဒီဇိုင်း ဝန်ဆောင်မှုများ"],
    ["Create distinctive campaign visuals, print materials and packaging that communicate your offer clearly across physical and digital touchpoints.", "打造独特的活动视觉、印刷品和包装，在实体与数字渠道清晰传达您的产品与服务。", "สร้างภาพแคมเปญ สื่อสิ่งพิมพ์ และบรรจุภัณฑ์ที่โดดเด่น สื่อสารข้อเสนอของคุณได้ชัดเจนทั้งช่องทางจริงและดิจิทัล", "ရုပ်ပိုင်းဆိုင်ရာနှင့် ဒစ်ဂျစ်တယ် မီဒီယာများတွင် သင့်ကမ်းလှမ်းချက်ကို ရှင်းလင်းစွာ ဖော်ပြနိုင်မည့် ထူးခြားသော ကမ်ပိန်းပုံရိပ်၊ ပုံနှိပ်ပစ္စည်းနှင့် ထုပ်ပိုးမှုများ ဖန်တီးပါ။"],
    ["We help connect product imagery, type, colour and information hierarchy so the customer can recognise the brand and understand the message quickly. The design format is planned around where the work will be used, from a package or menu to a campaign poster.", "我们整合产品图像、字体、色彩和信息层级，帮助消费者快速识别品牌、理解信息。设计格式根据实际使用场景规划，从包装、菜单到活动海报。", "เราช่วยเชื่อมโยงภาพสินค้า ตัวอักษร สี และลำดับข้อมูล ให้ลูกค้าจดจำแบรนด์และเข้าใจสารได้รวดเร็ว โดยวางรูปแบบดีไซน์ตามการใช้งาน ตั้งแต่บรรจุภัณฑ์ เมนู ไปจนถึงโปสเตอร์แคมเปญ", "ဖောက်သည်က အမှတ်တံဆိပ်ကို မှတ်မိပြီး သတင်းစကားကို လျင်မြန်စွာ နားလည်နိုင်ရန် ထုတ်ကုန်ပုံရိပ်၊ စာလုံးပုံစံ၊ အရောင်နှင့် အချက်အလက် အဆင့်ဆင့်ကို ချိတ်ဆက်ပေးသည်။ ထုပ်ပိုးမှု၊ မီနူးမှ ကမ်ပိန်းပိုစတာအထိ အသုံးပြုမည့် နေရာအလိုက် ပုံစံကို စီစဉ်သည်။"],
    ["Share the product photos, dimensions, required copy, brand guidelines and intended channels. If printing is involved, include the printer’s specifications so the design can be prepared for the intended output.", "请提供产品照片、尺寸、必要文案、品牌指南和使用渠道。如需印刷，请一并提供印刷商的规格，以便按实际输出要求准备设计。", "แชร์ภาพสินค้า ขนาด ข้อความที่ต้องมี คู่มือแบรนด์ และช่องทางการใช้งาน หากต้องพิมพ์ ให้ระบุข้อกำหนดโรงพิมพ์เพื่อจัดเตรียมดีไซน์ให้เหมาะกับงานจริง", "ထုတ်ကုန်ဓာတ်ပုံ၊ အတိုင်းအတာ၊ လိုအပ်သော စာသား၊ အမှတ်တံဆိပ် လမ်းညွှန်ချက်နှင့် အသုံးပြုမည့် လမ်းကြောင်းများကို ပေးပါ။ ပုံနှိပ်ရန်ရှိပါက သင့်တော်စွာ ပြင်ဆင်နိုင်ရန် ပုံနှိပ်လုပ်ငန်း၏ သတ်မှတ်ချက်များ ထည့်ပေးပါ။"],
    ["Social media marketing services in Yangon, Myanmar", "社交媒体营销服务 · 缅甸仰光", "บริการการตลาดโซเชียลมีเดียในย่างกุ้ง เมียนมา", "ရန်ကုန်၊ မြန်မာနိုင်ငံရှိ လူမှုကွန်ရက် မားကတ်တင်း ဝန်ဆောင်မှုများ"],
    ["Build a consistent social media presence through channel strategy, content creation, community management and practical reporting.", "通过渠道战略、内容创作、社群管理和实用报告，打造持续一致的社交媒体形象。", "สร้างการปรากฏตัวบนโซเชียลอย่างสม่ำเสมอด้วยกลยุทธ์ช่องทาง การสร้างคอนเทนต์ การจัดการชุมชน และรายงานที่ใช้งานได้จริง", "လမ်းကြောင်း မဟာဗျူဟာ၊ အကြောင်းအရာဖန်တီးမှု၊ အသိုင်းအဝိုင်း စီမံခန့်ခွဲမှုနှင့် လက်တွေ့ အစီရင်ခံမှုတို့ဖြင့် တစ်သမတ်တည်း လူမှုကွန်ရက် ပုံရိပ်ကို တည်ဆောက်ပါ။"],
    ["For businesses that need regular creative support, we plan content around the audience, brand voice and business objectives. Repeatable visual directions and a clear publishing plan help campaigns stay coherent without making every post look identical.", "对于需要定期创意支持的企业，我们围绕受众、品牌语调和商业目标规划内容。可持续的视觉方向与清晰的发布计划，让营销活动保持一致而不千篇一律。", "สำหรับธุรกิจที่ต้องการงานสร้างสรรค์อย่างต่อเนื่อง เราวางแผนคอนเทนต์ตามกลุ่มเป้าหมาย เสียงแบรนด์ และเป้าหมายธุรกิจ แนวทางภาพที่นำกลับมาใช้ได้และแผนเผยแพร่ที่ชัดเจน ช่วยให้แคมเปญสอดคล้องโดยไม่ต้องทำทุกโพสต์ให้เหมือนกัน", "ပုံမှန် ဖန်တီးမှု ပံ့ပိုးချက်လိုသော လုပ်ငန်းများအတွက် ပရိသတ်၊ အမှတ်တံဆိပ်ပြောဟန်နှင့် လုပ်ငန်းရည်မှန်းချက်များကို အခြေခံ၍ အကြောင်းအရာ စီစဉ်သည်။ ပြန်လည်အသုံးချနိုင်သော ပုံရိပ်လမ်းညွှန်ချက်နှင့် ရှင်းလင်းသော ထုတ်ဝေမှုအစီအစဉ်က ကမ်ပိန်းများကို တစ်သမတ်တည်းဖြစ်စေပြီး ပို့စ်တိုင်း တူညီနေရန် မလိုပါ။"],
    ["Tell us which channels you use, your current audience, content resources, preferred language and objectives. We can discuss an appropriate monthly or campaign-specific scope and the metrics worth tracking.", "告诉我们您使用的渠道、当前受众、内容资源、首选语言与目标。我们会共同讨论适合的月度或单次活动范围，以及值得跟踪的数据指标。", "บอกเราว่าคุณใช้ช่องทางใด กลุ่มเป้าหมายปัจจุบัน ทรัพยากรคอนเทนต์ ภาษาที่ต้องการ และเป้าหมาย เราจะหารือขอบเขตรายเดือนหรือเฉพาะแคมเปญและตัวชี้วัดที่ควรติดตาม", "သင်အသုံးပြုနေသော လမ်းကြောင်းများ၊ လက်ရှိပရိသတ်၊ အကြောင်းအရာအရင်းအမြစ်၊ နှစ်သက်သည့် ဘာသာစကားနှင့် ရည်မှန်းချက်များကို ပြောပြပါ။ လစဉ် သို့မဟုတ် ကမ်ပိန်းအလိုက် သင့်တော်သည့် အတိုင်းအတာနှင့် တိုင်းတာသင့်သော အချက်များကို ဆွေးနွေးနိုင်သည်။"],
    ["Paid media and email marketing services in Myanmar", "付费媒体与邮件营销服务 · 缅甸", "บริการสื่อโฆษณาแบบชำระเงินและอีเมลมาร์เก็ตติ้งในเมียนมา", "မြန်မာနိုင်ငံရှိ အခပေး မီဒီယာနှင့် အီးမေးလ် မားကတ်တင်း ဝန်ဆောင်မှုများ"],
    ["Connect campaign targeting, creative, landing pages and follow-up to turn paid reach into meaningful customer actions.", "整合活动定位、创意、落地页与后续沟通，将付费触达转化为有意义的客户行动。", "เชื่อมโยงการกำหนดเป้าหมาย งานสร้างสรรค์ แลนดิ้งเพจ และการติดตามผล เพื่อเปลี่ยนการเข้าถึงแบบชำระเงินเป็นการกระทำที่มีความหมายของลูกค้า", "ကမ်ပိန်းပစ်မှတ်၊ ဖန်တီးမှု၊ ဆင်းသက်စာမျက်နှာနှင့် နောက်ဆက်တွဲ ဆက်သွယ်မှုတို့ကို ချိတ်ဆက်၍ အခပေး ရောက်ရှိမှုကို အဓိပ္ပာယ်ရှိသော ဖောက်သည်တုံ့ပြန်မှုအဖြစ် ပြောင်းလဲပါ။"],
    ["Rather than judging a campaign by impressions alone, define what customers should do next. We plan the message, creative assets and customer journey around a measurable objective, keeping the advertising and follow-up communication connected.", "不要仅以曝光量判断活动效果，而应明确客户下一步需要采取的行动。我们围绕可衡量目标规划信息、创意素材与客户旅程，并保持广告与后续沟通的一致性。", "แทนที่จะตัดสินแคมเปญจากยอดแสดงผลเพียงอย่างเดียว ให้กำหนดว่าลูกค้าควรทำอะไรต่อ เราวางแผนข้อความ ชิ้นงานสร้างสรรค์ และเส้นทางลูกค้าตามเป้าหมายที่วัดได้ โดยเชื่อมโฆษณากับการติดตามผล", "မြင်တွေ့မှု အရေအတွက်တစ်ခုတည်းဖြင့် ကမ်ပိန်းကို မဆုံးဖြတ်ဘဲ ဖောက်သည်၏ နောက်တစ်ဆင့် လုပ်ဆောင်မှုကို သတ်မှတ်ပါ။ တိုင်းတာနိုင်သော ရည်မှန်းချက်အလိုက် သတင်းစကား၊ ဖန်တီးမှုနှင့် ဖောက်သည်ခရီးစဉ်ကို စီစဉ်ကာ ကြော်ငြာနှင့် နောက်ဆက်တွဲ ဆက်သွယ်မှုတို့ကို ချိတ်ဆက်သည်။"],
    ["Share your product or offer, intended audience, campaign budget and objective. Include existing performance data if available so the scope and reporting priorities can be discussed.", "请提供产品或优惠方案、目标受众、活动预算及目标。如有现有成效数据，也可一并提供，以便讨论项目范围和报告重点。", "แชร์สินค้า หรือข้อเสนอ กลุ่มเป้าหมาย งบประมาณ และเป้าหมายแคมเปญ หากมีข้อมูลผลการดำเนินงานเดิม ให้แนบเพื่อหารือขอบเขตและลำดับความสำคัญของรายงาน", "ထုတ်ကုန် သို့မဟုတ် ကမ်းလှမ်းချက်၊ ပစ်မှတ်ပရိသတ်၊ ကမ်ပိန်းဘတ်ဂျက်နှင့် ရည်မှန်းချက်ကို ပေးပါ။ လုပ်ငန်းအတိုင်းအတာနှင့် အစီရင်ခံမှု ဦးစားပေးချက်များကို ဆွေးနွေးနိုင်ရန် ရှိပြီးသား ရလဒ်အချက်အလက်ကိုလည်း ပေးပါ။"],
    ["Website design services in Yangon, Myanmar", "网站设计服务 · 缅甸仰光", "บริการออกแบบเว็บไซต์ในย่างกุ้ง เมียนมา", "ရန်ကုန်၊ မြန်မာနိုင်ငံရှိ ဝက်ဘ်ဆိုက် ဒီဇိုင်း ဝန်ဆောင်မှုများ"],
    ["Build a responsive business website that explains your offer, reflects your brand and makes important information easy to find on desktop and mobile.", "打造响应式企业网站，清晰说明您的服务、体现品牌形象，并让桌面端与移动端用户轻松找到重要信息。", "สร้างเว็บไซต์ธุรกิจที่รองรับทุกหน้าจอ อธิบายข้อเสนอ สะท้อนแบรนด์ และช่วยให้ค้นหาข้อมูลสำคัญได้ง่ายทั้งคอมพิวเตอร์และมือถือ", "သင့်ကမ်းလှမ်းချက်ကို ရှင်းပြနိုင်ပြီး အမှတ်တံဆိပ်ကို ဖော်ပြကာ ကွန်ပျူတာနှင့် ဖုန်းတို့တွင် အရေးကြီးအချက်အလက်များ ရှာဖွေရလွယ်ကူသော ဝက်ဘ်ဆိုက်ကို တည်ဆောက်ပါ။"],
    ["We approach website design through clear page structure, purposeful content, brand-consistent visuals and straightforward calls to action. The right solution depends on your audience, the information you need to maintain and what visitors need to accomplish.", "我们以清晰的页面结构、有目的的内容、一致的品牌视觉和明确的行动指引展开网站设计。合适的解决方案取决于受众、需要维护的信息以及访问者需要完成的操作。", "เราออกแบบเว็บไซต์ด้วยโครงสร้างหน้าที่ชัดเจน คอนเทนต์ที่มีจุดประสงค์ ภาพที่สอดคล้องกับแบรนด์ และคำกระตุ้นการลงมือทำที่ตรงไปตรงมา แนวทางที่เหมาะสมขึ้นอยู่กับผู้ชม ข้อมูลที่ต้องดูแล และสิ่งที่ผู้เข้าชมต้องการทำ", "ရှင်းလင်းသော စာမျက်နှာဖွဲ့စည်းပုံ၊ ရည်ရွယ်ချက်ရှိသော အကြောင်းအရာ၊ အမှတ်တံဆိပ်နှင့် ကိုက်ညီသော ပုံရိပ်နှင့် လုပ်ဆောင်ရန် ရှင်းလင်းသော ဖိတ်ခေါ်ချက်များဖြင့် ဝက်ဘ်ဆိုက်ကို ဒီဇိုင်းဆွဲသည်။ သင့်ပရိသတ်၊ ထိန်းသိမ်းရမည့် အချက်အလက်နှင့် အသုံးပြုသူ လုပ်ဆောင်ရမည့် အရာတို့အပေါ် သင့်တော်သော ဖြေရှင်းနည်း မူတည်သည်။"],
    ["Share your current website if you have one, business goals, required pages and brand assets. Include any forms, integrations or content updates you expect so we can agree a clear project scope.", "如有现有网站，请提供网址，以及商业目标、所需页面和品牌素材。同时说明所需表单、集成或内容更新，以便确认明确的项目范围。", "ส่งเว็บไซต์เดิมหากมี เป้าหมายธุรกิจ หน้าที่ต้องการ และทรัพยากรแบรนด์ ระบุแบบฟอร์ม การเชื่อมต่อระบบ หรือการอัปเดตเนื้อหาที่คาดหวังเพื่อกำหนดขอบเขตโปรเจกต์ร่วมกัน", "လက်ရှိဝက်ဘ်ဆိုက် ရှိပါက လင့်ခ်၊ လုပ်ငန်းရည်မှန်းချက်၊ လိုအပ်သော စာမျက်နှာများနှင့် အမှတ်တံဆိပ် ဖိုင်များပေးပါ။ ဖောင်များ၊ ချိတ်ဆက်မှုများနှင့် အကြောင်းအရာ ပြင်ဆင်မှုများကို ထည့်သွင်းပြောပြ၍ ပရောဂျက် အတိုင်းအတာကို ရှင်းလင်းစွာ သတ်မှတ်နိုင်သည်။"],
    ["Brand copywriting and content creation in Myanmar", "品牌文案与内容创作服务 · 缅甸", "บริการเขียนข้อความแบรนด์และสร้างคอนเทนต์ในเมียนมา", "မြန်မာနိုင်ငံရှိ အမှတ်တံဆိပ် စာသားရေးသားမှုနှင့် အကြောင်းအရာ ဖန်တီးမှု"],
    ["Give your brand a clear voice through website copy, campaign messages and content systems that support consistent communication.", "通过网站文案、活动信息与内容体系，赋予您的品牌清晰的表达方式，支持一致的沟通。", "สร้างเสียงแบรนด์ที่ชัดเจนด้วยข้อความเว็บไซต์ ข้อความแคมเปญ และระบบคอนเทนต์ที่สนับสนุนการสื่อสารอย่างสม่ำเสมอ", "ဝက်ဘ်ဆိုက်စာသား၊ ကမ်ပိန်းသတင်းစကားနှင့် တစ်သမတ်တည်း ဆက်သွယ်နိုင်မည့် အကြောင်းအရာစနစ်တို့ဖြင့် သင့်အမှတ်တံဆိပ်ကို ရှင်းလင်းသော ပြောဟန် ပေးပါ။"],
    ["Content should make the business easier to understand and give customers a reason to pay attention. We align the message with the brand’s purpose, audience and channel, then shape practical wording that works with the visual design.", "内容应让消费者更容易理解企业，并有理由投入关注。我们将信息与品牌使命、受众和渠道相匹配，再制定与视觉设计相协调的实用文案。", "คอนเทนต์ควรทำให้ธุรกิจเข้าใจง่ายขึ้นและให้เหตุผลที่ลูกค้าจะสนใจ เราปรับข้อความให้สอดคล้องกับจุดประสงค์แบรนด์ กลุ่มเป้าหมาย และช่องทาง แล้วพัฒนาถ้อยคำที่ทำงานร่วมกับการออกแบบภาพ", "အကြောင်းအရာသည် လုပ်ငန်းကို နားလည်ရလွယ်စေပြီး ဖောက်သည်များ အာရုံစိုက်ရန် အကြောင်းရင်း ပေးသင့်သည်။ သတင်းစကားကို အမှတ်တံဆိပ်ရည်ရွယ်ချက်၊ ပရိသတ်နှင့် လမ်းကြောင်းတို့နှင့် ကိုက်ညီစေပြီး ပုံရိပ်ဒီဇိုင်းနှင့် တွဲဖက်အသုံးချနိုင်သော စာသား ဖန်တီးသည်။"],
    ["Provide your key messages, product or service information, audience, desired tone and content formats. For multilingual communication, let us know which languages the project requires.", "请提供关键信息、产品或服务资料、目标受众、期望语调和内容格式。如需多语种沟通，请告知项目需要的语言。", "ระบุข้อความหลัก ข้อมูลสินค้าหรือบริการ กลุ่มเป้าหมาย น้ำเสียงที่ต้องการ และรูปแบบคอนเทนต์ หากสื่อสารหลายภาษา ให้แจ้งภาษาที่โปรเจกต์ต้องการ", "အဓိကသတင်းစကား၊ ထုတ်ကုန် သို့မဟုတ် ဝန်ဆောင်မှုအချက်အလက်၊ ပရိသတ်၊ လိုချင်သော ပြောဟန်နှင့် အကြောင်းအရာပုံစံများကို ပေးပါ။ ဘာသာစကားစုံ ဆက်သွယ်ရန်ရှိပါက လိုအပ်သော ဘာသာစကားများကို ပြောပြပါ။"],
    ["Related service", "相关服务", "บริการที่เกี่ยวข้อง", "သက်ဆိုင်သော ဝန်ဆောင်မှု"],
    ["International creative services", "国际创意服务", "บริการงานสร้างสรรค์สำหรับต่างประเทศ", "နိုင်ငံတကာ ဖန်တီးမှု ဝန်ဆောင်မှုများ"],
    ["Creative services for Singapore, Malaysia, Thailand and Dubai","面向新加坡、马来西亚、泰国和迪拜的创意服务","บริการงานสร้างสรรค์สำหรับสิงคโปร์ มาเลเซีย ไทย และดูไบ","စင်ကာပူ၊ မလေးရှား၊ ထိုင်းနှင့် ဒူဘိုင်းအတွက် ဖန်တီးမှု ဝန်ဆောင်မှုများ"],
    ["WellMax is based in Yangon, Myanmar. We welcome project enquiries from businesses in Singapore, Malaysia, Thailand and Dubai, United Arab Emirates, and can discuss remote collaboration in branding, design, digital marketing, content and websites.","WellMax 位于缅甸仰光。我们欢迎来自新加坡、马来西亚、泰国以及阿联酋迪拜的企业洽询项目，并可讨论品牌建设、设计、数字营销、内容及网站的远程合作。","WellMax ตั้งอยู่ในย่างกุ้ง ประเทศเมียนมา เรายินดีรับรายละเอียดโปรเจกต์จากธุรกิจในสิงคโปร์ มาเลเซีย ไทย และดูไบ ประเทศสหรัฐอาหรับเอมิเรตส์ พร้อมหารือเรื่องการทำงานร่วมกันทางไกลด้านแบรนด์ ดีไซน์ การตลาดดิจิทัล คอนเทนต์ และเว็บไซต์","WellMax သည် မြန်မာနိုင်ငံ ရန်ကုန်မြို့တွင် အခြေစိုက်ပါသည်။ စင်ကာပူ၊ မလေးရှား၊ ထိုင်းနှင့် အာရပ်စော်ဘွားများ ပြည်ထောင်စုရှိ ဒူဘိုင်းမှ လုပ်ငန်းများ၏ ပရောဂျက် စုံစမ်းမေးမြန်းမှုများကို ကြိုဆိုပါသည်။ အမှတ်တံဆိပ်၊ ဒီဇိုင်း၊ ဒစ်ဂျစ်တယ် မားကတ်တင်း၊ အကြောင်းအရာနှင့် ဝက်ဘ်ဆိုက်တို့အတွက် အဝေးမှ ပူးပေါင်းလုပ်ကိုင်နိုင်မည့် နည်းလမ်းများကို ဆွေးနွေးနိုင်ပါသည်။"],
    ["Singapore | Campaigns and bilingual content", "新加坡｜营销活动与双语内容", "สิงคโปร์ | แคมเปญและคอนเทนต์สองภาษา", "စင်ကာပူ | ကမ်ပိန်းများနှင့် နှစ်ဘာသာ အကြောင်းအရာ"],
    ["For a Singapore restaurant, retail or service business, a useful brief may combine clear promotional artwork, social media content and a consistent customer-facing brand. An English and Chinese campaign can use a shared visual system with separately approved copy, so menus, posters and digital formats stay recognisable without overcrowding the layout.", "对于新加坡的餐饮、零售或服务企业，一份有用的项目简报可将清晰的促销设计、社交媒体内容与统一的品牌体验结合起来。英文和中文营销活动可共用一套视觉系统，并分别确认文案，使菜单、海报及数字内容保持辨识度，且版面不会过于拥挤。", "สำหรับธุรกิจร้านอาหาร ค้าปลีก หรือบริการในสิงคโปร์ บรีฟที่ดีอาจรวมงานโปรโมชันที่ชัดเจน คอนเทนต์โซเชียล และภาพลักษณ์แบรนด์ที่สม่ำเสมอ แคมเปญภาษาอังกฤษและจีนสามารถใช้ระบบภาพร่วมกัน โดยอนุมัติข้อความแต่ละภาษาแยกกัน เพื่อให้เมนู โปสเตอร์ และสื่อดิจิทัลจดจำได้ง่ายโดยไม่ทำให้เลย์เอาต์แน่นเกินไป", "စင်ကာပူရှိ စားသောက်ဆိုင်၊ လက်လီအရောင်း သို့မဟုတ် ဝန်ဆောင်မှုလုပ်ငန်းများအတွက် ရှင်းလင်းသော ပရိုမိုးရှင်းဒီဇိုင်း၊ လူမှုကွန်ရက် အကြောင်းအရာနှင့် ဖောက်သည်မြင်တွေ့ရသည့် တစ်သမတ်တည်း အမှတ်တံဆိပ်ပုံရိပ်တို့ကို ပေါင်းစပ်၍ လုပ်ငန်းအကျဉ်းချုပ် ရေးသားနိုင်ပါသည်။ အင်္ဂလိပ်နှင့် တရုတ်ဘာသာ ကမ်ပိန်းများတွင် ဘာသာစကားအလိုက် အတည်ပြုထားသော စာသားများနှင့် တူညီသည့် ပုံရိပ်စနစ်ကို အသုံးပြုနိုင်ပြီး မီနူး၊ ပိုစတာနှင့် ဒစ်ဂျစ်တယ် မီဒီယာများကို ရှုပ်ထွေးစေခြင်းမရှိဘဲ မှတ်မိလွယ်စေပါသည်။"],
    ["Thailand | Brand identity and localised launch assets", "泰国｜品牌识别与本地化发布素材", "ไทย | อัตลักษณ์แบรนด์และสื่อเปิดตัวที่ปรับให้เหมาะกับท้องถิ่น", "ထိုင်း | အမှတ်တံဆိပ်ပုံရိပ်နှင့် ဒေသနှင့်ကိုက်ညီသော မိတ်ဆက်ဖိုင်များ"],
    ["A Thailand launch can benefit from a flexible logo system, packaging and social templates planned for both Thai and English typography. Where local-language copy is required, we can discuss using text supplied or approved by your local reviewer, then adapt spacing, hierarchy and formats around the final wording.", "泰国市场的品牌发布可考虑灵活的标志系统、包装及适配泰文和英文排版的社交媒体模板。如果需要当地语言文案，我们可以讨论使用由您的当地审核人员提供或确认的文字，再根据最终文案调整间距、视觉层级和格式。", "การเปิดตัวในไทยอาจเหมาะกับระบบโลโก้ที่ยืดหยุ่น บรรจุภัณฑ์ และเทมเพลตโซเชียลที่รองรับตัวอักษรไทยและอังกฤษ หากต้องใช้ข้อความภาษาท้องถิ่น เราสามารถหารือการใช้ข้อความที่ผู้ตรวจสอบในพื้นที่ของคุณส่งมาหรืออนุมัติแล้ว จากนั้นปรับระยะห่าง ลำดับชั้น และรูปแบบตามข้อความสุดท้าย", "ထိုင်းနိုင်ငံတွင် အမှတ်တံဆိပ် မိတ်ဆက်ရာ၌ လိုက်လျောညီထွေရှိသော လိုဂိုစနစ်၊ ထုပ်ပိုးမှုနှင့် ထိုင်း၊ အင်္ဂလိပ် စာလုံးပုံစံ နှစ်မျိုးလုံးအတွက် စီစဉ်ထားသည့် လူမှုကွန်ရက် နမူနာပုံစံများက အကျိုးရှိနိုင်ပါသည်။ ဒေသသုံးဘာသာစကား စာသားလိုအပ်ပါက သင့်ဒေသခံ စာတည်းက ပေးထားသော သို့မဟုတ် အတည်ပြုထားသော စာသားကို အသုံးပြုရန် ဆွေးနွေးပြီး နောက်ဆုံးစာသားအလိုက် အကွာအဝေး၊ အဆင့်ဆင့်စီစဉ်ပုံနှင့် ဖိုင်ပုံစံများကို ပြင်ဆင်နိုင်ပါသည်။"],
    ["Dubai, UAE | Premium brand presentation", "阿联酋迪拜｜高端品牌呈现", "ดูไบ สหรัฐอาหรับเอมิเรตส์ | การนำเสนอแบรนด์ระดับพรีเมียม", "ဒူဘိုင်း၊ ယူအေအီး | အဆင့်မြင့် အမှတ်တံဆိပ် တင်ဆက်မှု"],
    ["For a Dubai hospitality, retail or professional-services business, a brief could focus on a refined brand presentation, campaign artwork and a website that clearly communicates service value. If Arabic layouts are part of the project, right-to-left adaptation can be scoped using Arabic text supplied or approved by your qualified reviewer.", "对于迪拜的酒店餐旅、零售或专业服务企业，项目简报可侧重精致的品牌呈现、营销视觉与清晰表达服务价值的网站。如项目涉及阿拉伯语版面，可使用由您的合格审核人员提供或确认的阿拉伯语文案，讨论从右至左的排版适配范围。", "สำหรับธุรกิจโรงแรม ค้าปลีก หรือบริการวิชาชีพในดูไบ บรีฟอาจเน้นการนำเสนอแบรนด์ที่ประณีต ภาพแคมเปญ และเว็บไซต์ที่สื่อสารคุณค่าบริการอย่างชัดเจน หากโปรเจกต์ต้องมีเลย์เอาต์ภาษาอาหรับ เราสามารถกำหนดขอบเขตการจัดวางจากขวาไปซ้าย โดยใช้ข้อความภาษาอาหรับที่ผู้ตรวจสอบที่มีคุณสมบัติเหมาะสมของคุณส่งมาหรืออนุมัติแล้ว", "ဒူဘိုင်းရှိ ဟိုတယ်နှင့် ဧည့်ဝတ်ပြုမှု၊ လက်လီအရောင်း သို့မဟုတ် ကျွမ်းကျင်ဝန်ဆောင်မှုလုပ်ငန်းများအတွက် ပြေပြစ်သော အမှတ်တံဆိပ် တင်ဆက်မှု၊ ကမ်ပိန်းအနုပညာလက်ရာနှင့် ဝန်ဆောင်မှုတန်ဖိုးကို ရှင်းလင်းစွာ ဖော်ပြသည့် ဝက်ဘ်ဆိုက်ကို ဦးစားပေးနိုင်ပါသည်။ ပရောဂျက်တွင် အာရဗီ စာမျက်နှာဖွဲ့စည်းပုံ ပါဝင်ပါက သင့်ကျွမ်းကျင် စစ်ဆေးအတည်ပြုသူက ပေးထားသော သို့မဟုတ် အတည်ပြုထားသော အာရဗီစာသားဖြင့် ညာမှဘယ်သို့ စီစဉ်မှု အတိုင်းအတာကို သတ်မှတ်နိုင်ပါသည်။"],
    ["How remote collaboration can work", "远程合作方式", "แนวทางทำงานร่วมกันทางไกล", "အဝေးမှ ပူးပေါင်းဆောင်ရွက်နိုင်မည့် နည်းလမ်း"],
    ["Share your market, audience, campaign objective, preferred languages, brand assets and expected timeline. We can then propose a scope, agree review and approval milestones, and discuss how to hand over the required files. Local copy, advertising compliance, print specifications and any on-site production requirements should be confirmed with your nominated local partner.", "请提供目标市场、受众、营销目标、首选语言、品牌素材及预计时间。随后我们可提出合作范围、约定审核和确认节点，并讨论所需文件的交付方式。当地文案、广告合规、印刷规格及任何现场制作要求，应由您指定的当地合作伙伴确认。", "แชร์ตลาด กลุ่มเป้าหมาย เป้าหมายแคมเปญ ภาษาที่ต้องการ ทรัพยากรแบรนด์ และกรอบเวลาที่คาดหวัง จากนั้นเราสามารถเสนอขอบเขตงาน ตกลงช่วงทบทวนและอนุมัติ และหารือการส่งมอบไฟล์ที่ต้องการ ส่วนข้อความท้องถิ่น การปฏิบัติตามข้อกำหนดโฆษณา สเปกงานพิมพ์ และงานผลิตหน้างาน ควรยืนยันกับพันธมิตรในพื้นที่ที่คุณกำหนด", "သင့်စျေးကွက်၊ ပစ်မှတ်ပရိသတ်၊ ကမ်ပိန်းရည်မှန်းချက်၊ နှစ်သက်သော ဘာသာစကားများ၊ အမှတ်တံဆိပ်ဖိုင်များနှင့် ခန့်မှန်းထားသော အချိန်ကာလကို မျှဝေပေးပါ။ ထို့နောက် လုပ်ငန်းအတိုင်းအတာ၊ ပြန်လည်သုံးသပ်အတည်ပြုမည့် အဆင့်များနှင့် လိုအပ်သော ဖိုင်များ လွှဲပြောင်းပေးမည့် ပုံစံကို ဆွေးနွေးနိုင်ပါသည်။ ဒေသသုံးစာသား၊ ကြော်ငြာစည်းမျဉ်း လိုက်နာမှု၊ ပုံနှိပ်သတ်မှတ်ချက်များနှင့် ကွင်းဆင်းထုတ်လုပ်မှု လိုအပ်ချက်များကို သင့်သတ်မှတ်ထားသော ဒေသခံ မိတ်ဖက်နှင့် အတည်ပြုသင့်ပါသည်။"],
    ["Explore our capabilities", "了解我们的专业能力", "สำรวจความเชี่ยวชาญของเรา", "ကျွန်ုပ်တို့၏ စွမ်းရည်များကို လေ့လာပါ"],
    ["Explore the services below or send a brief for a proposal specific to your business and market.", "了解以下服务，或提交项目简报，以便讨论针对您的企业与市场的合作方案。", "สำรวจบริการด้านล่าง หรือส่งบรีฟเพื่อหารือข้อเสนอที่เหมาะกับธุรกิจและตลาดของคุณ", "အောက်ပါ ဝန်ဆောင်မှုများကို လေ့လာပါ သို့မဟုတ် သင့်လုပ်ငန်းနှင့် စျေးကွက်အတွက် သင့်လျော်သော အဆိုပြုချက် ဆွေးနွေးရန် လုပ်ငန်းအကျဉ်းချုပ် ပေးပို့ပါ။"],
    ["Working across borders", "跨境合作", "ทำงานร่วมกันข้ามพรมแดน", "နယ်စပ်ဖြတ်ကျော် ပူးပေါင်းမှု"],
    ["Myanmar", "缅甸", "เมียนมา", "မြန်မာ"],
    ["Singapore", "新加坡", "สิงคโปร์", "စင်ကာပူ"],
    ["Myanmar (alternate)", "缅甸（备用）", "เมียนมา (หมายเลขสำรอง)", "မြန်မာ (အခြားဖုန်းနံပါတ်)"]
  ];
  additionalTranslations.push(
    ["Restaurant marketing & menu design","餐饮营销与菜单设计","การตลาดร้านอาหารและออกแบบเมนู","စားသောက်ဆိုင် မားကတ်တင်းနှင့် မီနူးဒီဇိုင်း"],
    ["Restaurant marketing for food & beverage brands","餐饮品牌营销服务","การตลาดร้านอาหารสำหรับแบรนด์อาหารและเครื่องดื่ม","အစားအသောက်နှင့် အဖျော်ယမကာ အမှတ်တံဆိပ်များအတွက် စားသောက်ဆိုင် မားကတ်တင်း"],
    ["Make the menu unmistakable, turn offers into clear visual stories and create a consistent social media presence. WellMax welcomes restaurant and F&B project enquiries from Myanmar, Singapore, Malaysia, Thailand and Dubai.","让菜单清晰易辨，用有条理的视觉呈现优惠，并建立一致的社交媒体形象。WellMax 欢迎来自缅甸、新加坡、马来西亚、泰国及迪拜的餐饮项目咨询。","ทำให้เมนูโดดเด่นเข้าใจง่าย สื่อสารโปรโมชั่นด้วยภาพที่ชัดเจน และสร้างภาพลักษณ์บนโซเชียลมีเดียอย่างสม่ำเสมอ WellMax ยินดีรับการติดต่อเกี่ยวกับโครงการร้านอาหารและธุรกิจอาหารและเครื่องดื่มจากเมียนมา สิงคโปร์ มาเลเซีย ไทย และดูไบ","မီနူးကို ရှင်းလင်းထင်ရှားစေပြီး ပရိုမိုးရှင်းများကို နားလည်လွယ်သော ရုပ်ပုံများဖြင့် တင်ပြကာ လူမှုမီဒီယာတွင် တစ်သမတ်တည်းသော ပုံရိပ်တည်ဆောက်ပါ။ WellMax သည် မြန်မာ၊ စင်ကာပူ၊ မလေးရှား၊ ထိုင်းနှင့် ဒူဘိုင်းမှ စားသောက်ဆိုင်နှင့် အစားအသောက်လုပ်ငန်းများ၏ ပရောဂျက်ဆိုင်ရာ စုံစမ်းမှုများကို ကြိုဆိုပါသည်။"],
    ["Restaurant campaign artwork from the WellMax portfolio","WellMax 作品集中的餐饮营销设计","ผลงานออกแบบแคมเปญร้านอาหารจากพอร์ตโฟลิโอ WellMax","WellMax ၏ စားသောက်ဆိုင် ကမ်ပိန်းဒီဇိုင်း လက်ရာ"],
    ["Menu design that helps people choose","让顾客轻松选择的菜单设计","ออกแบบเมนูให้ลูกค้าเลือกได้ง่าย","ဖောက်သည်များ ရွေးချယ်ရလွယ်ကူစေမည့် မီနူးဒီဇိုင်း"],
    ["Start with the actual menu, accurate prices and representative food photography. Group dishes by how customers order, highlight signature items and give promotional prices a clear hierarchy. For bilingual menus, plan space for both languages before building the artwork.","从实际菜单、准确价格及真实菜品照片开始。按照顾客点餐习惯分类菜品，突出招牌菜，并让促销价格层次清晰。双语菜单应在制作设计稿之前规划两种语言的空间。","เริ่มจากเมนูจริง ราคาที่ถูกต้อง และภาพอาหารที่ตรงกับสินค้า จัดกลุ่มอาหารตามวิธีสั่งของลูกค้า เน้นเมนูซิกเนเจอร์ และจัดลำดับราคาพิเศษให้ชัดเจน สำหรับเมนูสองภาษา ควรวางพื้นที่สำหรับทั้งสองภาษาก่อนทำงานออกแบบ","လက်ရှိမီနူး၊ မှန်ကန်သောဈေးနှုန်းများနှင့် ဟင်းပွဲအစစ်ကို ကိုယ်စားပြုသော ဓာတ်ပုံများမှ စတင်ပါ။ ဖောက်သည်များ မှာယူပုံအလိုက် ဟင်းပွဲများကို အုပ်စုခွဲ၍ အထူးဟင်းပွဲများနှင့် ပရိုမိုးရှင်းဈေးနှုန်းများကို ထင်ရှားစေပါ။ ဘာသာစကားနှစ်မျိုးပါ မီနူးများအတွက် ဒီဇိုင်းမစတင်မီ စာသားနှစ်မျိုးလုံးအတွက် နေရာစီစဉ်ပါ။"],
    ["One promotion, multiple formats","一套促销，多种应用尺寸","หนึ่งโปรโมชั่น หลายรูปแบบ","ပရိုမိုးရှင်းတစ်ခုအတွက် ပုံစံအမျိုးမျိုး"],
    ["A set-meal offer can become a poster, a menu-board panel, a social post and a short vertical video. Keep the offer and product consistent; change the crop, type scale and message order for each placement rather than stretching one design everywhere.","套餐优惠可延伸为海报、菜单灯箱、社交媒体帖文与竖屏短视频。保持产品和优惠信息一致，再根据各渠道分别调整裁切、字号和信息顺序，避免简单拉伸同一设计。","โปรโมชั่นเซ็ตอาหารสามารถต่อยอดเป็นโปสเตอร์ ป้ายเมนู โพสต์โซเชียล และวิดีโอแนวตั้งสั้น ๆ ได้ รักษาข้อเสนอและสินค้าให้สอดคล้องกัน แล้วปรับการครอป ขนาดตัวอักษร และลำดับข้อความให้เหมาะกับแต่ละช่องทาง แทนการยืดดีไซน์เดียวไปใช้ทุกที่","အစားအသောက်တွဲဖက်ပရိုမိုးရှင်းတစ်ခုကို ပိုစတာ၊ မီနူးဘုတ်၊ လူမှုမီဒီယာပို့စ်နှင့် ဒေါင်လိုက်ဗီဒီယိုတိုအဖြစ် ပြောင်းလဲနိုင်သည်။ ကမ်းလှမ်းချက်နှင့် ထုတ်ကုန်ကို တစ်သမတ်တည်းထားပြီး နေရာတစ်ခုစီအတွက် ပုံဖြတ်ပုံ၊ စာလုံးအရွယ်နှင့် စာသားအစီအစဉ်ကို သီးသန့်ညှိပါ။"],
    ["Build an organic content rhythm","建立自然流量内容节奏","สร้างจังหวะคอนเทนต์แบบออร์แกนิก","အခမဲ့ သဘာဝရောက်ရှိမှုအတွက် အကြောင်းအရာအစီအစဉ် တည်ဆောက်ခြင်း"],
    ["A practical starting point is three recurring formats: food close-ups, preparation or team stories, and a clear offer or menu feature. Record saves, enquiries and menu visits as well as views. Reuse the formats customers respond to and refresh the subject matter each week.","建议从三类固定内容开始：菜品特写、制作过程或团队故事，以及清晰的优惠或菜单推荐。除了观看次数，也记录收藏、咨询和菜单访问。保留顾客喜欢的内容形式，每周更新主题。","เริ่มต้นได้ด้วยคอนเทนต์ประจำสามรูปแบบ ได้แก่ ภาพอาหารระยะใกล้ เรื่องราวการทำอาหารหรือทีมงาน และโปรโมชั่นหรือเมนูแนะนำที่ชัดเจน ติดตามทั้งยอดบันทึก การสอบถาม การเข้าชมเมนู และยอดรับชม ใช้รูปแบบที่ลูกค้าตอบรับดี แล้วปรับหัวข้อใหม่ทุกสัปดาห์","ပုံမှန်တင်နိုင်သော အကြောင်းအရာ သုံးမျိုးဖြင့် စတင်ပါ။ ဟင်းပွဲအနီးကပ်ပုံ၊ ပြင်ဆင်ချက်ပြုတ်ပုံ သို့မဟုတ် အဖွဲ့အကြောင်းနှင့် ရှင်းလင်းသော ပရိုမိုးရှင်း သို့မဟုတ် မီနူးအထူးပြု ပို့စ်တို့ ဖြစ်သည်။ ကြည့်ရှုမှုများအပြင် သိမ်းဆည်းမှု၊ စုံစမ်းမေးမြန်းမှုနှင့် မီနူးကြည့်ရှုမှုများကို မှတ်တမ်းတင်ပါ။ ဖောက်သည်များ စိတ်ဝင်စားသော ပုံစံများကို ပြန်သုံးပြီး အပတ်စဉ် အကြောင်းအရာအသစ် ပြောင်းလဲပါ။"],
    ["Prepare a brief for your next campaign","为下一次营销活动准备项目简报","เตรียมบรีฟสำหรับแคมเปญถัดไป","နောက်ထပ်ကမ်ပိန်းအတွက် လုပ်ငန်းအကျဉ်းချုပ် ပြင်ဆင်ပါ"],
    ["Share your menu, brand assets, outlet or target market, preferred languages, offer details, existing photos and launch date. We can then discuss a suitable creative scope, required formats and review milestones. Local copy and promotion terms should be approved before launch.","请提供菜单、品牌素材、门店或目标市场、所需语言、优惠细节、现有照片及上线日期。我们可据此讨论创作范围、所需格式及审核节点。发布前应确认本地文案及促销条款。","ส่งเมนู ไฟล์แบรนด์ สาขาหรือตลาดเป้าหมาย ภาษาที่ต้องการ รายละเอียดโปรโมชั่น ภาพที่มีอยู่ และวันเปิดตัว จากนั้นเราสามารถหารือขอบเขตงานสร้างสรรค์ รูปแบบไฟล์ และขั้นตอนตรวจทานที่เหมาะสม ควรอนุมัติข้อความท้องถิ่นและเงื่อนไขโปรโมชั่นก่อนเผยแพร่","မီနူး၊ အမှတ်တံဆိပ်ဖိုင်များ၊ ဆိုင်ခွဲ သို့မဟုတ် ရည်ရွယ်သည့် ဈေးကွက်၊ အသုံးပြုလိုသော ဘာသာစကား၊ ပရိုမိုးရှင်းအသေးစိတ်၊ ရှိပြီးသားဓာတ်ပုံများနှင့် စတင်မည့်ရက်ကို မျှဝေပါ။ ထို့နောက် သင့်လျော်သည့် ဖန်တီးမှုအတိုင်းအတာ၊ ဖိုင်ပုံစံများနှင့် ပြန်လည်သုံးသပ်မည့် အဆင့်များကို ဆွေးနွေးနိုင်ပါသည်။ မထုတ်ပြန်မီ ဒေသသုံးစာသားနှင့် ပရိုမိုးရှင်းစည်းကမ်းချက်များကို အတည်ပြုသင့်ပါသည်။"],
    ["See restaurant campaign work","查看餐饮营销作品","ดูผลงานแคมเปญร้านอาหาร","စားသောက်ဆိုင် ကမ်ပိန်းလက်ရာများ ကြည့်ရန်"],
    ["Restaurant marketing","餐饮营销","การตลาดร้านอาหาร","စားသောက်ဆိုင် မားကတ်တင်း"]
  );
  additionalTranslations.push(
    ["Malaysia | Multilingual restaurant and retail marketing","马来西亚｜多语种餐饮与零售营销","มาเลเซีย | การตลาดร้านอาหารและค้าปลีกหลายภาษา","မလေးရှား | ဘာသာစကားမျိုးစုံသုံး စားသောက်ဆိုင်နှင့် လက်လီ မားကတ်တင်း"],
    ["For restaurants, cafés and retail brands targeting customers in Kuala Lumpur, Johor Bahru or Penang, we can discuss a coordinated menu, promotional campaign and social content system. Plan format and typography for Malay, English and Chinese where relevant, using text supplied or approved by your local reviewer. Keep prices, product information and promotion terms consistent across print and digital materials.","针对吉隆坡、新山或槟城顾客的餐厅、咖啡馆和零售品牌，我们可以讨论一套配合使用的菜单、促销活动及社交媒体内容方案。根据需要规划马来语、英语和中文的排版，采用由您的当地审核人员提供或批准的文案。确保印刷与数字素材中的价格、产品信息和促销条款一致。","สำหรับร้านอาหาร คาเฟ่ และแบรนด์ค้าปลีกที่ต้องการเข้าถึงลูกค้าในกัวลาลัมเปอร์ ยะโฮร์บาห์รู หรือปีนัง เราสามารถหารือระบบเมนู แคมเปญโปรโมชั่น และคอนเทนต์โซเชียลที่สอดคล้องกัน วางรูปแบบและตัวอักษรภาษามลายู อังกฤษ และจีนตามความเหมาะสม โดยใช้ข้อความที่ผู้ตรวจทานในท้องถิ่นของคุณจัดเตรียมหรืออนุมัติ รักษาราคา ข้อมูลสินค้า และเงื่อนไขโปรโมชั่นให้ตรงกันทั้งสื่อสิ่งพิมพ์และดิจิทัล","ကွာလာလမ်ပူ၊ ဂျိုဟောဘာရူး သို့မဟုတ် ပီနန်ရှိ ဖောက်သည်များကို ရည်ရွယ်သော စားသောက်ဆိုင်များ၊ ကော်ဖီဆိုင်များနှင့် လက်လီအမှတ်တံဆိပ်များအတွက် မီနူး၊ ပရိုမိုးရှင်းကမ်ပိန်းနှင့် လူမှုမီဒီယာအကြောင်းအရာများကို တစ်သမတ်တည်းဖြစ်စေမည့် စနစ်ကို ဆွေးနွေးနိုင်ပါသည်။ လိုအပ်ပါက မလေး၊ အင်္ဂလိပ်နှင့် တရုတ် ဘာသာစကားများအတွက် ဒီဇိုင်းနှင့် စာလုံးပုံစံကို စီစဉ်ပြီး သင့်ဒေသခံ စစ်ဆေးသူ ပေးထားသော သို့မဟုတ် အတည်ပြုထားသော စာသားကို အသုံးပြုပါ။ ပုံနှိပ်နှင့် ဒစ်ဂျစ်တယ် ဖိုင်များတွင် ဈေးနှုန်း၊ ထုတ်ကုန်အချက်အလက်နှင့် ပရိုမိုးရှင်းစည်းကမ်းချက်များကို ကိုက်ညီစေပါ။"]
  );
  additionalTranslations.forEach(function (row) {
    ['zh', 'th', 'my'].forEach(function (language, index) {
      dictionaries[language][row[0]] = row[index + 1];
    });
  });

  var originalText = new WeakMap();
  var lastText = new WeakMap();
  var originalAttributes = new WeakMap();

  function normalized(value) {
    return value.replace(/\s+/g, ' ').trim().replace(/^[←→↗↓↑]\s*|\s*[←→↗↓↑]$/g, '').trim();
  }

  function translated(value, language) {
    if (language === 'en') return value;
    var clean = normalized(value);
    var prefixMatch = value.match(/^\s*([←→↗↓↑])\s*/);
    var suffixMatch = value.match(/\s*([←→↗↓↑])\s*$/);
    var dictionary = dictionaries[language];
    if (!Object.prototype.hasOwnProperty.call(dictionary, clean)) return value;
    return (prefixMatch ? prefixMatch[1] + ' ' : '') + dictionary[clean] + (suffixMatch ? ' ' + suffixMatch[1] : '');
  }

  function translateNode(node, language) {
    if (!originalText.has(node) || node.nodeValue !== lastText.get(node)) originalText.set(node, node.nodeValue);
    var source = originalText.get(node);
    if (!source || !source.trim()) return;
    var leading = source.match(/^\s*/)[0];
    var trailing = source.match(/\s*$/)[0];
    var value = translated(source.trim(), language);
    // The English article in this deliberately split heading is absent in all three translations.
    var next = node.nextSibling;
    if (language !== 'en' && source.trim() === 'a' && node.parentElement.tagName === 'H2' && next && next.tagName === 'EM') {
      var nextText = next.firstChild;
      if (nextText && (originalText.get(nextText) || nextText.nodeValue).trim() === 'difference.') value = '';
    }
    var output = leading + value + trailing;
    lastText.set(node, output);
    if (node.nodeValue !== output) node.nodeValue = output;
  }

  function translateElement(element, language) {
    ['placeholder', 'aria-label', 'title', 'alt'].forEach(function (attribute) {
      if (!element.hasAttribute(attribute)) return;
      var saved = originalAttributes.get(element) || {};
      var dynamicLabel = element.dataset.i18nLabel;
      if (dynamicLabel && (attribute === 'aria-label' || attribute === 'title')) saved[attribute] = dynamicLabel;
      else if (!saved[attribute]) saved[attribute] = element.getAttribute(attribute);
      originalAttributes.set(element, saved);
      element.setAttribute(attribute, translated(saved[attribute], language));
    });
  }

  function applyLanguage(language) {
    if (supported.indexOf(language) === -1) language = 'en';
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : language;
    document.documentElement.dataset.language = language;

    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var parent = node.parentElement;
        if (!parent || parent.closest('script,style,noscript,code,pre,svg')) return NodeFilter.FILTER_REJECT;
        if (parent.closest('.language-select-wrap option')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) { translateNode(node, language); });
    document.querySelectorAll('[placeholder],[aria-label],[title],[alt]').forEach(function (element) { translateElement(element, language); });

    var select = document.querySelector('.language-select');
    if (select) select.value = language;
    try { window.localStorage.setItem(storageKey, language); } catch (error) {}
  }

  function savedLanguage() {
    try {
      var saved = window.localStorage.getItem(storageKey);
      return supported.indexOf(saved) > -1 ? saved : 'en';
    } catch (error) {
      return 'en';
    }
  }

  function mountLanguageSwitch() {
    var dock = document.querySelector('.preference-dock');
    if (!dock) {
      dock = document.createElement('div');
      dock.className = 'preference-dock';
      dock.setAttribute('aria-label', 'Display and language preferences');
      document.body.appendChild(dock);
    }

    var wrap = document.createElement('label');
    wrap.className = 'language-select-wrap';
    wrap.innerHTML = '<span class="sr-only">Language</span><select class="language-select" aria-label="Language"><option value="en">English</option><option value="zh">中文</option><option value="th">ไทย</option><option value="my">မြန်မာ</option></select>';
    dock.insertBefore(wrap, dock.firstChild);

    var select = wrap.querySelector('select');
    select.addEventListener('change', function () { applyLanguage(select.value); });
    document.addEventListener('wellmax:themechange', function () {
      applyLanguage(document.documentElement.dataset.language || 'en');
    });
    applyLanguage(savedLanguage());

    var observer = new MutationObserver(function (records) {
      var hasNewContent = records.some(function (record) { return record.addedNodes.length; });
      if (hasNewContent) applyLanguage(document.documentElement.dataset.language || 'en');
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountLanguageSwitch, { once: true });
  else mountLanguageSwitch();
})();
