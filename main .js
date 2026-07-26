//التعريف بالمتغيرات
let userInput = document.getElementById("userInput")
let messages = document.getElementById("messages")
let messageBox = document.getElementById("messageBox")
let msgBox1 = document.getElementById("msgBox1")
let msgBox2 = document.getElementById("msgBox2")
let msgBox3 = document.getElementById("msgBox3")
let msgBox4 = document.getElementById("msgBox4")
let sendBtn = document.getElementById("sendBtn")
let h1 = document.getElementById("h1")
let h2 = document.getElementById("h2")
let h4 = document.getElementById("h4")
let h5 = document.getElementById("h5")
let h6 = document.getElementById("h6")
let h7 = document.getElementById("h7")
let h8 = document.getElementById("h8")
let h31 = document.getElementById("h31")
let h32 = document.getElementById("h32")
let h33 = document.getElementById("h33")
let p = document.getElementById("p")
let a1 = document.getElementById("a1")
let a2 = document.getElementById("a2")
let a3 = document.getElementById("a3")
let a4 = document.getElementById("a4")
let nav1 = document.getElementById("nav1")
let nav2 = document.getElementById("nav2")
let nav3 = document.getElementById("nav3")
let nav4 = document.getElementById("nav4")
let nav5 = document.getElementById("nav5")
let msg1 = document.getElementById("msg1")
let msg2 = document.getElementById("msg2")
let msg3 = document.getElementById("msg3")
let msg4 = document.getElementById("msg4")
let img = document.createElement("img");
let mode = document.getElementById("mode");
let langSelect = document.getElementById("langSelect");
let voiceBtn = document.getElementById("voiceBtn");





let dark = false;

mode.addEventListener("click", function () {
    if (dark === false) {
        document.body.style.backgroundColor = "#000000";
        document.getElementById("h5").style.color = "white";
        document.getElementById("h51").style.color = "white";
        document.getElementById("p").style.color = "white";
        dark = true;
    } else {
        document.body.style.backgroundColor = "#fdfbf7";
        document.getElementById("h5").style.color = "#000000";
        document.getElementById("h51").style.color = "#000000";
        document.getElementById("p").style.color = "var(--text-main)";
        dark = false;
    }
});




// حدث تغيير لغة الصفحة بناءً على القائمة المنسدلة
langSelect.addEventListener("change", function() {
    
    // إذا اختار المستخدم اللغة العربية (ar)
    if (langSelect.value === "ar") {
        h1.textContent = "دليل معالم مصر";
        h2.textContent = "من الإسكندرية إلى أسوان، مصر مهد الحضارات.";
        h31.textContent = "أبو الهول";
        h32.textContent = "الأهرامات";
        h33.textContent = "المتحف المصرى الكبير";
        h4.textContent = "القائمة";
        h5.textContent = "مع أطيب التمنيات برحلة ممتعة عبر تاريخ مصر.";
        h6.textContent = "ادخل اسم المعلم السياحى";
        h7.textContent = "المصادر";
        h8.textContent = "مصر جاءت ثم جاء التاريخ";
        p.textContent = "يساعدك هذا الموقع على التعرف على تاريخ أثر فرعوني محدد، بما في ذلك أصوله، ومؤسسه، والغرض من تشييده، وغيرها من المعلومات المهمة التي قد تود معرفتها عن الموقع.";
        userInput.placeholder = "ادخل اسم المعلم السياحى"; // تحديث نص حقل الإدخال للعربي
        sendBtn.textContent = "إرسال";
        SeeMore2.textContent = "عرض المزيد";
        SeeMore1.textContent = "عرض المزيد";
        SeeMore3.textContent = "عرض المزيد";
        a1.textContent ="1- وزارة الثقافة المصرية";
        a2.textContent = "2- وزارة السياحة المصرية";
        a3.textContent = "3- وزارة البيئة المصرية";
        a4.textContent = "4- بنك المعرفة المصرى";
        nav1.textContent = "الرئيسية";
        nav2.textContent = "الصور";
        nav3.textContent = "النموذج";
        nav4.textContent = "المصادر";
        nav5.textContent = "اللوحة";
        document.body.style.direction = 'rtl';
        document.body.style.textAlign = 'right';
    } 
    // إذا اختار المستخدم اللغة الإنجليزية (en)
    else if (langSelect.value === "en") {
        h1.textContent = "Egypt Landmarks Guide";
        h2.textContent = "From Alexandria to Aswan, Egypt is the cradle of civilizations.";
        h31.textContent = "The Sphinx";
        h32.textContent = "The Pyramids";
        h33.textContent = "The Grand Egyptian Museum";
        h4.textContent = "Menu";
        h5.textContent = "Wishing you an enjoyable journey through Egypt's history.";
        h6.textContent = "Enter Landmark Name";
        h7.textContent = "Sources";
        h8.innerHTML = "Egypt came, <br> then history followed";
        p.textContent = "This website helps you learn about the history of a specific Pharaonic monument, including its origins, founder, purpose of construction, and other important information you might want to know about the site.";
        userInput.placeholder = "Enter the name of the tourist attraction"; // تحديث نص حقل الإدخال للإنجليزي
        sendBtn.textContent = "Submit";
        SeeMore2.textContent = "See More";
        SeeMore1.textContent = "See More";
        SeeMore3.textContent = "See More";
        a1.textContent = "1- The Egyptian Ministry of Culture";
        a2.textContent = "2- The Egyptian Ministry of Tourism";
        a3.textContent = "3- The Egyptian Ministry of Environment";
        a4.textContent = "4- Egyptian Knowledge Bank";
        nav1.textContent = "Home";
        nav2.textContent = "Gallery";
        nav3.textContent = "Form";
        nav4.textContent = "Sources";
        nav5.textContent = "Bannar";
        document.body.style.direction = 'ltr';
        document.body.style.textAlign = 'left';
    }
});



























//قاعدة البيانات للنموذج
sendBtn.addEventListener("click" , function(e){
    e.preventDefault();
    let abc = userInput.value.toLowerCase().trim();
// ==================== الدفعة الأولى من معالم مصر (1 - 10) ====================

// 1. الأهرامات الثلاثة (The Pyramids)
if (abc === "الأهرامات" || abc === "الاهرامات" || abc === "the pyramids" || abc === "pyramids") {
    img.src = "pyramids.jpg";
    img.alt = "صورة الأهرامات";
    img.style.width = "600px";
    img.style.marginTop = "20px";
    img.style.position = "absolute";        
    document.getElementById("image-container").appendChild(img);

    if (abc.match(/[\u0600-\u06FF]/)) {
        msg1.textContent = ": اسم المكان";
        msgBox1.textContent = "أهرامات الجيزة";
        msg2.textContent = ": الموقع الجغرافي"; 
        msgBox2.textContent = "تقع على هضبة الجيزة في محافظة الجيزة، على الضفة الغربية لنهر النيل بالقرب من القاهرة الكبرى.";
        msg3.textContent = ": سبب الإنشاء";
        msgBox3.textContent = "شُيدت كقلاع ومقابر ملكية خالدة للفراعنة خوفو وخفرع ومنقرع، لتأمين أجسادهم ومقتنياتهم الفاخرة لرحلة الخلود الأبدية في العالم الآخر وفق معتقدهم القديم.";
        msg4.textContent = ": الوصف"; 
        msgBox4.textContent = "تتجلى المعجزة المعمارية في هرم خوفو الأكبر البالغ ارتفاعه الأصلي 146 متراً، حيث رُصت 2.3 مليون كتلة صخرية بتناظر هندسي مذهل يتماشى فلكياً مع النجوم والاتجاهات الأربعة بدقة فائقة، يليه هرم خفرع المحتفظ بكسوته العلوية، وهرم منقرع الأصغر المكسو بالجرانيت الوردي.";
    } else {
        msg1.textContent = "Place Name:";
        msgBox1.textContent = "The Pyramids of Giza";
        msg2.textContent = "Geographic Location:"; 
        msgBox2.textContent = "Located on the Giza Plateau in Giza Governorate, on the west bank of the Nile near Cairo.";
        msg3.textContent = "Reason for Construction:";
        msgBox3.textContent = "Built as monumental royal tombs for Pharaohs Khufu, Khafre, and Menkaure, to safeguard their bodies and treasures for their eternal journey into the afterlife.";
        msg4.textContent = "Description:"; 
        msgBox4.textContent = "The Great Pyramid of Khufu stands as an ancient wonder, originally 146 meters high, composed of 2.3 million limestone blocks perfectly aligned with the cardinal points and stars. Neighboring it are Khafre's pyramid, retaining its upper casing, and the smaller Menkaure clad in pink granite.";
    }
}

// 2. أبو الهول (The Sphinx)
else if (abc === "أبو الهول" || abc === "ابو الهول" || abc === "the sphinx" || abc === "sphinx") {
    img.src = "sphinx.jpg";
    img.alt = "صورة أبو الهول";
    img.style.width = "600px";
    img.style.marginTop = "20px";
    img.style.position = "absolute";        
    document.getElementById("image-container").appendChild(img);

    if (abc.match(/[\u0600-\u06FF]/)) {
        msg1.textContent = ": اسم المكان";
        msgBox1.textContent = "تمثال أبو الهول";
        msg2.textContent = ": الموقع الجغرافي"; 
        msgBox2.textContent = "يقع على هضبة الجيزة بجوار الأهرامات الثلاثة في محافظة الجيزة.";
        msg3.textContent = ": سبب الإنشاء";
        msgBox3.textContent = "نُحت في عهد الملك خفرع ليكون حارساً مقدساً للمجمع الجنائزي الملكي، دامجاً حكمة العقل البشري وقوة الأسد لبث الرعب في نفوس لصوص المقابر والأرواح الشريرة.";
        msg4.textContent = ": الوصف"; 
        msgBox4.textContent = "أضخم تمثال أحادي الصخرة في العالم بطول 73 متراً وارتفاع 20 متراً. يمثل جسد أسد رابض برأس فرعون، وتكمن عبقريته المعمارية في نحته مباشرة من صخر الهضبة الطبيعي، واستغلال التدرج الجيولوجي للصخور لتشكيل تفاصيل الجسد بدقة لامتناهية.";
    } else {
        msg1.textContent = "Place Name:";
        msgBox1.textContent = "The Great Sphinx";
        msg2.textContent = "Geographic Location:"; 
        msgBox2.textContent = "Situated on the Giza Plateau adjacent to the pyramids in Giza Governorate.";
        msg3.textContent = "Reason for Construction:";
        msgBox3.textContent = "Carved during King Khafre's reign to serve as a divine guardian for the royal necropolis, merging human intellect with feline strength to deter tomb raiders.";
        msg4.textContent = "Description:"; 
        msgBox4.textContent = "The largest monolith statue in the world, 73 meters long and 20 meters high. It features a lion's body with a pharaoh's head, masterfully carved straight out of the natural limestone bedrock of the plateau.";
    }
}

// 3. معبد أبو سمبل الكبير (Abu Simbel)
else if (abc === "أبو سمبل" || abc === "ابو سمبل" || abc === "معبد ابو سمبل" || abc === "abu simbel") {
    img.src = "abu_simbel.jpg";
    img.alt = "صورة معبد أبو سمبل";
    img.style.width = "600px";
    img.style.marginTop = "20px";
    img.style.position = "absolute";        
    document.getElementById("image-container").appendChild(img);

    if (abc.match(/[\u0600-\u06FF]/)) {
        msg1.textContent = ": اسم المكان";
        msgBox1.textContent = "معبد أبو سمبل الكبير";
        msg2.textContent = ": الموقع الجغرافي"; 
        msgBox2.textContent = "يقع في أسوان بجنوب مصر، منحوتاً في تلة صخرية على الضفة الغربية لبحيرة ناصر.";
        msg3.textContent = ": سبب الإنشاء";
        msgBox3.textContent = "شيده الملك رمسيس الثاني لتخليد انتصاره الأسطوري في معركة قادش، ولإبراز عظمته وقوته أمام ممالك النوبة وتكريم الآلهة الكبرى.";
        msg4.textContent = ": الوصف"; 
        msgBox4.textContent = "أعجوبة هندسية وفلكية محفورة بالكامل داخل الجبل الصخري. تتصدر واجهته أربعة تماثيل جالسة لرمسيس الثاني بارتفاع 20 متراً، وتخترق الشمس عمق المعبد المظلم مرتين في السنة فقط (22 أكتوبر و22 فبراير) لتضيء وجه الملك بعبقرية فلكية فريدة.";
    } else {
        msg1.textContent = "Place Name:";
        msgBox1.textContent = "Abu Simbel Temple";
        msg2.textContent = "Geographic Location:"; 
        msgBox2.textContent = "Located in Aswan, southern Egypt, carved into a sandstone cliff on the western bank of Lake Nasser.";
        msg3.textContent = "Reason for Construction:";
        msgBox3.textContent = "Commissioned by Ramesses II to commemorate his historic victory at the Battle of Kadesh and to project his absolute power over the Nubian lands.";
        msg4.textContent = "Description:"; 
        msgBox4.textContent = "An architectural and astronomical marvel cut entirely into the mountain. The facade features four colossal 20-meter statues of Ramesses II, designed so solar rays penetrate the dark sanctuary only twice a year to illuminate the king's face.";
    }
}

// 4. معبد الكرنك (Karnak Temple)
else if (abc === "الكرنك" || abc === "معبد الكرنك" || abc === "karnak" || abc === "karnak temple") {
    img.src = "karnak.jpg";
    img.alt = "صورة معبد الكرنك";
    img.style.width = "600px";
    img.style.marginTop = "20px";
    img.style.position = "absolute";        
    document.getElementById("image-container").appendChild(img);

    if (abc.match(/[\u0600-\u06FF]/)) {
        msg1.textContent = ": اسم المكان";
        msgBox1.textContent = "معبد الكرنك";
        msg2.textContent = ": الموقع الجغرافي"; 
        msgBox2.textContent = "يقع في مدينة الأقصر بصعيد مصر، على الضفة الشرقية لنهر النيل.";
        msg3.textContent = ": سبب الإنشاء";
        msgBox3.textContent = "تأسس كأكبر دار عبادة دينية في التاريخ القديم مخصصة لعبادة ثالوث طيبة المقدّس (آمون رع، وموت، وخونسو)، وشارك في بنائه ملوك متعاقبون لأكثر من 2000 عام.";
        msg4.textContent = ": الوصف"; 
        msgBox4.textContent = "مجمع ديني شاسع، تبدأ إثارته من صالة الأعمدة الكبرى التي تضم 134 عموداً عملاقاً مصطفة كغابة حجرية مهيبة يصل ارتفاعها إلى 21 متراً، وتتوجها تيجان على شكل زهور البردي المفتوحة المغطاة بنقوش غائرة تروي أسرار المعارك والصلوات الفرعونية.";
    } else {
        msg1.textContent = "Place Name:";
        msgBox1.textContent = "Karnak Temple";
        msg2.textContent = "Geographic Location:"; 
        msgBox2.textContent = "Located in Luxor, Upper Egypt, on the eastern bank of the Nile River.";
        msg3.textContent = "Reason for Construction:";
        msgBox3.textContent = "Established as the largest religious complex in ancient history, dedicated to the worship of the Theban Triad (Amun-Ra, Mut, and Khonsu) over a span of 2,000 years.";
        msg4.textContent = "Description:"; 
        msgBox4.textContent = "A massive complex famous for its Great Hypostyle Hall, featuring 134 colossal columns arranged like a stone forest. Rising up to 21 meters, these columns are topped with open papyrus capitals carved with historic battles and sacred rituals.";
    }
}

// 5. معبد الأقصر (Luxor Temple)
else if (abc === "معبد الأقصر" || abc === "معبد الاقصر" || abc === "luxor temple") {
    img.src = "luxor_temple.jpg";
    img.alt = "صورة معبد الأقصر";
    img.style.width = "600px";
    img.style.marginTop = "20px";
    img.style.position = "absolute";        
    document.getElementById("image-container").appendChild(img);

    if (abc.match(/[\u0600-\u06FF]/)) {
        msg1.textContent = ": اسم المكان";
        msgBox1.textContent = "معبد الأقصر";
        msg2.textContent = ": الموقع الجغرافي"; 
        msgBox2.textContent = "يقع على الضفة الشرقية لنهر النيل في قلب مدينة الأقصر الحالية.";
        msg3.textContent = ": سبب الإنشاء";
        msgBox3.textContent = "شيده الملوك أمنحوتب الثالث ورمسيس الثاني ليكون المقر الرئيسي لاحتفالات 'الأوبت' السنوية وعيد تجديد شباب الملك وتأكيد شرعيته الإلهية.";
        msg4.textContent = ": الوصف"; 
        msgBox4.textContent = "تحفة معمارية متناسقة تبدأ بصرح رمسيس الثاني الضخم وتماثيله العملاقة ومسلته الشاهقة، ويرتبط المعبد بمعبد الكرنك عبر 'طريق الكباش' الأسطوري الممتد بطول 2.7 كيلومتر والمحاط بمئات التماثيل المنحوتة لحراسة المواكب الملكية التاريخية.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Luxor Temple";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Located on the east bank of the Nile River in the heart of Luxor city.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Constructed by Amenhotep III and Ramesses II as the primary setting for the annual Opet Festival, aimed at rejuvenating the king's divine right to rule.";msg4.textContent = "Description:";msgBox4.textContent = "An architectural masterpiece beginning with the grand pylon of Ramesses II, giant statues, and a soaring obelisk. It is linked to Karnak Temple via the legendary 2.7 km Avenue of Sphinxes, bordered by hundreds of sandstone statues.";}}// 6. وادي الملوك (Valley of the Kings)else if (abc === "وادي الملوك" || abc === "وادي الملوك" || abc === "valley of the kings" || abc === "kings valley") {img.src = "valley_kings.jpg";img.alt = "صورة وادي الملوك";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "وادي الملوك";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع خلف التلال الجبلية على الضفة الغربية لنهر النيل بمدينة الأقصر.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "اتخذه فراعنة الدولة الحديثة كموقع دفن سري مخفي في بطن الجبل لحماية مومياواتهم وكنوزهم الوفيرة من أيدي لصوص المقابر الذين نهبوا الأهرامات المكشوفة.";msg4.textContent = ": الوصف";msgBox4.textContent = "متاهة أرضية غامضة تضم أكثر من 60 مقبرة ملكية (أشهرها توت عنخ آمون). تمتد المقابر كممرات هابطة منحوتة في صخور الحجر الجيري، وتزدان جدرانها بنقوش ملونة زاهية لم تفقد بريقها، تمثل خرائط تائهة وكتابات سحرية للعبور إلى الجنة.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Valley of the Kings";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Hidden within the mountain canyons on the west bank of the Nile in Luxor.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Chosen by New Kingdom pharaohs as a hidden burial site to safeguard their mummies and golden treasures from tomb raiders who plagued the visible pyramids.";msg4.textContent = "Description:";msgBox4.textContent = "A mysterious underground necropolis of over 60 royal tombs. Deep staircases and corridors cut into limestone lead to burial chambers, adorned with remarkably preserved, colorful frescoes depicting maps of the underworld.";}}// 7. معبد حتشبسوت (Hatshepsut Temple)else if (abc === "معبد حتشبسوت" || abc === "حتشبسوت" || abc === "hatshepsut" || abc === "hatshepsut temple") {img.src = "hatshepsut.jpg";img.alt = "صورة معبد حتشبسوت";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "معبد حتشبسوت (الدير البحري)";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع أسفل المنحدر الصخري الشاهق لمنطقة الدير البحري على الضفة الغربية للأقصر.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "شيدته الملكة حتشبسوت ليكون معبداً جنائزياً يرسخ شرعية حكمها كامرأة تحكم مصر كابنة إلهية للآلهة، وتوثيقاً لرحلاتها التجارية الناجحة.";msg4.textContent = ": الوصف";msgBox4.textContent = "طفرة هندسية عبقرية صممها المعماري 'سنموت'، حيث يتكون المعبد من ثلاثة طوابق متصاعدة على هيئة شرفات مفتوحة تربطها منحدرات ضخمة، وتندمج أروقته الكلاسيكية المربعة مع الخطوط الرأسية للمنحدر الصخري الطبيعي للجبل وكأنه نبت منه بانسجام بصري مذهل.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Hatshepsut Temple";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Situated beneath the limestone cliffs of Deir el-Bahari on the west bank of Luxor.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Commissioned by Queen Hatshepsut to legitimize her reign as a female pharaoh by proclaiming her divine lineage and detailing her famous trading expeditions.";msg4.textContent = "Description:";msgBox4.textContent = "An architectural breakthrough designed by Senenmut. It features three terraced levels connected by grand ramps. Its clean columns blend harmoniously into the sheer mountain cliffs behind it, looking like a natural growth from the bedrock.";}}// 8. قلعة صلاح الدين الأيوبي (Saladin Citadel)else if (abc === "قلعة صلاح الدين" || abc === "القلعة" || abc === "saladin citadel" || abc === "cairo citadel") {img.src = "citadel.jpg";img.alt = "صورة قلعة صلاح الدين";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "قلعة صلاح الدين الأيوبي";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "ترتفع فوق تلال جبل المقطم مشرفة على عاصمة مصر الحالية، مدينة القاهرة.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "أسسها السلطان صلاح الدين الأيوبي لضمان حماية القاهرة والفسطاط من الغزوات المحتملة للحملات الصليبية، ولتكون مركزاً عسكرياً وإدارياً منيعاً للحكم.";msg4.textContent = ": الوصف";msgBox4.textContent = "حصن عسكري جبار بأسوار حجرية شاهقة يتوسطه مسجد محمد علي باشا المبني على الطراز العثماني بقبابه الفضية ومآذنه الرشيقة التي تخترق الأفق، وتضم القلعة ممرات حربية سرية و'بئر يوسف' الذي حُفر في عمق الصخر لتأمين المياه للجنود أثناء الحصار.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Saladin Citadel";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Perched on the Mokattam hills overlooking the capital city of Cairo.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Founded by Sultan Saladin Al-Ayyubi to fortify Cairo against Crusader incursions and establish an impenetrable, centralized seat of government.";msg4.textContent = "Description:";msgBox4.textContent = "A massive defensive fortress encircled by heavy stone walls, dominated by the Mosque of Muhammad Ali with its cascading Ottoman-style domes and slender minarets, alongside the hand-carved stone depths of Yusuf's Well.";}}// 9. خان الخليلي (Khan El Khalili)else if (abc === "خان الخليلي" || abc === "خان الخليلي" || abc === "khan el khalili" || abc === "khan khalili") {img.src = "khan.jpg";img.alt = "صورة خان الخليلي";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "سوق خان الخليلي";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع في قلب منطقة القاهرة الفاطمية والتاريخية، مجاوراً للجامع الأزهر ومسجد الحسين.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "أنشأه الأمير المملوكي جهاركس الخليلي كـ 'خان' تجاري ضخم (مركز مبيت واستراحة للقوافل) ليكون عصب التجارة العالمي الواصل بين الشرق والغرب.";msg4.textContent = ": الوصف";msgBox4.textContent = "متاهة ساحرة من الحارات الضيقة المرصوفة بحجر البازلت والمسقوفة بأقواس حجرية قديمة. تتميز مبانيه بوجود الدكاكين بالأسفل والربوع السكنية بالأعلى، وتزينها المشربيات الخشبية المعقدة الخرط التي تصفي ضوء الشمس اللاهب وتملأ الأجواء بروائح التوابل والبخور العتيق.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Khan El Khalili Market";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Located in the historic Islamic Cairo district, next to Al-Azhar and Hussein Mosques.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Established by Mamluk Prince Jarkas Al-Khalili as a vast commercial caravanserai ('Khan') to centralize international trade routes.";msg4.textContent = "Description:";msgBox4.textContent = "An exotic labyrinth of narrow alleyways paved with basalt under ancient stone arches. Buildings feature ground-floor workshops topped by merchant quarters ('Rab') adorned with intricate wooden Mashrabiyas.";}}// 10. قلعة قايتباي (Citadel of Qaitbay)else if (abc === "قلعة قايتباي" || abc === "قلعة قايتباى" || abc === "qaitbay citadel" || abc === "qaitbay") {img.src = "qaitbay.jpg";img.alt = "صورة قلعة قايتباي";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "قلعة قايتباي";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "تقع في شبه جزيرة الفنار في الطرف الغربي لساحل مدينة الإسكندرية على البحر المتوسط.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "شيدها السلطان المملوكي الأشرف قايتباي كحصن بحري دفاعي لحماية السواحل المصرية وتأمين الإسكندرية ضد التطلعات البحرية العثمانية المتزايدة.";msg4.textContent = ": الوصف";msgBox4.textContent = "حصن بحري جبار شُيّد مباشرة فوق ركام 'منارة الإسكندرية' القديمة المنهارة واستخدم حجارتها العملاقة، ويتألف من أسوار مزدوجة مدعمة بأبراج مراقبة دائرية وخنادق، ويتوسطها البرج المربع الرئيسي المكون من ثلاثة طوابق حجرية يطل بمهابة على أمواج البحر.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Citadel of Qaitbay";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Situated on the Pharos Peninsula at the western end of Alexandria's coast on the Mediterranean.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Built by Mamluk Sultan Al-Ashraf Qaitbay as a maritime fortress to protect Egyptian shores from expanding Ottoman naval forces.";msg4.textContent = "Description:";msgBox4.textContent = "A coastal stronghold erected on the ruins of the collapsed ancient Lighthouse of Alexandria, utilizing its huge stones. It consists of fortified double walls and a central three-story square tower.";}}
// ==================== الدفعة الثانية من معالم مصر (11 - 21) ====================

// 11. برج القاهرة (Cairo Tower)
else if (abc === "برج القاهرة" || abc === "برج القاهره" || abc === "cairo tower") {
    img.src = "cairo_tower.jpg";
    img.alt = "صورة برج القاهرة";
    img.style.width = "600px";
    img.style.marginTop = "20px";
    img.style.position = "absolute";        
    document.getElementById("image-container").appendChild(img);

    if (abc.match(/[\u0600-\u06FF]/)) {
        msg1.textContent = ": اسم المكان";
        msgBox1.textContent = "برج القاهرة";
        msg2.textContent = ": الموقع الجغرافي"; 
        msgBox2.textContent = "يقع في قلب نهر النيل على جزيرة الزمالك بوسط مدينة القاهرة.";
        msg3.textContent = ": سبب الإنشاء";
        msgBox3.textContent = "بُني في عهد الرئيس جمال عبد الناصر كرمز صامد للسيادة الوطنية والكرامة المصرية، ورداً سياسياً حاسماً برفض التمويل الأمريكي الخفي الذي حاول التأثير على مواقف مصر السياسية.";
        msg4.textContent = ": الوصف"; 
        msgBox4.textContent = "تحفة معمارية حديثة من الخرسانة المسلحة ترتفع 187 متراً متجاوزة ارتفاع الهرم الأكبر. صممه المهندس نعوم شبيب على شكل 'زهرة اللوتس' الفرعونية الرمزية، ويتميز بهيكله الشبكي الخارجي المصنوع من خرسانة الجرانيت الأسواني الوردي، ليمثل همزة وصل عبقرية بين الحداثة الهندسية والتاريخ القديم، ويتوجه منصة دوارة تكشف معالم القاهرة بالكامل.";
    } else {
        msg1.textContent = "Place Name:";
        msgBox1.textContent = "Cairo Tower";
        msg2.textContent = "Geographic Location:"; 
        msgBox2.textContent = "Located in the heart of the Nile River on Gezira Island (Zamalek), Central Cairo.";
        msg3.textContent = "Reason for Construction:";
        msgBox3.textContent = "Built during President Gamal Abdel Nasser's era as a symbol of Egyptian pride and anti-colonial resistance, funded by rejected covert American financial aid.";
        msg4.textContent = "Description:"; 
        msgBox4.textContent = "Standing at 187 meters, this reinforced concrete structure is designed by Naoum Shebib to resemble a pharaonic lotus plant. Its exterior features an open latticework casing made of Aswan granite, crowned by a revolving observation deck.";
    }
}

// 12. دير سانت كاترين (Saint Catherine's Monastery)
else if (abc === "سانت كاترين" || abc === "دير سانت كاترين" || abc === "st catherine" || abc === "st catherine monastery") {
    img.src = "st_catherine.jpg";
    img.alt = "صورة دير سانت كاترين";
    img.style.width = "600px";
    img.style.marginTop = "20px";
    img.style.position = "absolute";        
    document.getElementById("image-container").appendChild(img);

    if (abc.match(/[\u0600-\u06FF]/)) {
        msg1.textContent = ": اسم المكان";
        msgBox1.textContent = "دير سانت كاترين";
        msg2.textContent = ": الموقع الجغرافي"; 
        msgBox2.textContent = "يقع في جنوب سيناء بمصر، أسفل جبل كاترين وجبل موسى، في منطقة جبلية معزولة وشديدة الوعورة.";
        msg3.textContent = ": سبب الإنشاء";
        msgBox3.textContent = "أمر الإمبراطور البيزنطي جستنيان الأول ببنائه لحماية الرهبان في شبه جزيرة سيناء وتطويق بقعة 'العليقة المشتعلة' المقدسة حيث كلم الله نبيّه موسى.";
        msg4.textContent = ": الوصف"; 
        msgBox4.textContent = "أقدم دير مسيحي مأهول في العالم. شُيّد كقلعة بيزنطية من الحجر الجرانيتي السميك جداً لمقاومة الهجمات، وفي داخله تتشابك العمارة البيزنطية لكنيسة التجلي مع العمارة الإسلامية؛ حيث يضم الدير مسجداً فاطمياً بنى لحماية الدير في العصور الإسلامية، بجانب العليقة المقدسة ومكتبة أثرية هي الثانية عالمياً في حيازة المخطوطات القديمة بعد الفاتيكان.";
    } else {
        msg1.textContent = "Place Name:";
        msgBox1.textContent = "St. Catherine's Monastery";
        msg2.textContent = "Geographic Location:"; 
        msgBox2.textContent = "Located at the foot of Mount Sinai and Mount Catherine in the rugged desert mountains of South Sinai.";
        msg3.textContent = "Reason for Construction:";
        msgBox3.textContent = "Ordered by Byzantine Emperor Justinian I to protect Christian monks and enclose the sacred site of the Burning Bush, where God spoke to Moses.";
        msg4.textContent = "Description:"; 
        msgBox4.textContent = "The world's oldest continuously inhabited Christian monastery. Built like a Byzantine fortress out of heavy granite to withstand sieges, its interior features the ancient Church of the Transfiguration rubbing shoulders with a Fatimid mosque, and a library housing rare manuscripts.";
    }
}

// 13. المتحف المصري بالتحرير (The Egyptian Museum)
else if (abc === "المتحف المصري" || abc === "المتحف المصرى" || abc === "egyptian museum") {
    img.src = "egyptian_museum.jpg";
    img.alt = "صورة المتحف المصري";
    img.style.width = "600px";
    img.style.marginTop = "20px";
    img.style.position = "absolute";        
    document.getElementById("image-container").appendChild(img);

    if (abc.match(/[\u0600-\u06FF]/)) {
        msg1.textContent = ": اسم المكان";
        msgBox1.textContent = "المتحف المصري بالتحرير";
        msg2.textContent = ": الموقع الجغرافي"; 
        msgBox2.textContent = "يقع في قلب القاهرة بميدان التحرير الشهير.";
        msg3.textContent = ": سبب الإنشاء";
        msgBox3.textContent = "أُنشئ في عهد الخديوي عباس حلمي الثاني لحماية الآثار الفرعونية الهائلة من النهب والتهريب وتجميعها في صرح علمي موحد.";
        msg4.textContent = ": الوصف"; 
        msgBox4.textContent = "أعجوبة من العمارة الكلاسيكية الجديدة صممها المعماري الفرنسي مارسيل دورنيون. يتميز بواجهته الفريدة ذات القبو الدائري، والمزينة برأس الآلهة حتحور وتماثيل ترمز لمصر العليا والسفلى، وبداخله قاعات ضخمة تعتمد على الإضاءة العلوية الطبيعية عبر الأسقف الزجاجية لتبث الحياة والغموض في آلاف القطع الأثرية القديمة.";
    } else {
        msg1.textContent = "Place Name:";
        msgBox1.textContent = "The Egyptian Museum (Tahrir)";
        msg2.textContent = "Geographic Location:"; 
        msgBox2.textContent = "Located in the heart of Downtown Cairo at the historic Tahrir Square.";
        msg3.textContent = "Reason for Construction:";
        msgBox3.textContent = "Commissioned by Khedive Abbas Helmy II to halt the looting and illicit trade of pharaonic antiquities, establishing a centralized scientific archive.";
        msg4.textContent = "Description:"; 
        msgBox4.textContent = "A neoclassical jewel designed by French architect Marcel Dourgnon. It features a grand vaulted facade adorned with the head of the goddess Hathor. Inside, vast skylights allow natural top-down illumination, casting dynamic shadows over thousands of ancient artifacts.";
    }
}

// 14. قصر البارون إمبان (Baron Empain Palace)
else if (abc === "قصر البارون" || abc === "البارون" || abc === "baron palace" || abc === "baron empain") {
    img.src = "baron.jpg";
    img.alt = "صورة قصر البارون";
    img.style.width = "600px";
    img.style.marginTop = "20px";
    img.style.position = "absolute";        
    document.getElementById("image-container").appendChild(img);

    if (abc.match(/[\u0600-\u06FF]/)) {
        msg1.textContent = ": اسم المكان";
        msgBox1.textContent = "قصر البارون إمبان";
        msg2.textContent = ": الموقع الجغرافي"; 
        msgBox2.textContent = "يقع في حي مصر الجديدة (هليوبوليس) العريق بالقاهرة.";
        msg3.textContent = ": سبب الإنشاء";
        msgBox3.textContent = "شيده المليونير البلجيكي البارون إدوارد إمبان ليكون مسكناً أسطورياً خاصاً به، ومحوراً معمارياً يجذب الأنظار لمدينته الجديدة 'هليوبوليس' التي كان يؤسسها في الصحراء.";
        msg4.textContent = ": الوصف"; 
        msgBox4.textContent = "قصر غامض مستوحى من معبد أوريسا الهندوسي ومعبد أنكور وات في كمبوديا. صممه المعماري الفرنسي ألكسندر مارسيل، وهو مبني بالكامل من الخرسانة المسلحة وتزينه تماثيل هندسية وبوذية وتنانين نافثة للنار، وتكمن إثارته الأسطورية في برج القصر الذي شُيد على قاعدة متحركة تدور دورة كاملة كل ساعة ليتيح للبارون رؤية شمس القاهرة في جميع الاتجاهات.";
    } else {
        msg1.textContent = "Place Name:";
        msgBox1.textContent = "Baron Empain Palace";
        msg2.textContent = "Geographic Location:"; 
        msgBox2.textContent = "Situated in the historic Heliopolis district in Cairo.";
        msg3.textContent = "Reason for Construction:";
        msgBox3.textContent = "Built by the Belgian millionaire Baron Édouard Empain as his personal dream residence and to anchor his newly founded desert city, Heliopolis.";
        msg4.textContent = "Description:"; 
        msgBox4.textContent = "An exotic palace inspired by the Hindu temples of Odisha and Angkor Wat. Designed by Alexandre Marcel, it is crafted entirely from reinforced concrete, covered with intricate sculptures of dragons, elephants, and deities. Legend centers around its central tower, which sat on a rotating base to follow the sun's trajectory.";
    }
}

// 15. عمود السواري (Pompey's Pillar)
else if (abc === "عمود السواري" || abc === "عمود السوارى" || abc === "pompey's pillar" || abc === "pompey pillar") {
    img.src = "pompey.jpg";
    img.alt = "صورة عمود السواري";
    img.style.width = "600px";
    img.style.marginTop = "20px";
    img.style.position = "absolute";        
    document.getElementById("image-container").appendChild(img);

    if (abc.match(/[\u0600-\u06FF]/)) {
        msg1.textContent = ": اسم المكان";
        msgBox1.textContent = "عمود السواري";
        msg2.textContent = ": الموقع الجغرافي"; 
        msgBox2.textContent = "يقع فوق تل كوم الشقافة الأثري في مدينة الإسكندرية.";
        msg3.textContent = ": سبب الإنشاء";
        msgBox3.textContent = "أقامه أهالي الإسكندرية تكريماً للإمبراطور الروماني ديوكلتيانوس، الذي أنقذ المدينة من الحصار والمجاعة ووزع الحبوب بالمجان على السكان.";
        msg4.textContent = ": الوصف"; 
        msgBox4.textContent = "أعلى نصب تذكاري أحادي الكتلة في العالم. يرتفع حوالي 27 متراً، ونُحت بالكامل من قطعة واحدة عملاقة من الجرانيت الوردي الذي جُلب من محاجر أسوان بعبقرية لوجستية حيرت المؤرخين، ويتوج العمود تاج كورانثي منحوت بدقة فائقة، ويقف شامخاً وسط أطلال معبد السيرابيوم القديم وتماثيل أبو الهول الحارسة.";
    } else {
msg1.textContent = "Place Name:";msgBox1.textContent = "Pompey's Pillar";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Erected on the ancient acropolis of Alexandria, at the Kom El Shoqafa hill.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Built by Alexandrians to honor the Roman Emperor Diocletian, who lifted a brutal siege on the city, brought stability, and distributed free grain.";msg4.textContent = "Description:";msgBox4.textContent = "The largest monolithic memorial column in the world. Standing at 27 meters, it was carved from a single massive block of red Aswan granite and transported over hundreds of miles. It features a finely detailed Corinthian capital, surrounded by the ruins of the Serapeum.";}}// 16. الكنيسة المعلقة (The Hanging Church)else if (abc === "الكنيسة المعلقة" || abc === "الكنيسه المعلقه" || abc === "hanging church") {img.src = "hanging_church.jpg";img.alt = "صورة الكنيسة المعلقة";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "الكنيسة المعلقة";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "تقع في حي مصر القديمة (مجمع الأديان) بالقاهرة، بالقرب من جامع عمرو بن العاص.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "بُنيت كمركز روحي ومقر بطريركي للكنيسة القبطية الأرثوذكسية، فوق أطلال أبراج حصن بابليون الروماني القديم لتأمينها ورفعها بمهابة نحو السماء.";msg4.textContent = ": الوصف";msgBox4.textContent = "إعجاز إنشائي فريد؛ سُميت بالمعلقة لأنها بُنيت على برجين من أبراج الحصن الروماني دون قواعد على الأرض، حيث تستند جدرانها على خشب النخيل وشجر الحور كأعصاب مرنة. سقفها الخشبي الداخلي صُمم بعبقرية على شكل سفينة مقلوبة ترمز لسفينة نوح، وتضم حجاباً خشبياً أسطورياً مطعماً بالعاج وأيقونات أثرية نادرة تحبس الأنفاس.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "The Hanging Church";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Located in Coptic Cairo (Old Cairo) inside the complex of religions, built over the Roman Babylon Fortress.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Constructed as a major spiritual center and historical seat of the Coptic Orthodox Patriarchy, elevated dramatically toward the heavens.";msg4.textContent = "Description:";msgBox4.textContent = "An architectural wonder suspended with no ground foundations, built directly on the gatehouses of the Roman fortress using palm logs as shock-absorbing beams. Its wooden roof is engineered in the shape of Noah’s Ark, complemented by ebony and ivory inlaid screens.";}}// 17. معبد فيلة (Philae Temple)else if (abc === "معبد فيلة" || abc === "معبد فيله" || abc === "philae" || abc === "philae temple") {img.src = "philae.jpg";img.alt = "صورة معبد فيلة";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "معبد فيلة";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع في محافظة أسوان، منقولاً من جزيرة فيلة الغارقة إلى جزيرة أجيليكا المجاورة.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "شُيّد في العصر البطلمي ليكون الحرم المقدس الرئيسي لعبادة الآلهة إيزيس، رمز الأمومة والسحر الأسطوري، ومحجاً عقائدياً لأهل مصر والنوبة.";msg4.textContent = ": الوصف";msgBox4.textContent = "جوهرة النيل المعمارية التي تدمج العمارة الفرعونية اللامعة بالفن الهلنستي الإغريقي. يبرز فيه 'مقصورة ترايان' ذات الأعمدة المفتوحة التي تذوب في مياه النيل بجمالية بصرية خلابة، وتضم جدرانه نقوشاً تروي قصة حب إيزيس وأوزوريس، والمذهل هو نجاح اليونسكو في تفكيك المعبد بالكامل ونقله حجراً بحجر لإنقاذه من الغرق تحت المياه.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Philae Temple";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Located in Aswan, salvaged and relocated from the flooded Philae Island to Agilkia Island.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Built during the Ptolemaic Kingdom as the sacred epicenter for the cult of Goddess Isis, the ancient deity of magic and motherhood.";msg4.textContent = "Description:";msgBox4.textContent = "A river jewel blending classic Pharaonic templates with Hellenistic Greek flourishes. Notable for Trajan's Kiosk, whose open pillars frame the Nile scenery. The complex was meticulously dismantled block by block and moved to higher ground by UNESCO to save it from immersion.";}}// 18. معبد كوم أمبو (Kom Ombo Temple)else if (abc === "معبد كوم أمبو" || abc === "معبد كوم امبو" || abc === "kom ombo" || abc === "kom ombo temple") {img.src = "kom_ombo.jpg";img.alt = "صورة معبد كوم أمبو";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "معبد كوم أمبو";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع في مدينة كوم أمبو بمحافظة أسوان، مطلّاً مباشرة على انحناءة ساحرة لنهر النيل.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "شيدته السلالة البطلمية لاسترضاء تماسيح النيل المخيفة وتكريم إلهين متضادين في آن واحد خوفاً من غضبهما الحارق وثورات الطبيعة.";msg4.textContent = ": الوصف";msgBox4.textContent = "معبد مزدوج فريد لا مثيل له؛ صُمم بتناظر هندسي صارم يقسم المعبد إلى نصفين متطابقين تماماً؛ النصف الشمالي مخصص للإله الحكيم 'حورس الكبير' والنصف الجنوبي مخصص لإله التماسيح الشرس 'سوبك'. يتميز بأعمدته الضخمة ونقوشه الطبية النادرة التي تشرح الأدوات الجراحية الفرعونية مثل الملاقط والمشارط بعبقرية علمية مبكرة.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Kom Ombo Temple";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Situated on a high scenic promontory overlooking a bend in the Nile River in Aswan.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Erected during the Ptolemaic period to appease Nile crocodiles and dual-worship two conflicting deities to balance natural and cosmic forces.";msg4.textContent = "Description:";msgBox4.textContent = "A unique double temple built with exact symmetry along a central axis. The northern half honors Horus the Elder, while the southern part serves Sobek, the crocodile god. It houses rare medical reliefs detailing advanced pharaonic surgical instruments like scalpels and forceps.";}}// 19. معبد إدفو (Edfu Temple)else if (abc === "معبد إدفو" || abc === "معبد ادفو" || abc === "edfu" || abc === "edfu temple") {img.src = "edfu.jpg";img.alt = "صورة معبد إدفو";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "معبد إدفو (معبد حورس)";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع في مدينة إدفو بمحافظة أسوان على الضفة الغربية لنهر النيل.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "شُيّد في العصر البطلمي لتخليد الأسطورة الكونية الكبرى؛ صراع الإله حورس ضد عمه الشرير 'ست' للانتقام لوالده أوزوريس واستعادة عرش مصر.";msg4.textContent = ": الوصف";msgBox4.textContent = "المعبد الأفضل حالاً والأكثر اكتمالاً في مصر بفضل بقائه مدفوناً تحت رمال الصحراء لقرون. يتميز بصرح مدخل هائل يبلغ ارتفاعه 36 متراً تزينه تماثيل جرانيتية ضخمة للصقر حورس، وتتوالى بداخله الصالات المظلمة تدريجياً لتعكس صعود الروح، وصولاً لـ 'قدس الأقداس' حيث يقبع مركب حورس الخشبي المقدس في عتمة مهيبة.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Edfu Temple (Temple of Horus)";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Located in Edfu, Aswan Governorate, on the west bank of the Nile River.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Constructed by the Ptolemies to solidify political rule by celebrating the mythic victory of Horus over his evil uncle Seth, reclaiming the throne of Egypt.";msg4.textContent = "Description:";msgBox4.textContent = "The most perfectly preserved ancient temple in Egypt, saved by desert sands for centuries. It features a colossal 36-meter-high entrance pylon guarded by magnificent black granite falcon statues, leading into hyper-atmospheric sanctuaries culminating in the holy of holies.";}}// 20. مسجد أحمد بن طولون (Mosque of Ibn Tulun)else if (abc === "مسجد ابن طولون" || abc === "ابن طولون" || abc === "ibn tulun mosque" || abc === "ibn tulun") {img.src = "ibn_tulun.jpg";img.alt = "صورة مسجد أحمد بن طولون";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "مسجد أحمد بن طولون";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع فوق فوق تلة يشكر التاريخية في حي السيدة زينب بالقاهرة.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "شيده الأمير أحمد بن طولون ليكون المسجد الجامع والمحور الديني والسياسي لعاصمته الجديدة 'القطائع'، مجسداً استقلال مصر عن الخلافة العباسية.";msg4.textContent = ": الوصف";msgBox4.textContent = "أقدم مسجد محتفظ بحالته الأصلية بالكامل في مصر، وثالث جوامعها الإسلامية. يتميز بمساحته الشاسعة وتصميمه السامرائي العراقي؛ حيث يتوسطه صحن مكشوف محاط بأروقة ذات عقود مدببة مبنية من الطوب اللبن المقاوم للزلازل، وتكمن إثارته المعمارية الأكبر في مئذنته الحلزونية الخارجية الفريدة المستوحاة من ملوية سامراء، والتي تلتف بأناقة مذهلة نحو الأعلى.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Mosque of Ahmad Ibn Tulun";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Perched atop the hill of Yashkur in the Sayyida Zeinab district of Cairo.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Commissioned by Prince Ahmad Ibn Tulun to serve as the grand congregational centerpiece for his new capital city, Al-Qata'i, declaring political autonomy.";msg4.textContent = "Description:";msgBox4.textContent = "The oldest intact mosque in Cairo. It boasts Samarran structural traits, built with earthquake-resilient mudbrick piers. Its defining architectural marvel is the unique external spiral minaret, coiling gracefully counter-clockwise into the sky.";}}// 21. المتحف المصري الكبير (The Grand Egyptian Museum)else if (abc === "المتحف المصري الكبير" || abc === "المتحف المصرى الكبير" || abc === "gem" || abc === "grand egyptian museum") {img.src = "gem.jpg";img.alt = "صورة المتحف المصري الكبير";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "المتحف المصري الكبير (GEM)";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع على حافة هضبة أهرامات الجيزة، ممتداً على مساحة شاسعة تربطه جغرافياً وبصرياً بالأهرامات الثلاثة.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "شُيّد ليكون أكبر متحف مخصص لحضارة واحدة في العالم، وبوابة مصر المعمارية في القرن الحادي والعشرين لعرض كنز الملك توت عنخ آمون كاملاً لأول مرة في التاريخ.";msg4.textContent = ": الوصف";msgBox4.textContent = "تحفة معمارية معاصرة تعتمد على تصميم الخطوط الحادة الموجهة بصرياً نحو القمم الثلاث للأهرامات. واجهته مكسوة بحجر مرمر مشع يتداخل في أشكال مثلثية هندسية تتلألأ مع ضوء الشمس، ويستقبل الزوار بهو عظيم يحتضن تمثال الملك رمسيس الثاني العملاق بارتفاع 12 متراً، يليه درج عظيم متصاعد يعرض تاريخ الفراعنة المتشابك مع الأفق الجغرافي الخارجي.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "The Grand Egyptian Museum (GEM)";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Situated on the edge of the Giza Plateau, adjacent to the three Great Pyramids.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Constructed to be the largest museum in the world dedicated to a single civilization, housing the complete, untouched treasure of King Tutankhamun for the first time.";msg4.textContent = "Description:";msgBox4.textContent = "A modern architectural tour de force whose structural lines point directly toward the Pyramids. It features a translucent alabaster facade configured into repeating fractals. Inside, a cavernous atrium features the 12-meter colossus of Ramesses II leading to a grand staircase synced with the open desert horizon.";}}// ==================== الدفعة الثالثة من معالم مصر (22 - 31) ====================// 22. محمية وادي الحيتان (Wadi Al-Hitan)else if (abc === "وادي الحيتان" || abc === "وادى الحيتان" || abc === "wadi al hitan" || abc === "whales valley") {img.src = "wadi_hitan.jpg";img.alt = "صورة وادي الحيتان";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "محمية وادي الحيتان";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "تقع في الصحراء الغربية لمصر داخل محمية وادي الريان بمحافظة الفيوم.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "أُعلنت كمحمية طبيعية وموقع تراث عالمي لليونسكو لأنها تضم أندر سجل جيولوجي مفتوح في العالم يكشف قصة تطور الحيتان من ثدييات برية إلى كائنات بحرية.";msg4.textContent = ": الوصف";msgBox4.textContent = "متحف طبيعي مفتوح بين الرمال والمنحدرات الصخرية المنحوتة بفعل الرياح. الإعجاز هنا ليس من صنع البشر بل الطبيعة؛ حيث تنكشف فوق رمال الصحراء الجافة هياكل عظمية كاملة ومتحجرة لحيتان 'الباسيلوسورس' القديمة التي تعود لـ 40 مليون سنة، تظهر فيها بوضوح بقايا الأطراف الخلفية (الأرجل) التي تثبت عبقرية التحور الجيني والبيئي لكوكب الأرض، حين كان هذا الوادي قاعاً للمحيط الأسطوري القديم (بحر تيثيس).";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Wadi Al-Hitan (Whale Valley)";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Located in the Western Desert within the Wadi El-Rayan protected area, Fayoum Governorate.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Designated a UNESCO World Heritage site to preserve the world's most critical fossil record showcasing the evolutionary transition of whales from land to ocean.";msg4.textContent = "Description:";msgBox4.textContent = "An open-air desert museum framed by wind-carved sandstone dunes. Scattered across the sand are 40-million-year-old fossilized skeletons of the 'Basilosaurus' whale, remarkably displaying vestigial hind limbs (legs) proving genetic adaptations from when this desert was part of the ancient Tethys Ocean.";}}// 23. معبد دندرة (Dendera Temple)else if (abc === "معبد دندرة" || abc === "دندرة" || abc === "dendera" || abc === "dendera temple") {img.src = "dendera.jpg";img.alt = "صورة معبد دندرة";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "معبد دندرة (معبد حتحور)";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع في مدينة دندرة بمحافظة قنا، على الضفة الغربية لنهر النيل في صعيد مصر.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "شُيّد في أواخر العصر البطلمي وبداية الروماني ليكون الحرم الرئيسي لعبادة الآلهة حتحور، إلهة الحب والجمال والموسيقى والبهجة عند الفراعنة.";msg4.textContent = ": الوصف";msgBox4.textContent = "من أكثر المعابد روعة واكتمالاً من الناحية المعمارية. يتميز بصالة أعمدة مذهلة تتكون من 24 عموداً تحمل رؤوساً ذات أربعة أوجه للآلهة حتحور، وتكمن القصة المثيرة في أسقفه الأثرية التي تحتفظ بألوانها الزرقاء والذهبية الأصلية الباهرة بعد تنظيفها من السخام، وتضم لوحة 'زودياك دندرة' الشهيرة التي تمثل أول خريطة فلكية مفصلة للكون والأبراج الفلكية في التاريخ القديم.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Dendera Temple Complex";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Located in Dendera, Qena Governorate, on the west bank of the Nile in Upper Egypt.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Constructed during the late Ptolemaic and Roman eras as the ultimate sanctuary for Hathor, the ancient goddess of love, music, joy, and cosmic healing.";msg4.textContent = "Description:";msgBox4.textContent = "An incredibly preserved temple noted for its breathtaking hypostyle hall supported by 24 columns bearing the four-sided face of Hathor. Its ceilings retain vibrant original blue-and-gold astronomical paintings, featuring the famous Dendera Zodiac—the ancient world's first complete celestial chart of astrological signs.";}}// 24. قصر عبدين (Abdeen Palace)else if (abc === "قصر عابدين" || abc === "قصر عبدين" || abc === "abdeen" || abc === "abdeen palace") {img.src = "abdeen.jpg";img.alt = "صورة قصر عابدين";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "قصر عابدين الملكي";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع في حي عابدين بوسط العاصمة المصرية، مدينة القاهرة.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "أمر ببنائه الخديوي إسماعيل ليكون مقراً رسمياً حديثاً للحكم بدلاً من قلعة صلاح الدين الجبلية القديمة، مواكبةً لبناء القاطرة الحديثة 'القاهرة الخديوية'.";msg4.textContent = ": الوصف";msgBox4.textContent = "أحد أفخم القصور الرئاسية والملكيه في العالم ومثال صارخ للعمارة الأوروبية الكلاسيكية والباروكية في الشرق. صممه المعماري الفرنسي روسو وتتشابك فيه قاعات الاستقبال المترفة مثل 'القاعة البيزنطية' و'القاعة الفضية'، ويضم 500 غرفة وجناح ملكي غنية بأطنان من ورق الذهب الصافي، والنجف الكريستالي الفرنسي الضخم، بجانب متاحف أسلحة ونياشين أسطورية.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Abdeen Palace";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Located in the historic Abdeen district of Downtown Cairo.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Commissioned by Khedive Ismail to move the official seat of government away from the medieval Citadel, initiating the modernized era of 'Khedivial Cairo'.";msg4.textContent = "Description:";msgBox4.textContent = "One of the most opulent royal palaces in the world, exhibiting European Baroque and Neoclassical styles in the Orient. Designed by French architect Rousseau, it contains 500 gilded rooms, grand crystal chandeliers, and lavish spaces like the Byzantine Hall, alongside extensive arms museums.";}}// 25. محمية الصحراء البيضاء (White Desert)else if (abc === "الصحراء البيضاء" || abc === "محمية الصحراء البيضاء" || abc === "white desert") {img.src = "white_desert.jpg";img.alt = "صورة الصحراء البيضاء";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "محمية الصحراء البيضاء";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "تقع في الصحراء الغربية لمصر، بالقرب من واحة الفرافرة بمحافظة الوادي الجديد.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "أُعلنت كمحمية طبيعية فريدة لحماية تراكيبها الجيولوجية النادرة وطبقاتها الطبشورية التي تشكلت نتيجة لعوامل التعرية الجوية والرياح على مر ملايين السنين.";msg4.textContent = ": الوصف";msgBox4.textContent = "أرض العجائب الجيولوجية؛ حيث تبدو الصحراء وكأنها مغطاة بطبقة كثيفة من الجليد الناصع البياض وسط الرمال الحارة. المعمار الطبيعي هنا يتمثل في الصخور التبشيرية الضخمة التي نحتتها الرياح ببراعة لتأخذ أشكالاً خيالية مذهلة ومثيرة، أشهرها صخرة 'المشروم' (العش غراب) وصخرة 'الدجاجة'، والتي تتوهج بلون فضي ساحر وغموض كوني غريب تحت ضوء القمر ليلاً.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "White Desert National Park";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Situated in the Western Desert of Egypt, near the Farafra Oasis in the New Valley Governorate.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Declared a national park to safeguard its alien-like geological chalkboard formations sculpted by hyper-arid eolian erosion over eons.";msg4.textContent = "Description:";msgBox4.textContent = "A natural dreamscape where blinding white chalk formations evoke an arctic landscape amidst hot sands. Natural architecture takes center stage through massive chalk inselbergs wind-sculpted into iconic shapes like the 'Mushroom' and the 'Chicken', glowing with a surreal silver mystique under a full moon.";}}
// ==================== الدفعة الثالثة من معالم مصر (26 - 38) ====================

// 26. مقابر كوم الشقافة (Catacombs of Kom El Shoqafa)
else if (abc === "مقابر كوم الشقافة" || abc === "كوم الشقافة" || abc === "catacombs" || abc === "kom el shoqafa") {
    img.src = "catacombs.jpg";
    img.alt = "صورة مقبار كوم الشقافة";
    img.style.width = "600px";
    img.style.marginTop = "20px";
    img.style.position = "absolute";        
    document.getElementById("image-container").appendChild(img);

    if (abc.match(/[\u0600-\u06FF]/)) {
        msg1.textContent = ": اسم المكان";
        msgBox1.textContent = "مقابر كوم الشقافة الأثرية";
        msg2.textContent = ": الموقع الجغرافي"; 
        msgBox2.textContent = "تقع في منطقة كرموز بمدينة الإسكندرية، محفورة في عمق تلالها الصخرية.";
        msg3.textContent = ": سبب الإنشاء";
        msgBox3.textContent = "شُيدت في القرن الثاني الميلادي كجبانة عائلية سرية ضخمة تدمج الطقوس الجنائزية لثلاث حضارات متعاقبة، واكتُشفت بالمصادفة عند سقوط حمار في فتحة نفقها عام 1900.";
        msg4.textContent = ": الوصف"; 
        msgBox4.textContent = "أكبر مقبرة رومانية تحت الأرض في مصر وأحد عجائب القرون الوسطى. تتكون من ثلاثة طوابق منحوتة في الصخر الصلب تحت الأرض، يربطها سلم حلزوني يدور حول بئر إضاءة عميق لإنزال الجثث. الإعجاز الفني يكمن في دمج الفن الفرعوني مع الروماني والإغريقي؛ حيث تظهر تماثيل ترتدي ملابس رومانية لكنها تتخذ وضعيات فرعونية صارمة وحولها ثعابين ميثولوجية إغريقية.";
    } else {
        msg1.textContent = "Place Name:";
        msgBox1.textContent = "Catacombs of Kom El Shoqafa";
        msg2.textContent = "Geographic Location:"; 
        msgBox2.textContent = "Located in the Karmouz district of Alexandria, carved deep into the bedrock.";
        msg3.textContent = "Reason for Construction:";
        msgBox3.textContent = "Constructed in the 2nd century AD as a massive private burial complex merging rituals of three civilizations, discovered accidentally when a donkey fell into its entry shaft in 1900.";
        msg4.textContent = "Description:"; 
        msgBox4.textContent = "The largest Roman catacomb in Egypt. It consists of three subterranean tiers hewn from solid rock, connected by a circular staircase winding around a deep light shaft. Architecturally, it uniquely blends Pharaonic, Greek, and Roman iconography, featuring reliefs of Egyptian gods clad in Roman armor.";
    }
}

// 27. جامع الأزهر الشريف (Al-Azhar Mosque)
else if (abc === "الجامع الأزهر" || abc === "جامع الازهر" || abc === "الأزهر" || abc === "al azhar mosque" || abc === "al-azhar") {
    img.src = "al_azhar.jpg";
    img.alt = "صورة جامع الأزهر";
    img.style.width = "600px";
    img.style.marginTop = "20px";
    img.style.position = "absolute";        
    document.getElementById("image-container").appendChild(img);

    if (abc.match(/[\u0600-\u06FF]/)) {
        msg1.textContent = ": اسم المكان";
        msgBox1.textContent = "الجامع الأزهر الشريف";
        msg2.textContent = ": الموقع الجغرافي"; 
        msgBox2.textContent = "يقع في قلب القاهرة الفاطمية التاريخية، بمحاذاة مشهد الإمام الحسين وسوق خان الخليلي.";
        msg3.textContent = ": سبب الإنشاء";
        msgBox3.textContent = "أسسه القائد جوهر الصقلي بأمر من الخليفة المعز لدين الله الفاطمي ليكون المسجد الرسمي للدولة الفاطمية الجديدة، ومنبراً لنشر العلوم الإسلامية علمياً وسياسياً.";
        msg4.textContent = ": الوصف"; 
        msgBox4.textContent = "سجل معماري حي يلخص ألف عام من العمارة الإسلامية المتشابكة. يبدأ بصحن مكشوف واسع محاط بأروقة فاطمية ذات عقود مدببة مزينة بنقوش جصية مورقة، وتبرز فيه مآذن تاريخية تعود لعصور مختلفة (مثل مئذنة السلطان الغوري المملوكية المزدوجة الرأس)، ومحراب أثري يفيض بالوقار والسكينة.";
    } else {
        msg1.textContent = "Place Name:";
        msgBox1.textContent = "Al-Azhar Mosque";
        msg2.textContent = "Geographic Location:"; 
        msgBox2.textContent = "Situated in the center of Islamic Cairo, adjacent to the Khan El Khalili market.";
        msg3.textContent = "Reason for Construction:";
        msgBox3.textContent = "Founded by General Jawhar al-Siqilli by order of Caliph Al-Mu'izz to serve as the primary mosque of the newly established Fatimid capital and an epicenter of learning.";
        msg4.textContent = "Description:"; 
        msgBox4.textContent = "A living architectural archive spanning over a millennium. It features a wide open courtyard bordered by Fatimid keel arches decorated with floral stucco carvings, flanked by spectacular minarets from various historical eras, including the unique double-headed Mamluk minaret of Sultan Al-Ghouri.";
    }
}

// 28. معبد أبيدوس بسوهاج (Abydos Temple)
else if (abc === "معبد أبيدوس" || abc === "ابيدوس" || abc === "abydos" || abc === "abydos temple") {
    img.src = "abydos.jpg";
    img.alt = "صورة معبد أبيدوس";
    img.style.width = "600px";
    img.style.marginTop = "20px";
    img.style.position = "absolute";        
    document.getElementById("image-container").appendChild(img);

    if (abc.match(/[\u0600-\u06FF]/)) {
        msg1.textContent = ": اسم المكان";
        msgBox1.textContent = "معبد أبيدوس (معبد سيتي الأول)";
        msg2.textContent = ": الموقع الجغرافي"; 
        msgBox2.textContent = "يقع في مركز البلينا بمحافظة سوهاج في صعيد مصر، بقعة الأرض الأكثر قداسة تاريخياً.";
        msg3.textContent = ": سبب الإنشاء";
        msgBox3.textContent = "شيده الملك سيتي الأول واستكمله ابنه رمسيس الثاني في العاصمة الدينية القديمة المقترنة بالإله أوزوريس، ليكون بوابة عبور أرواح الملوك للخلود الأبدي وتأكيداً لشرعيتهم الدينية.";
        msg4.textContent = ": الوصف"; 
        msgBox4.textContent = "معبد فريد ذو سبعة محاريب مقدسة ومبني على شكل حرف L غير تقليدي. يتميز بنقوشه البارزة ذات التفاصيل الخارقة التي لم تتأثر بالزمن، ويحتوي على 'قائمة أبيدوس للملوك' الشهيرة المنقوشة في الجدار. وتكمن الإثارة الأكبر خلف المعبد في مبنى 'الأوزيريون' الغامض؛ وهو هيكل حجرى ضخم مبني تحت مستوى الأرض من كتل جرانيتية هائلة تشبه عمارة الدولة القديمة وتملؤه المياه الجوفية كأنه جزيرة مقدسة لدفن أوزوريس.";
    } else {
        msg1.textContent = "Place Name:";
        msgBox1.textContent = "Abydos Temple (Temple of Seti I)";
        msg2.textContent = "Geographic Location:"; 
        msgBox2.textContent = "Located in Al-Balyana, Qena/Sohag border, Upper Egypt, one of the most sacred ancient sites.";
        msg3.textContent = "Reason for Construction:";
        msgBox3.textContent = "Built by King Seti I and completed by Ramesses II to honor Osiris and secure a divine link between the pharaohs and the royal ancestral lineage.";
        msg4.textContent = "Description:"; 
        msgBox4.textContent = "A unique L-shaped temple featuring seven sacred sanctuaries. It holds exceptionally crisp, painted bas-reliefs and the famous 'Abydos King List'. Behind it sits the enigmatic Osireion—a subterranean monument built of colossal granite blocks designed to be isolated by groundwater to mimic the primeval mound.";
    }
}

// 29. المسرح الروماني بالإسكندرية (Roman Amphitheater)
else if (abc === "المسرح الروماني" || abc === "المسرح الرومانى" || abc === "roman amphitheater" || abc === "roman theatre") {
    img.src = "roman_theatre.jpg";
    img.alt = "صورة المسرح الروماني";
    img.style.width = "600px";
    img.style.marginTop = "20px";
    img.style.position = "absolute";        
    document.getElementById("image-container").appendChild(img);

    if (abc.match(/[\u0600-\u06FF]/)) {
        msg1.textContent = ": اسم المكان";
        msgBox1.textContent = "المسرح الروماني بكوم الدكة";
        msg2.textContent = ": الموقع الجغرافي"; 
        msgBox2.textContent = "يقع في منطقة كوم الدكة في قلب مدينة الإسكندرية ساحلياً.";
        msg3.textContent = ": سبب الإنشاء";
        msgBox3.textContent = "شُيد في العصر الروماني بالقرن الرابع الميلادي ليكون مدرجاً مخصصاً للاستماع للموسيقى والندوات الشعرية والاجتماعات السياسية ومسابقات الاستعراض العامة.";
        msg4.textContent = ": الوصف"; 
        msgBox4.textContent = "المدرج الروماني الوحيد في مصر. يتكون من 13 صفاً نصف دائري من المدرجات المصنوعة من الرخام الأبيض والرمادي، تستند ببراعة هندسية على جدار سميك من الطوب الأحمر، وتتوجه من الأعلى أعمدة من الجرانيت الوردي. صُمم الهيكل بعبقرية صوتية صوتية مذهلة تتيح لوقوف المتحدث في المنتصف (بقعة الأوركسترا) تضخيم صوته طبيعياً ليصل بوضوح لكل الحاضرين دون مجهود.";
    } else {
        msg1.textContent = "Place Name:";
        msgBox1.textContent = "Roman Amphitheater";
        msg2.textContent = "Geographic Location:"; 
        msgBox2.textContent = "Situated in the Kom El Dekka district in the center of Alexandria.";
        msg3.textContent = "Reason for Construction:";
        msgBox3.textContent = "Built in the 4th century AD during the Roman era as a venue for musical performances, assembly poetry recitals, and civic lectures.";
        msg4.textContent = "Description:"; 
        msgBox4.textContent = "The only Roman theater in Egypt. It features 13 semicircular tiers of white and grey marble seats supported by thick red brick masonry and topped by granite columns. The floor of the orchestra pit is engineered with pristine acoustic geometry that amplifies sound to the entire audience naturally.";
    }
}

// 30. شارع المعز لدين الله الفاطمي (Al-Muizz Street)
else if (abc === "شارع المعز" || abc === "المعز" || abc === "al muizz street" || abc === "muizz street") {
    img.src = "muizz.jpg";
    img.alt = "صورة شارع المعز";
    img.style.width = "600px";
    img.style.marginTop = "20px";
    img.style.position = "absolute";        
    document.getElementById("image-container").appendChild(img);

    if (abc.match(/[\u0600-\u06FF]/)) {
        msg1.textContent = ": اسم المكان";
        msgBox1.textContent = "شارع المعز لدين الله الفاطمي";
        msg2.textContent = ": الموقع الجغرافي"; 
        msgBox2.textContent = "يمتد في قلب القاهرة التاريخية، من باب الفتوح شمالاً إلى باب زويلة جنوباً.";
        msg3.textContent = ": سبب الإنشاء";
msgBox3.textContent = "تأسس مع تخطيط مدينة القاهرة الفاطمية ليكون الشارع الرئيسي والمحور الاحتفالي والتجاري النابض للبلاد، وتجمعت فيه النخب الحاكمة لبناء قصورها ومساجدها.";msg4.textContent = ": الوصف";msgBox4.textContent = "أكبر متحف مفتوح للآثار الإسلامية في العالم. يمتد كقصة معمارية حية تجمع بين عمارة الفاطميين والأيوبيين والمماليك والعثمانيين؛ حيث تصطف على جانبيه مساجد ذات قباب ومآذن شاهقة (مثل مجمع قلاوون الأسطوري) وتتكاثر فيه الأسبلة ومصانع النحاس والبيوت الأثرية ذات المشربيات الخشبية الساحرة المرصوفة بالحجر الصلب.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Al-Muizz Street";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Stretches through historic Islamic Cairo, running from Bab al-Futuh in the north to Bab Zuwayla in the south.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Established during the layout of Fatimid Cairo as the primary arterial street, serving as a ceremonial axis and a vibrant market place.";msg4.textContent = "Description:";msgBox4.textContent = "The world's largest open-air museum of Islamic architecture. It preserves dense medieval monuments across Fatimid, Ayyubid, Mamluk, and Ottoman styles, featuring cascading dome skylights, intricate sabil water fountains, and tall historic minarets.";}}// 31. دير الأنبا أنطونيوس بالبحر الأحمر (Monastery of Saint Anthony)else if (abc === "دير الأنبا أنطونيوس" || abc === "الانبا انطونيوس" || abc === "st anthony monastery") {img.src = "st_anthony.jpg";img.alt = "صورة دير الأنبا أنطونيوس";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "دير الأنبا أنطونيوس";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع في صحراء العرب بمحافظة البحر الأحمر، في وادي عربة عند سفح جبل الجلالة القبلي.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "أسسه تلاميذ القديس أنطونيوس (مؤسس الرهبنة المسيحية في العالم) حول مغارته الجبلية المعزولة تخليداً لذكراه الروحية ونشر العبادة النسكية التقشفية.";msg4.textContent = ": الوصف";msgBox4.textContent = "واحة روحية وعسكرية محاطة بأسوار صخرية منيعة شُيدت لحماية الرهبان من الغارات البدوية التاريخية. يضم الدير طاحونة أثرية ونبع ماء يتدفق بغزارة في قلب الصحراء الجافة منذ قرون، وتكتمل القصة بمغارة القديس أنطونيوس المرتفعة 300 متر فوق الجبل عبر سلم خشبي منحوت تطل على فضاء الصحراء المهيب.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Monastery of Saint Anthony";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Located in the Eastern Desert, nestled at the base of the South Galala Mountain near the Red Sea.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Founded by followers of Saint Anthony—the father of Christian monasticism—around his isolated mountain cave to preserve his ascetic legacy.";msg4.textContent = "Description:";msgBox4.textContent = "An ancient oasis fortified by high mudbrick walls protecting primitive churches. It features a historic water spring flowing continuously for centuries through desert cracks. A steep path leads to the Saint's cave, perched 300 meters above the valley floor.";}}// 32. محمية رأس محمد (Ras Mohammed National Park)else if (abc === "رأس محمد" || abc === "راس محمد" || abc === "ras mohammed" || abc === "ras mohamad") {img.src = "ras_mohammed.jpg";img.alt = "صورة محمية رأس محمد";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "محمية رأس محمد الوطنية";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "تقع في جنوب سيناء، عند ملتقى خليج العقبة وخليج السويس على بعد 12 كم من شرم الشيخ.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "أُعلنت كأول محمية طبيعية في مصر لحماية التنوع البيولوجي المائي الخارق لبيئتها والشعاب المرجانية التي تعود لملايين السنين من التلوث والدمار البشري.";msg4.textContent = ": الوصف";msgBox4.textContent = "جنة الله المائية تحت السطح وفوقه. المعمار الطبيعي يتجلى في 'بوابة الله' المصنوعة من كتل صخرية عملاقة ترحب بالزوار، وتضم المحمية 'البحيرة السحرية' الكريستالية التي يتغير لون مياهها مع زوايا ضوء الشمس، وشواطئ مرجانية ترتفع كالحوائط العمودية تحت الماء مأهولة بآلاف الكائنات البحرية الملونة والشقوق الزلزالية المذهلة.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Ras Mohammed National Park";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Situated at the southernmost tip of the Sinai Peninsula, meeting the Gulfs of Suez and Aqaba near Sharm El Sheikh.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Declared Egypt's first national park to safeguard its unparalleled marine biodiversity and fossilized coral reefs from environmental exploitation.";msg4.textContent = "Description:";msgBox4.textContent = "An aquatic sanctuary entering through the geometric 'Gate of Allah' stone monument. It features the crystal 'Magic Lake' whose hues shift with the sun's angle, and deep vertical coral walls plunging down into the tectonic rifts.";}}// 33. معبد مديت هابو (Medinet Habu)else if (abc === "مدينة هابو" || abc === "مدينات هابو" || abc === "medinet habu" || abc === "habu temple") {img.src = "medinet_habu.jpg";img.alt = "صورة معبد مدينة هابو";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "معبد مدينة هابو (رمسيس الثالث)";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع في الضفة الغربية لنهر النيل بمدينة الأقصر، بالقرب من وادي الملكات.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "شيده الملك المحارب رمسيس الثالث كمعبد جنائزي ملكي وحصن حربي لحماية مدينته وتوثيق انتصاراته الساحقة على شعوب البحر التي هددت أمن مصر الجغرافي.";msg4.textContent = ": الوصف";msgBox4.textContent = "تحفة معمارية عسكرية دينية فريدة. مدخله مصمم على شكل الحصون الآسيوية القديمة (المجدول)، ويتميز بجدرانه ونقوشه المحفورة بغور غير مسبوق في الصخر لمنع لصوص الآثار والمحو عبر الزمن؛ حيث تصور النقوش بتفاصيل دموية مرعبة معاركه الحربية وإحصاء الأسرى وقصره السري المتصل بالمعبد.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Medinet Habu Complex";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Located on the west bank of the Nile in Luxor, near the Valley of the Queens.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Commissioned by Ramesses III as a massive mortuary temple and fortified stronghold to record his victories against the Sea Peoples who invaded Egypt.";msg4.textContent = "Description:";msgBox4.textContent = "A religious-military complex entering through a Syrian-style fortified gatehouse (Migdol). It is celebrated for its deep, sunken reliefs explicitly carved to resist erasure, illustrating chaotic sea warfare and troop reviews.";}}// 34. متحف الفن الإسلامي بالقاهرة (Museum of Islamic Art)else if (abc === "متحف الفن الإسلامي" || abc === "متحف الفن الاسلامى" || abc === "museum of islamic art" || abc === "mia cairo") {img.src = "mia.jpg";img.alt = "صورة متحف الفن الإسلامي";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "متحف الفن الإسلامي بالقاهرة";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع في منطقة باب الخلق بقلب القاهرة التاريخية.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "أُنشئ في عهد الخديوي عباس حلمي الثاني لتجميع وحماية روائع الفنون والآثار الإسلامية من مختلف أرجاء العالم الإسلامي وصيانتها في صرح علمي مخصص.";msg4.textContent = ": الوصف";msgBox4.textContent = "أكبر متحف للفنون الإسلامية في العالم. واجهته مصممة بأسلوب العمارة الإسلامية المملوكية المترفة بنوافذ كاحلة وعقود حجرية دقيقة، ويحتضن مئات الآلاف من المخطوطات والتحف الخشبية والمعدنية المطعمة بالذهب والفضة والخزف الأزرق، مرتبة في قاعات هندسية مبهرة تعكس تطور الفكر العلمي والفني الإسلامي.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Museum of Islamic Art";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Situated in the Bab El-Khalq district of historic Downtown Cairo.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Established during the Khedivial era to gather, archive, and display artistic masterworks from across the global Islamic dynasties.";msg4.textContent = "Description:";msgBox4.textContent = "The largest museum of its kind worldwide. Its grand facade utilizes neo-Mamluk architectural profiles. Inside, geometrically arranged galleries secure thousands of metalworks inlaid with silver, Astrolabes, and ancient textiles.";}}// 35. هرم ميدوم بالفيوم (Meidum Pyramid)else if (abc === "هرم ميدوم" || abc === "ميدوم" || abc === "meidum" || abc === "meidum pyramid") {img.src = "meidum.jpg";img.alt = "صورة هرم ميدوم";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "هرم ميدوم الغامض";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع في منطقة ميدوم الصحراوية التابعة لمحافظة بني سويف (على مقربة من حدود الفيوم الجنوبية).";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "بدأ بناؤه الملك 'حوني' واستكمله الملك 'سنفرو' (والد خوفو) كخطوة تجريبية أولى لتحويل المقابر الملكية من مصاطب مسطحة إلى هرم كامل ناصع.";msg4.textContent = ": الوصف";msgBox4.textContent = "المحاولة الهندسية الأكثر إثارة للتأمل في تاريخ العمارة. يبدو الهرم حالياً كبرج مربع ضخم وسط الصحراء محاطاً بأطنان من الحطام؛ والسبب أن المهندسين القدامى حاولوا كساء الهرم المدرج بطبقة حجرية ملساء دون قواعد حجرية داخلية متينة، مما تسبب في انهيار الكسوة الخارجية الأسطورية ككارثة هندسية قديمة، مخلّفة هذا البرج الصخري الثلاثي الطبقات.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Meidum Pyramid";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Located in the desert of Beni Suef, historically bordering the Fayoum oasis.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Initiated by King Huni and modified by King Sneferu as a pivotal architectural experiment to transition from stepped mastabas into a smooth geometric true pyramid.";msg4.textContent = "Description:";msgBox4.textContent = "A striking tower-like structure rising from rubble. The core collapsed in antiquity because architects added a smooth outer limestone casing without securing structural interlocking joints, leaving behind a unique three-stepped central stone pylon.";}}// 36. معبد دير المدينة بالأقصر (Deir el-Medina)else if (abc === "دير المدينة" || abc === "دير المدينه" || abc === "deir el medina" || abc === "deir el-medina") {img.src = "deir_medina.jpg";img.alt = "صورة دير المدينة";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "دير المدينة (قرية الحرفيين)";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع في الضفة الغربية للأقصر، في وادٍ معزول بالقرب من وادي الملوك.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "أُنشئت هذه القرية الحجرية الحصينة لإسكان الحرفيين والرسامين والنحاتين الذين قاموا بنحت وتزيين المقابر الملكية الفرعونية، لضمان سرية مواقع الدفن وعدم تسريبها.";msg4.textContent = ": الوصف";msgBox4.textContent = "كشف هندسي واجتماعي مذهل. يضم الموقع بقايا منازل العمال المبنية من الطوب اللبن، ومقابرهم الخاصة المترفة التي نحتوها لأنفسهم (مثل مقبرة سن-نجم) والتي تفيض بنقوش ملونة خلابة تلخص تفاصيل الحياة اليومية، بالإضافة لـ 'البئر العظيم' العميق الذي ألقى فيه العمال آلاف الشظايا الفخارية (الاوستراكا) التي تروي قصص الحب والشكاوى وأول إضراب عمالي في التاريخ.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Deir el-Medina (Artisans' Village)";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Situated in a secluded desert valley on the west bank of Luxor, near the Valley of the Kings.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Built to house the elite community of stonecutters, painters, and scribes who built the royal tombs, keeping them segregated to ensure burial secrecy.";msg4.textContent = "Description:";msgBox4.textContent = "An incredible archaeological window into daily life. It contains mudbrick foundations of worker homes and their astonishingly rich private tombs (like Sennedjem’s), featuring vivid agriculture frescoes and thousands of ostraca detailing the world's first recorded labor strike.";}}// 37. قصر المانسترلي ومقياس النيل (Manasterly Palace)else if (abc === "قصر المانسترلي" || abc === "مقياس النيل" || abc === "manasterly palace" || abc === "nilometer") {img.src = "manasterly.jpg";img.alt = "صورة قصر المانسترلي";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "قصر المانسترلي ومقياس النيل";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع في الطرف الجنوبي لجزيرة الروضة بوسط نهر النيل في القاهرة.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "شيد القصر حسن فؤاد باشا المانسترلي كقصر احتفالي مترف، بينما أُنشئ 'مقياس النيل' الملاصق له في العصر العباسي (عام 861م) للتنبؤ بفيضان النيل وتحديد الضرائب السنوية بدقة.";msg4.textContent = ": الوصف";msgBox4.textContent = "التقاء فاخر لعمارة الروكوكو والباروك التركية في القصر بزخارفه الخشبية المذهلة، مع العبقرية الهندسية الرياضية لمقياس النيل؛ وهو عبارة عن بئر حجرية عميقة مبنية من الحجر المصقول تتصل بمياه النيل عبر أنفاق، ويتوسطها عمود رخامي مثمن منحوت بدقة لقياس منسوب المياه، يعلوه سقف مخروطي بديع.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Manasterly Palace & The Nilometer";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Located at the southern tip of Rhoda Island in the middle of the Nile River, Cairo.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "The palace was built as a luxury kiosk for Ottoman statesman Manasterly, while the adjacent Abbasid Nilometer (861 AD) measured floodwaters to regulate annual farming taxes.";msg4.textContent = "Description:";msgBox4.textContent = "A striking combination of Rococo residential finishes and precision hydrology. The Nilometer features a deep stone-lined well connected to the river, centered around a graduated octagonal marble column topped by a beautiful conical wooden roof.";}}// 38. معبد الرمسيوم (The Ramesseum)else if (abc === "الرمسيوم" || abc === "معبد الرمسيوم" || abc === "ramesseum") {img.src = "ramesseum.jpg";img.alt = "صورة معبد الرمسيوم";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "معبد الرمسيوم الجنائزي";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع في طيبة القديمة (الضفة الغربية لمدينة الأقصر) بصعيد مصر.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "شيده فرعون مصر الأكثر صخباً الملك رمسيس الثاني ليكون معبداً جنائزياً مخلداً لاسمه وقوته العسكرية، ولتأدية الشعائر والطقوس الدينية لروحه بعد الوفاة.";msg4.textContent = ": الوصف";msgBox4.textContent = "صرح ضخم يجسد العظمة الفرعونية المتحدية للزمن. يضم صالات أعمدة أوزيرية مهيبة، وتكمن الإثارة في بقايا تمثال رمسيس الثاني الحجري الضخم الملقى أرضاً والمحطم، والذي كان يزن أكثر من 1000 طن من الجرانيت، وهو التمثال الذي ألهم الشاعر الإنجليزي شيلي لكتابة قصيدته الأسطورية الشهيرة 'أوزيماندياس' عن زوال السلطة والقوة البشرية أمام عظمة الزمن.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "The Ramesseum";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Situated in the Theban necropolis on the west bank of the Nile in Luxor.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Built by Pharaoh Ramesses II as his monumental mortuary temple to guarantee his worship after death and proclaim his victory in global battlefields.";msg4.textContent = "Description:";msgBox4.textContent = "A sprawling stone complex flanked by Osiride columns. Its most dramatic element is the colossal shattered granite statue of Ramesses II lying in the mud, originally weighing 1,000 tons. This ruins directly inspired Percy Bysshe Shelley’s famous poem 'Ozymandias' on transient human empire.";}}
// ==================== الدفعة الرابعة والأخيرة من معالم مصر (39 - 50) ====================

// 39. المسجد الأزرق - مسجد آق سنقر (The Blue Mosque)
else if (abc === "المسجد الأزرق" || abc === "المسجد الازرق" || abc === "مسجد اق سنقر" || abc === "blue mosque") {
    img.src = "blue_mosque.jpg";
    img.alt = "صورة المسجد الأزرق";
    img.style.width = "600px";
    img.style.marginTop = "20px";
    img.style.position = "absolute";        
    document.getElementById("image-container").appendChild(img);

    if (abc.match(/[\u0600-\u06FF]/)) {
        msg1.textContent = ": اسم المكان";
        msgBox1.textContent = "المسجد الأزرق (مسجد آق سنقر)";
        msg2.textContent = ": الموقع الجغرافي"; 
        msgBox2.textContent = "يقع في شارع باب الوزير بحي الدرب الأحمر في القاهرة التاريخية.";
        msg3.textContent = ": سبب الإنشاء";
        msgBox3.textContent = "أنشأه الأمير المملوكي شمس الدين آق سنقر ليكون مسجداً وضريحاً له، ثم قام الأمير العثماني إبراهيم آغا بمستقرض تجديده وتغطيته بالقيشاني الأزرق حزناً على وفاة ابنه.";
        msg4.textContent = ": الوصف"; 
        msgBox4.textContent = "جوهرة عثمانية مملوكية نادرة. تكمن إثارته المعمارية في جدار القبلة المكسو بالكامل بآلاف البلاطات الخزفية (القيشاني الأزرق الساحر) المجلوبة من إزنيق، والمزينة برسومات جيرية مذهلة لأشجار السرو وزهور القرنفل، والتي تعكس ضوءاً أزرق سماوياً هادئاً يملأ قلوب المصلين بالسكينة والجمال البصري الأسطوري.";
    } else {
        msg1.textContent = "Place Name:";
        msgBox1.textContent = "The Blue Mosque (Aqsunqur Mosque)";
        msg2.textContent = "Geographic Location:"; 
        msgBox2.textContent = "Located on Bab al-Wazir Street in the Darb al-Ahmar district, Historic Cairo.";
        msg3.textContent = "Reason for Construction:";
        msgBox3.textContent = "Built by Mamluk Amir Aqsunqur as a funerary mosque, and later remodeled by Ottoman Ibrahim Agha who lined it with blue tiles to create a serene sanctuary.";
        msg4.textContent = "Description:"; 
        msgBox4.textContent = "A Mamluk mosque with striking Ottoman structural additions. Its architectural masterpiece is the Qibla wall, completely sheathed in thousands of İznik blue-green ceramic tiles depicting stylized cypress trees, casting a mystical azure glow throughout the interior.";
    }
}

// 40. الهرم المائل بدهشور (The Bent Pyramid)
else if (abc === "الهرم المائل" || abc === "هرم دهشور" || abc === "bent pyramid") {
    img.src = "bent_pyramid.jpg";
    img.alt = "صورة الهرم المائل";
    img.style.width = "600px";
    img.style.marginTop = "20px";
    img.style.position = "absolute";        
    document.getElementById("image-container").appendChild(img);

    if (abc.match(/[\u0600-\u06FF]/)) {
        msg1.textContent = ": اسم المكان";
        msgBox1.textContent = "الهرم المائل (هرم سنفرو الجنوبي)";
        msg2.textContent = ": الموقع الجغرافي"; 
        msgBox2.textContent = "يقع في منطقة دهشور الأثرية في الصحراء الواقعة جنوب محافظة الجيزة.";
        msg3.textContent = ": سبب الإنشاء";
        msgBox3.textContent = "شيده الملك الملك سنفرو (مؤسس الأسرة الرابعة) كأول محاولة حقيقية لبناء هرم ذو أسطح ملساء بالكامل في التاريخ، ليكون مقبرة ملكية أسطورية.";
        msg4.textContent = ": الوصف"; 
        msgBox4.textContent = "أخطر تجربة هندسية غيرت مسار العمارة العالمية. بدأ المهندسون البناء بزاوية انحدار حادة تبلغ 54 درجة، ومع وصول الهرم لنصف ارتفاعه، بدأت التصدعات تظهر في الحجرات الداخلية بسبب الوزن الهائل؛ فعدل المهندسون الزاوية فجأة إلى 43 درجة بعبقرية إنقاذ سريعة، مما منح الهرم شكله المنحني الفريد، وهو الهرم الوحيد الذي يحتفظ بكسوته الجيرية الخارجية الأصلية كاملة.";
    } else {
        msg1.textContent = "Place Name:";
        msgBox1.textContent = "The Bent Pyramid";
        msg2.textContent = "Geographic Location:"; 
        msgBox2.textContent = "Situated in the royal necropolis of Dahshur in the desert south of Giza.";
        msg3.textContent = "Reason for Construction:";
        msgBox3.textContent = "Built by King Sneferu as the very first transitional attempt to construct a true, smooth-sided geometric pyramid for his royal burial.";
        msg4.textContent = "Description:"; 
        msgBox4.textContent = "A dynamic architectural experiment. Initially raised at a steep 54-degree slope, structural instabilities forced royal engineers to suddenly reduce the angle to 43 degrees midway through construction, leaving a uniquely bent silhouette that perfectly preserves its original limestone casing.";
    }
}

// 41. معبد كالابشة بأسوان (Kalabsha Temple)
else if (abc === "معبد كالابشة" || abc === "كالابشة" || abc === "kalabsha" || abc === "kalabsha temple") {
    img.src = "kalabsha.jpg";
    img.alt = "صورة معبد كالابشة";
    img.style.width = "600px";
    img.style.marginTop = "20px";
    img.style.position = "absolute";        
    document.getElementById("image-container").appendChild(img);

    if (abc.match(/[\u0600-\u06FF]/)) {
        msg1.textContent = ": اسم المكان";
        msgBox1.textContent = "معبد كالابشة الأثري";
        msg2.textContent = ": الموقع الجغرافي"; 
        msgBox2.textContent = "يقع في محافظة أسوان، فوق جزيرة صخرية بجوار السد العالي بعد نقله من موقعه القديم.";
        msg3.textContent = ": سبب الإنشاء";
        msgBox3.textContent = "شُيّد في عهد الإمبراطور الروماني أوغسطس تكريماً للإله النوبي 'مندوليس' (إله الشمس والخصوبة في النوبة)، كخطوة سياسية ذكية لكسب ولاء القبائل الجنوبية.";
        msg4.textContent = ": الوصف"; 
        msgBox4.textContent = "أكبر معبد فرعوني مبني من الحجر الرملي في النوبة بعد أبو سمبل. يجمع بين النحت الروماني الجريء والقوالب الهندسية الفرعونية، ويضم صرحاً ضخماً وصحناً مكشوفاً محاطاً بأعمدة تيجانية مذهلة، وقصة إنقاذه مثيرة؛ حيث فككته البعثة الألمانية إلى 13 ألف قطعة حجرية لإعادة تجميعه فوق موقعه الحاضر هرباً من الغرق في بحيرة ناصر.";
    } else {
        msg1.textContent = "Place Name:";
        msgBox1.textContent = "Kalabsha Temple";
        msg2.textContent = "Geographic Location:"; 
        msgBox2.textContent = "Located in Aswan, relocated to a scenic island near the High Dam to save it from the waters.";
        msg3.textContent = "Reason for Construction:";
        msgBox3.textContent = "Commissioned by Roman Emperor Augustus to honor the Nubian sun god Mandulis, politically securing his hold over the southern desert tribes.";
        msg4.textContent = "Description:"; 
        msgBox4.textContent = "The largest free-standing sandstone temple in Egyptian Nubia. It exhibits traditional Pharaonic design with Roman artistic touches. In an epic engineering feat, it was sliced into 13,000 blocks and moved to higher ground by a German salvage team.";
    }
}

// 42. قصر محمد علي بشبرا (Mohamed Ali Palace)
else if (abc === "قصر محمد علي" || abc === "قصر محمد على" || abc === "shubra palace") {
    img.src = "mohamed_ali_palace.jpg";
    img.alt = "صورة قصر محمد علي بشبرا";
    img.style.width = "600px";
    img.style.marginTop = "20px";
    img.style.position = "absolute";        
    document.getElementById("image-container").appendChild(img);

    if (abc.match(/[\u0600-\u06FF]/)) {
        msg1.textContent = ": اسم المكان";
        msgBox1.textContent = "قصر محمد علي بشبرا";
        msg2.textContent = ": الموقع الجغرافي"; 
        msgBox2.textContent = "يقع في حي شبرا شمال العاصمة المصرية، مدينة القاهرة.";
        msg3.textContent = ": سبب الإنشاء";
        msgBox3.textContent = "أمر بتشييده مؤسس مصر الحديثة محمد علي باشا ليكون قصراً للاستجمام والراحة بعيداً عن صخب القلعة العسكري، ومكاناً لاستقبال كبار الشخصيات الأجنبية بأسلوب مبهر.";
        msg4.textContent = ": الوصف"; 
        msgBox4.textContent = "تحفة معمارية تدمج العمارة الإسلامية بالباروك الأوروبي. النجم اللامع في القصر هو 'سراي الفسقية' الأسطورية؛ وهي حوض ماء ضخم تتوسطه نافورة تتدفق عبر تماثيل أسود حجري، محاطة بممشى من الرخام الإيطالي المرصع، والأسقف المغطاة بلوحات زيتية مرسومة بماء الذهب والنجف البلوري الفاخر، ومضاءة بأول نظام إضاءة غازي هندسي عُرف في مصر.";
    } else {
        msg1.textContent = "Place Name:";
        msgBox1.textContent = "Mohamed Ali Palace (Shubra)";
        msg2.textContent = "Geographic Location:"; 
        msgBox2.textContent = "Located in the Shubra district, northern Cairo.";
        msg3.textContent = "Reason for Construction:";
        msgBox3.textContent = "Commissioned by Wali Mohamed Ali Pasha as a private recreational retreat from the Citadel, designed to stun visiting European dignitaries.";
        msg4.textContent = "Description:"; 
        msgBox4.textContent = "A magnificent blend of Islamic spatial plans and European Baroque luxury. It features the breathtaking 'Fountain Palace' (Saray Al-Fasqiya), a massive marble-lined basin guarded by carved stone lions, overlooked by ceiling frescoes painted with liquid gold.";
    }
}

// 43. وادي الوشواشي بنويبع (Wadi El Washwashi)
else if (abc === "وادي الوشواشي" || abc === "وادى الوشواشى" || abc === "الوشواشي" || abc === "washwashi") {
    img.src = "washwashi.jpg";
    img.alt = "صورة وادي الوشواشي";
    img.style.width = "600px";
    img.style.marginTop = "20px";
    img.style.position = "absolute";        
    document.getElementById("image-container").appendChild(img);

    if (abc.match(/[\u0600-\u06FF]/)) {
        msg1.textContent = ": اسم المكان";
        msgBox1.textContent = "وادي الوشواشي المخفي";
        msg2.textContent = ": الموقع الجغرافي"; 
        msgBox2.textContent = "يقع في قلب جبال جنوب سيناء الوعرة، بالقرب من مدينة نويبع.";
        msg3.textContent = ": سبب الإنشاء";
        msgBox3.textContent = "تكوين جيولوجي طبيعي فريد نشأ وتأصل عبر آلاف السنين بفعل مياه السيول الغزيرة التي نحتت الصخر الغرانيتي الصلب لتصنع قنوات ومخابئ سرية للمياه.";
        msg4.textContent = ": الوصف"; 
        msgBox4.textContent = "معمار الطبيعة السري في سيناء؛ واد ضيق جداً محاط بجبال من الفيروز والجرانيت يختبئ في نهايته 'البحيرات الخضراء السحرية' الكريستالية الدافئة، وسمي بالوشواشي لأن الرياح عندما تضرب تجاويف الصخر الحاد تصدر صوتاً يشبه الوشوشة والهمس الأسطوري، ولا يمكن الوصول إليه إلا عبر رحلات سفاري جبلية شاقة تخطف الأنفاس.";
    } else {
msg1.textContent = "Place Name:";msgBox1.textContent = "Wadi El Washwashi";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Hidden deep within the rugged granite mountains of South Sinai, near Nuweiba.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "A breathtaking natural geological canyon formed over thousands of years by torrential flash floods carving through solid multi-colored rock.";msg4.textContent = "Description:";msgBox4.textContent = "Nature’s secret fortress in Sinai, featuring a narrow canyon wrapped in green granite cliffs leading to emerald water pools. Named 'Washwashi' (The Whispering Valley) because the desert wind echoing off the curved stone chambers creates a haunting hiss.";}}// 44. مسجد الرفاعي (Al-Rifa'i Mosque)else if (abc === "مسجد الرفاعي" || abc === "مسجد الرفاعى" || abc === "الرفاعي" || abc === "rifai mosque") {img.src = "rifai.jpg";img.alt = "صورة مسجد الرفاعي";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "مسجد الرفاعي الملكي";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع في ميدان القلعة بالقاهرة، مواجهاً لـ ومنافساً لـ مسجد السلطان حسن التاريخي.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "أمرت ببنائه 'خوشيار هانم' والدة الخديوي إسماعيل ليكون مسجداً صوفياً ضخماً ومدفناً ملكياً فخماً لأعضاء العائلة العلوية وحكام مصر.";msg4.textContent = ": الوصف";msgBox4.textContent = "أعجوبة العمارة المملوكية الجديدة (Neo-Mamluk). صممه المهندس المصري حسين فهمي باشا؛ ويتميز بجدرانه الخارجية العملاقة المحاطة بأعمدة رشيقة، وبداخله تتجلى الفخامة المفرطة عبر أسقف خشبية ملونة بذهب صافٍ جُلب من إيطاليا، ومحاريب مطعمة بالكامل بالصدف والأبنوس، ويضم مقابر ملوك مصر (مثل الملك فاروق) وشاه إيران الراحل في غرف ملكية مرصعة بالرخام الملون.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Al-Rifa'i Mosque";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Located at Citadel Square, directly facing the medieval Mosque of Sultan Hassan in Cairo.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Commissioned by Khushiyar Hanim, mother of Khedive Ismail, to serve as a massive Sufi sanctuary and a grand royal mausoleum for Egypt's modern monarchy.";msg4.textContent = "Description:";msgBox4.textContent = "A neo-Mamluk revival masterpiece designed by Hussein Fahmy Pasha. It features towering stone masonry and lavish interior spaces accented by Italian gold leaf gilding, mother-of-pearl screens, housing the tombs of King Farouk and the last Shah of Iran.";}}// 45. مدينة شالي الأثرية بسيوة (Shali Fortress)else if (abc === "قلعة شالي" || abc === "شالي" || abc === "shali fortress" || abc === "siwa shali") {img.src = "shali.jpg";img.alt = "صورة مدينة شالي الأثرية";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "مدينة شالي الطينية الأثرية";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "تقع في قلب واحة سيوة الساحرة في عمق الصحراء الغربية لمصر.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "بناها أهالي سيوة في القرن الثالث عشر كحصن طيني منيع فوق تلة مرتفعة لحماية أنفسهم من هجمات وقبائل البدو واللصوص الزاحفين في الصحراء.";msg4.textContent = ": الوصف";msgBox4.textContent = "متاهة أسطورية مبنية بمادة 'الكرشيف' العجيبة؛ وهي خليط محلي عبقري من الملح الصخري والملح الطيني والتراب، وجف في الشمس ليصبح كالحجر الصلب العازل للحرارة والبرودة. تبدو القلعة كمدينة من الخيال تذوب في البيئة المحيطة، وتضم شوارع بالغة الضيق ومنازل متلاصقة صعدت عمودياً بعبقرية دفاعية تمنع الأعداء من اقتحامها.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Shali Fortress";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Perched in the center of the remote Siwa Oasis, deep within the Western Desert.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Built in the 13th century by Siwan inhabitants as an impenetrable high-altitude citadel to repel desert nomad attacks.";msg4.textContent = "Description:";msgBox4.textContent = "An ancient labyrinth crafted from 'Kersheef'—a historic eco-material composed of sun-dried salt-rich mud and clay that provides thermal insulation. Its multi-story cluster houses and organic narrow pathways merge visually into the oasis crags.";}}// 46. معبد إسنا (Esna Temple)else if (abc === "معبد إسنا" || abc === "معبد اسنا" || abc === "esna temple") {img.src = "esna.jpg";img.alt = "صورة معبد إسنا";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "معبد إسنا (معبد خنوم)";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع في مدينة إسنا بمحافظة الأقصر، منخفضاً حوالي 9 أمتار تحت مستوى الشارع الحالي.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "شُيد في العصر البطلمي واستكمل في الروماني لتكريم الإله الفخاري 'خنوم' (إله الخلق وتشكيل البشر من طمي النيل) وزوجته الآلهة منحييت.";msg4.textContent = ": الوصف";msgBox4.textContent = "صالة أعمدة فريدة متبقية ترقد في خندق عميق تحت الأرض. تضم الصالة 24 عموداً ضخماً، وتكمن الإثارة الأسطورية في تيجان الأعمدة التي نُحتت على أشكال نباتية مختلفة لا يتشابه منها اثنان، وجدرانه مغطاة بنقوش فلكية نادرة لصور الأبراج، وجداول فرعونية تسجل التوقيت الإلهي بعبقرية نحتية خارقة ظهرت ألوانها مؤخراً بعد ترميم علمي دقيق.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Temple of Esna (Temple of Khnum)";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Located in Esna, Luxor Governorate, sitting in a pit 9 meters below the modern street level.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Erected during the Ptolemaic and Roman periods to worship the ram-headed potter god Khnum, the mythological creator of mankind from Nile clay.";msg4.textContent = "Description:";msgBox4.textContent = "A hypostyle hall featuring 24 towering pillars. The architectural highlight centers on the individual floral column capitals—no two are alike. Recent cleaning has revealed incredibly vivid astronomical ceiling decorations documenting ancient sky alignments.";}}// 47. قصر المانسترلي ومقياس النيل (Manasterly Palace)else if (abc === "قصر المانسترلي" || abc === "قصر المانسترلى" || abc === "manasterly palace") {img.src = "manasterly.jpg";img.alt = "صورة قصر المانسترلي";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "قصر المانسترلي ومقياس النيل الأثري";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع في الطرف الجنوبي لجزيرة الروضة بوسط نهر النيل في القاهرة.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "شيد القصر حسن فؤاد باشا المانسترلي كجناح احتفالي فاخر، بينما أُنشئ 'مقياس النيل' الملاصق له في العصر العباسي (عام 861م) لقياس منسوب الفيضان وتحديد الضرائب السنوية.";msg4.textContent = ": الوصف";msgBox4.textContent = "التقاء مبهر لعمارة الروكوكو والباروك التركية في القصر، مع العبقرية الهندسية الرياضية لمقياس النيل؛ وهو عبارة عن بئر حجرية عميقة مبنية من الحجر المصقول تتصل بالنيل عبر أنفاق، ويتوسطها عمود رخامي مثمن منحوت بدقة متناهية لقياس منسوب المياه، يعلوه سقف مخروطي خشبي بديع يحمي البئر.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Manasterly Palace & The Nilometer";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Located at the southern tip of Rhoda Island in the middle of the Nile River, Cairo.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "The palace was built as a luxury pavilion, while the adjacent Abbasid Nilometer (861 AD) measured floodwaters to predict crop yield and regulate annual farming taxes.";msg4.textContent = "Description:";msgBox4.textContent = "A striking combination of Rococo finishes and precision hydrology. The Nilometer features a deep stone-lined well connected to the river, centered around a graduated octagonal marble column topped by a beautiful conical wooden roof.";}}// 48. معبد الطود (Temple of El-Tod)else if (abc === "معبد الطود" || abc === "الطود" || abc === "el tod temple" || abc === "tod temple") {img.src = "tod.jpg";img.alt = "صورة معبد الطود";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "معبد الطود المنسي";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع في مدينة الطود جنوب محافظة الأقصر بصعيد مصر.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "تأسس في عهد الدولة القديمة وتوسع في العصر البطلمي لتكريم إله الحرب والصقر الشرس 'منتو'، لحماية حدود طيبة وبث الشجاعة في أرواح الجنود الفراعنة.";msg4.textContent = ": الوصف";msgBox4.textContent = "كنز أثري غامض محاط بأسوار طينية؛ يتكون المعبد من بقايا صالة أعمدة بطلمية رائعة وصروح مهدمة تحمل تفاصيل نحتية بالغة الدقة. تكمن إثارته الكبرى في 'كنز الطود' الأسطوري الذي اكتشفه الفرنسيون تحت أرض المعبد عام 1936؛ وهو عبارة عن صناديق برونزية مليئة بأطنان من السبائك والأواني الفضية والذهبية المجلوبة من حضارات بحر إيجة وكريت كقربان للإله.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "Temple of El-Tod";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Situated in El-Tod town, south of Luxor city in Upper Egypt.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Developed from the Old Kingdom through the Ptolemaic period to venerate Montu, the falcon-headed god of war, guarding the borders of ancient Thebes.";msg4.textContent = "Description:";msgBox4.textContent = "A secluded temple famous for 'The Tod Treasure' discovered beneath its floors in 1936—four bronze chests crammed with gold and silver lapis lazuli chains from the Aegean and Minoan world, presented as sacred offerings.";}}// 49. الكنيسة الحمراء بسوهاج (The Red Monastery)else if (abc === "الدير الأحمر" || abc === "الكنيسة الحمراء" || abc === "red monastery") {img.src = "red_monastery.jpg";img.alt = "صورة الكنيسة الحمراء";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "الدير الأحمر (كنيسة القديس بشاي)";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع شمال غرب مدينة سوهاج في الصعيد المصري، عند حافة الصحراء الغربية.";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "أسسه المتصوف القبطي القديس بشاي في القرن الرابع الميلادي كمركز رهباني نسكي معزول لتأدية الشعائر والعبادة القبطية الصارمة بعيداً عن اضطهاد الأباطرة الرومان.";msg4.textContent = ": الوصف";msgBox4.textContent = "واحدة من أروع روائع الفن والمارة البيزنطية في العالم. سُمي بالدير الأحمر لأنه مبني بالكامل من الطوب الأحمر المحروق والجرانيت، وتكمن الإثارة الأسطورية داخل الكنيسة الأثرية؛ حيث تغطي الجدران والأسقف لوحات جدارية قبطية ملونة (فريسك) خارقة الجمال تغطي كل مليمتر، تدمج الزخارف المعمارية الكلاسيكية الرومانية بالرموز الدينية القبطية بطبقات لونية مبهرة نجت من الزمن.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "The Red Monastery";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Perched near the desert edge, northwest of Sohag city, Upper Egypt.";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Founded in the 4th century AD by Saint Bishay as an isolated monastic haven for Coptic ascetics seeking refuge from imperial Roman persecution.";msg4.textContent = "Description:";msgBox4.textContent = "An international Byzantine architectural jewel built of red burnt brick. Its sanctuary features jaw-dropping, fully polychrome Coptic frescoes covering every millimeter of the niches, intertwining Greco-Roman architectural frames with vibrant early Christian icons.";}}// 50. المتحف القبطي بالقاهرة (The Coptic Museum)else if (abc === "المتحف القبطي" || abc === "المتحف القبطى" || abc === "coptic museum") {img.src = "coptic_museum.jpg";img.alt = "صورة المتحف القبطي";img.style.width = "600px";img.style.marginTop = "20px";img.style.position = "absolute";document.getElementById("image-container").appendChild(img);if (abc.match(/[\u0600-\u06FF]/)) {msg1.textContent = ": اسم المكان";msgBox1.textContent = "المتحف القبطي بالقاهرة";msg2.textContent = ": الموقع الجغرافي";msgBox2.textContent = "يقع داخل حصن بابليون الروماني الشهير في منطقة مصر القديمة (مجمع الأديان).";msg3.textContent = ": سبب الإنشاء";msgBox3.textContent = "أسسه المفكر القبطي مرقص سميكة باشا عام 1908 لحفظ وجمع روائع التراث والآثار الفنية القبطية المشتتة من الكنائس القديمة، وتوثيق حلقة الوصل التاريخية بين العصر الفرعوني والإسلامي.";msg4.textContent = ": الوصف";msgBox4.textContent = "تحفة معمارية تتنفس تاريخاً؛ واجهته مصممة ببراعة بأسلوب يماثل واجهة جامع الأقمر الفاطمي لتعكس الوحدة الوطنية، وتزدان أبنيته بالداخل بأسقف خشبية مملوكية أثرية ومشربيات معقدة ونوافذ زجاجية ملونة. يحتضن المتحف أضخم مجموعة آثار قبطية في العالم، تشمل منسوجات 'القباطي' الأسطورية، ومخطوطات 'نجع حمادي' الغامضة، وأناجيل أثرية مكتوبة على ورق البردي.";} else {msg1.textContent = "Place Name:";msgBox1.textContent = "The Coptic Museum";msg2.textContent = "Geographic Location:";msgBox2.textContent = "Nestled inside the historic Roman Babylon Fortress in Old Cairo (Complex of Religions).";msg3.textContent = "Reason for Construction:";msgBox3.textContent = "Founded by Marcus Simaika Pasha in 1908 to consolidate, archive, and rescue fragile Coptic artistic heritage bridging the gap between Pharaonic and Islamic Egyptian history.";msg4.textContent = "Description:";msgBox4.textContent = "An architectural gem whose outer facade mirrors the historic Fatimid Al-Aqmar Mosque. Inside, rooms are retrofitted with Mamluk wooden ceilings and stained glass, protecting rare global Coptic collections like the Nag Hammadi Gnostic papyrus codices.";}}







    userInput.value = "";
});

