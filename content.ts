export type Lang = "en" | "ar";
type L2<A> = { en: A; ar: A };
export type Project = { id: string; images: string[]; video: string; title: L2<string>; status: L2<string>; desc: L2<string>; facts?: L2<string[]>; tech: string[]; parts: L2<string[]> };

// ====== أضف بياناتك هنا / EDIT YOUR INFORMATION HERE ======
export const CONFIG = {
  email: "",          // e.g. "you@example.com"  (enables the contact form + Email link)
  whatsapp: "",       // e.g. "https://wa.me/966XXXXXXXXX"
  linkedin: "",       // e.g. "https://www.linkedin.com/in/your-profile"
  institution: {en: "Arab Academics University for Science & Technology (AAU)", ar: "جامعة الأكاديميين العرب للعلوم والتكنولوجيا (AAU)"}  // university name, optional
};
/* Add images/videos per project: images:["img/robot1.jpg"], video:"img/demo.mp4" */
export const PROJECTS: Project[] = [
 {id:"roobozaar", images:["/projects/roobozaar-1.jpg","/projects/roobozaar-2.jpg","/projects/roobozaar-3.jpg"], video:"",
  title:{en:"ROOBOZAAR – Autonomous Delivery Robot",ar:"ROOBOZAAR – روبوت توصيل ذاتي الحركة"},
  status:{en:"Graduation project · platform built, autonomy in development and validation",ar:"مشروع تخرج · المنصة الميكانيكية منفّذة، والقيادة الذاتية قيد التطوير والتحقق"},
  desc:{en:"An autonomous delivery robot built on sensing, localization, path planning and intelligent navigation.",ar:"روبوت توصيل ذاتي الحركة يعتمد على تقنيات الاستشعار وتحديد المواقع والتخطيط للمسار والتنقل الذكي."},
  facts:{en:["Team graduation project at Arab Academics University for Science & Technology (AAU), supervised by Prof. Dr. Eng. Abdulrahman Mabkhot Al-Dhanebi.","Three-wheel layout: a rear hub motor drives the robot and the two front wheels use Ackermann steering.","Welded steel chassis with a metal body, about 130 cm long and 70 cm wide at the front.","Design targets: 100 kg payload and 20 km/h maximum speed.","Static simulation of the chassis frame gave a safety factor of about 11.9.","Storage compartment designed with an electronic lock and QR-code authentication.","An Arduino Uno handles low-level control and talks to the ROS high-level system over UART.","Problems solved: a suspension bracket that failed under 10 kg was redesigned, and an underpowered servo was replaced with a modified wiper motor for steering.","The report states that full stability and safety testing has not been carried out yet."],
   ar:["مشروع تخرج جماعي في جامعة الأكاديميين العرب للعلوم والتكنولوجيا (AAU) بإشراف أ.د.م. عبدالرحمن مبخوت الضنبي.","هيكل بثلاث عجلات: محرك هَب خلفي للدفع وعجلتان أماميتان بنظام توجيه أكرمان.","شاسيه فولاذي ملحوم وهيكل معدني بطول 130 سم تقريباً وعرض 70 سم في المقدمة.","أهداف التصميم: حمولة 100 كجم وسرعة قصوى 20 كم/س.","أظهرت المحاكاة الإستاتيكية لإطار الشاسيه معامل أمان يقارب 11.9.","حجرة تخزين مصمَّمة بقفل إلكتروني وتوثيق عبر رمز QR.","متحكم Arduino Uno للتحكم منخفض المستوى ويتصل بنظام ROS عالي المستوى عبر UART.","مشكلات تم حلها: إعادة تصميم حامل تعليق انهار تحت أقل من 10 كجم، واستبدال سيرفو ضعيف بمحرك مساحات معدَّل للتوجيه.","يذكر التقرير أن اختبارات الثبات والسلامة الشاملة لم تُجرَ بعد."]},
  tech:["ROS 2 Humble","LiDAR","Orbbec Astra Pro","GPS","IMU","Arduino","Autonomous Navigation"],
  parts:{en:["Perception","Localization & Mapping","Path Planning","Motion Control"],ar:["الإدراك (Perception)","تحديد الموقع والخرائط","تخطيط المسار","التحكم بالحركة"]}}
];
/* ===== TEXT (English / Arabic) ===== */
export const T = {
en:{n_about:"About",n_exp:"Experience",n_proj:"Projects",n_edu:"Education",n_contact:"Contact",
h_name:"Yassin Abdo",h_role:"Mechatronics Engineer",h_tag:"Engineering Ideas into Practical Solutions.",
h_desc:"Mechatronics engineer interested in engineering systems and renewable energy, with experience installing and designing solar energy systems and calculating electrical loads, aiming to develop innovative technical solutions.",
b_proj:"Explore My Projects",b_contact:"Contact Me",
a_h:"About me",
a_p:["I hold a Bachelor’s degree in Mechatronics Engineering (2025), where I built a foundation across mechanical, electrical and control systems.","Alongside my studies and since graduating, I have worked on off-grid home solar systems, from calculating loads to choosing the right panels, batteries and inverters.","I enjoy turning engineering ideas into practical solutions that work outside the lab."],
a_l:["Academic background in Mechatronics Engineering","Electrical systems, control and automation","Hands-on experience with solar energy systems","Interest in robotics and intelligent systems","Passion for practical engineering solutions"],
e_h:"Experience and skills",e_lead:"Two years of practical work designing and installing independent solar systems for homes.",
e_sub:"Solar systems · 2 years",s_sub:"Technical skills",
e_l:["Installing home solar energy systems","Calculating electrical loads","Sizing batteries and solar panels","Working with inverters and solar charge controllers","Designing off-grid systems"],
sk:[["Mechatronics Engineering","Mechanical, electrical and control systems working together"],["Solar Energy Systems","Off-grid design, sizing and installation"],["Electrical Systems","Load calculation, inverters, charge controllers"],["Robotics & Automation","ROS 2, LiDAR, Arduino, autonomous navigation"],["Engineering Design","From requirements to a working system"],["Technical Problem Solving","Practical, hands-on troubleshooting"]],
p_h:"Engineering projects",p_lead:"Select a project to see its details.",p_more:"View details",p_tech:"Technologies",p_parts:"Key components",
p_media:"Photos and videos will appear here. Add file paths to this project in the PROJECTS list.",
ed_h:"Education",ed_deg:"Bachelor’s Degree in Mechatronics Engineering",ed_yr:"Graduation year: 2025",ed_inst:"Institution name: add it in CONFIG.",ed_more:"Certificates and courses can be added here.",
c_h:"Contact me",c_lead:"Send a message about a project, a system design or a collaboration.",c_none:"Contact links will appear here once you add them in CONFIG.",
f_name:"Full name",f_email:"Email address",f_subj:"Subject",f_msg:"Message",f_send:"Send message",
f_err:"Please fill in every field with a valid email.",f_noemail:"Sending is not set up yet. Add your email in CONFIG.",f_ok:"Opening your email app to send the message.",
foot:"Mechatronics Engineer"},
ar:{n_about:"من أنا",n_exp:"الخبرات",n_proj:"المشاريع",n_edu:"التعليم",n_contact:"التواصل",
h_name:"ياسين عبده",h_role:"مهندس ميكاترونكس",h_tag:"أحوّل الأفكار الهندسية إلى حلول عملية.",
h_desc:"مهندس ميكاترونكس مهتم بالأنظمة الهندسية والطاقة المتجددة، ولديه خبرة في تركيب وتصميم أنظمة الطاقة الشمسية وحساب الأحمال الكهربائية، ويسعى إلى تطوير حلول تقنية مبتكرة.",
b_proj:"استعرض مشاريعي",b_contact:"تواصل معي",
a_h:"من أنا",
a_p:["حاصل على بكالوريوس هندسة الميكاترونكس (2025)، وبنيت خلالها أساساً في الأنظمة الميكانيكية والكهربائية وأنظمة التحكم.","عملت على أنظمة الطاقة الشمسية المنزلية المستقلة، من حساب الأحمال إلى اختيار الألواح والبطاريات والإنفرترات المناسبة.","أحب تحويل الأفكار الهندسية إلى حلول عملية تعمل في الواقع."],
a_l:["خلفية أكاديمية في هندسة الميكاترونكس","اهتمام بالأنظمة الكهربائية والتحكم والأتمتة","خبرة عملية في أنظمة الطاقة الشمسية","اهتمام بالروبوتات والأنظمة الذكية","شغف بتطوير الحلول الهندسية العملية"],
e_h:"الخبرات والمهارات",e_lead:"سنتان من العمل العملي في تصميم وتركيب أنظمة شمسية مستقلة للمنازل.",
e_sub:"الأنظمة الشمسية · سنتان",s_sub:"المهارات التقنية",
e_l:["تركيب أنظمة الطاقة الشمسية المنزلية","حساب الأحمال الكهربائية","تحديد سعات البطاريات والألواح الشمسية","التعامل مع الإنفرترات ومنظمات الشحن الشمسية","تصميم الأنظمة المستقلة عن الشبكة"],
sk:[["هندسة الميكاترونكس","تكامل الأنظمة الميكانيكية والكهربائية وأنظمة التحكم"],["أنظمة الطاقة الشمسية","تصميم وتحديد سعات وتركيب أنظمة مستقلة"],["الأنظمة الكهربائية","حساب الأحمال، الإنفرترات، منظمات الشحن"],["الروبوتات والأتمتة","ROS 2 وLiDAR وArduino والملاحة الذاتية"],["التصميم الهندسي","من المتطلبات إلى نظام يعمل"],["حل المشكلات التقنية","تشخيص عملي للأعطال"]],
p_h:"المشاريع الهندسية",p_lead:"اختر مشروعاً لعرض تفاصيله.",p_more:"عرض التفاصيل",p_tech:"التقنيات",p_parts:"أبرز المكونات",
p_media:"ستظهر الصور والفيديو هنا. أضف مسارات الملفات لهذا المشروع في قائمة PROJECTS.",
ed_h:"التعليم",ed_deg:"بكالوريوس هندسة الميكاترونكس",ed_yr:"سنة التخرج: 2025",ed_inst:"اسم المؤسسة التعليمية: أضفه في CONFIG.",ed_more:"يمكن إضافة الشهادات والدورات هنا.",
c_h:"تواصل معي",c_lead:"أرسل رسالة بخصوص مشروع أو تصميم نظام أو تعاون.",c_none:"ستظهر روابط التواصل هنا بعد إضافتها في CONFIG.",
f_name:"الاسم الكامل",f_email:"البريد الإلكتروني",f_subj:"الموضوع",f_msg:"الرسالة",f_send:"إرسال الرسالة",
f_err:"يرجى تعبئة جميع الحقول ببريد إلكتروني صحيح.",f_noemail:"الإرسال غير مفعّل بعد. أضف بريدك في CONFIG.",f_ok:"جارٍ فتح تطبيق البريد لإرسال الرسالة.",
foot:"مهندس ميكاترونكس"}};

