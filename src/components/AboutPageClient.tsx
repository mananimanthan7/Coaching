'use client'

import React from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { 
  Award, 
  BookOpen, 
  Users, 
  Target, 
  Compass, 
  ShieldCheck, 
  Activity, 
  GraduationCap, 
  HeartHandshake,
  UserCheck
} from 'lucide-react'
import Link from 'next/link'

interface AboutPageClientProps {
  coursesCount: number
  studentsCount: number
}

const aboutTranslations = {
  en: {
    title: 'Empowering Education in Rajkot',
    subtitle: 'Learn about our history, our core principles, and the visionary educators behind EduTrack.',
    missionTitle: 'Our Mission',
    missionText: 'At EduTrack, our mission is to deliver rigorous, high-quality, and results-oriented training for competitive and academic examinations. We aim to bridge the gap between hard work and success for students in Rajkot and surrounding regions of Saurashtra.',
    visionTitle: 'Our Vision',
    visionText: 'To be recognized as the premier educational institute in Gujarat, known for fostering critical thinking, conceptual clarity, and high ethical standards among our student community.',
    valuesTitle: 'Our Core Values',
    value1Title: 'Conceptual Depth',
    value1Text: 'We do not believe in rote learning. We build strong foundations so students can tackle complex exam patterns.',
    value2Title: 'Continuous Tracking',
    value2Text: 'Weekly mock test series and monthly reports ensure that parents and teachers are aligned on progress.',
    value3Title: 'Personalized Support',
    value3Text: 'Dedicated doubt-solving slots are allocated to ensure no student falls behind in their prep.',
    facultyTitle: 'Meet Our Expert Faculty',
    facultySubtitle: 'Learn from highly qualified educators with a proven track record of teaching competitive exams.',
    f1Name: 'Prof. Rajesh Trivedi',
    f1Role: 'Head of Mathematics (JEE Specialist)',
    f1Bio: 'Over 15 years of teaching experience with a record of mentoring multiple top-100 AIR JEE students.',
    f2Name: 'Dr. Neha Vyas',
    f2Role: 'Senior Biology Faculty (NEET Lead)',
    f2Bio: 'Ph.D. in Botany. Specializes in simplified anatomy and physiology walkthroughs for NEET aspirants.',
    f3Name: 'Prof. Amit Joshi',
    f3Role: 'Physics Department Lead',
    f3Bio: 'Ex-IITian with a passion for teaching mechanical and wave physics through practical models.',
    f4Name: 'Mrs. Sheela Parmar',
    f4Role: 'Spoken English & Soft Skills Lead',
    f4Bio: 'Helping students and professionals overcome hesitation and speak English fluently with confidence.',
    ctaTitle: 'Ready to Begin Your Success Journey?',
    ctaText: 'Speak with our academic counselors today to find the perfect batch and study schedule.',
    ctaBtn: 'Book Free Demo Class'
  },
  gu: {
    title: 'રાજકોટમાં શિક્ષણનું સશક્તિકરણ',
    subtitle: 'અમારા ઇતિહાસ, અમારા મુખ્ય સિદ્ધાંતો અને એજ્યુટ્રેક પાછળના સ્વપ્નદ્રષ્ટા શિક્ષકો વિશે જાણો.',
    missionTitle: 'અમારું મિશન',
    missionText: 'એજ્યુટ્રેક ખાતે, અમારું મિશન સ્પર્ધાત્મક અને શૈક્ષણિક પરીક્ષાઓ માટે સચોટ, ઉચ્ચ ગુણવત્તાવાળું અને પરિણામલક્ષી શિક્ષણ પ્રદાન કરવાનું છે. અમારો ઉદ્દેશ રાજકોટ અને સૌરાષ્ટ્રના અન્ય વિસ્તારના વિદ્યાર્થીઓ માટે સખત મહેનત અને સફળતા વચ્ચેનો સેતુ બનવાનો છે.',
    visionTitle: 'અમારું વિઝન',
    visionText: 'ગુજરાતની અગ્રણી શૈક્ષણિક સંસ્થા તરીકે ઓળખાવું, જે વિદ્યાર્થી સમુદાયમાં ગહન વિચારસરણી, વૈચારિક સ્પષ્ટતા અને ઉચ્ચ નૈતિક ધોરણોને પ્રોત્સાહન આપવા માટે જાણીતી હોય.',
    valuesTitle: 'અમારા મુખ્ય મૂલ્યો',
    value1Title: 'વૈચારિક ગહનતા',
    value1Text: 'અમે ગોખણપટ્ટીમાં માનતા નથી. અમે મજબૂત પાયો બનાવીએ છીએ જેથી વિદ્યાર્થીઓ જટિલ પરીક્ષા પેટર્નનો સામનો કરી શકે.',
    value2Title: 'સતત ટ્રેકિંગ',
    value2Text: 'સાપ્તાહિક મોક ટેસ્ટ શ્રેણી અને માસિક પ્રગતિ પત્રો સુનિશ્ચિત કરે છે કે વાલીઓ અને શિક્ષકો પ્રગતિથી વાકેફ રહે.',
    value3Title: 'વ્યક્તિગત સપોર્ટ',
    value3Text: 'શંકા નિવારણ માટે વિશેષ સમય ફાળવવામાં આવે છે જેથી કોઈ વિદ્યાર્થી તેની તૈયારીમાં પાછળ ન રહી જાય.',
    facultyTitle: 'અમારા નિષ્ણાત શિક્ષકોને મળો',
    facultySubtitle: 'સ્પર્ધાત્મક પરીક્ષાઓ ભણાવવાનો સમૃદ્ધ અનુભવ ધરાવતા ઉચ્ચ લાયકાત ધરાવતા શિક્ષકો પાસેથી શીખો.',
    f1Name: 'પ્રો. રાજેશ ત્રિવેદી',
    f1Role: 'મેથેમેટિક્સ હેડ (JEE નિષ્ણાત)',
    f1Bio: '૧૫ થી વધુ વર્ષોનો ભણાવવાનો અનુભવ અને અનેક ટોપ-૧૦૦ AIR JEE મેળવનાર વિદ્યાર્થીઓના માર્ગદર્શક.',
    f2Name: 'ડો. નેહા વ્યાસ',
    f2Role: 'સિનિયર બાયોલોજી ફેકલ્ટી (NEET લીડ)',
    f2Bio: 'બોટનીમાં પીએચ.ડી. NEET ઉમેદવારો માટે સરળ શરીરરચના અને શરીરવિજ્ઞાન સમજાવવામાં નિષ્ણાત.',
    f3Name: 'પ્રો. અમિત જોશી',
    f3Role: 'ફિઝિક્સ ડિપાર્ટમેન્ટ લીડ',
    f3Bio: 'ભૌતિક વિજ્ઞાનને વ્યવહારુ મોડેલો દ્વારા ભણાવવાના શોખીન ભૂતપૂર્વ આઈઆઈટીયન.',
    f4Name: 'શ્રીમતી શીલા પરમાર',
    f4Role: 'સ્પોકન ઇંગ્લિશ અને સોફ્ટ સ્કિલ્સ લીડ',
    f4Bio: 'વિદ્યાર્થીઓ અને વ્યાવસાયિકોને સંકોચ દૂર કરવામાં અને આત્મવિશ્વાસ સાથે અંગ્રેજી બોલવામાં મદદરૂપ.',
    ctaTitle: 'શું તમે તમારી સફળતાની સફર શરૂ કરવા તૈયાર છો?',
    ctaText: 'તમારા માટે યોગ્ય બેચ અને અભ્યાસ પત્રક પસંદ કરવા માટે આજે જ અમારા કાઉન્સિલર સાથે વાત કરો.',
    ctaBtn: 'ફ્રી ડેમો ક્લાસ બુક કરો'
  },
  hi: {
    title: 'राजकोट में शिक्षा का सशक्तीकरण',
    subtitle: 'हमारे इतिहास, हमारे मूल सिद्धांतों और एज्यूट्रैक के पीछे के दूरदर्शी शिक्षकों के बारे में जानें।',
    missionTitle: 'हमारा मिशन',
    missionText: 'एज्यूट्रैक में, हमारा मिशन प्रतिस्पर्धी और शैक्षणिक परीक्षाओं के लिए कठोर, उच्च गुणवत्ता वाले और परिणाम-उन्मुख कोचिंग प्रदान करना है। हमारा उद्देश्य राजकोट और सौराष्ट्र के छात्रों की कड़ी मेहनत को सफलता में बदलना है।',
    visionTitle: 'हमारा विज़न',
    visionText: 'गुजरात के अग्रणी शैक्षणिक संस्थान के रूप में पहचान बनाना, जो छात्रों में वैचारिक स्पष्टता, तार्किक सोच और उच्च नैतिक मूल्यों को बढ़ावा देने के लिए जाना जाए।',
    valuesTitle: 'हमारे मूल मूल्य',
    value1Title: 'वैचारिक गहराई',
    value1Text: 'हम रटने में विश्वास नहीं करते। हम एक मजबूत नींव का निर्माण करते हैं ताकि छात्र जटिल परीक्षा पैटर्न का आसानी से सामना कर सकें।',
    value2Title: 'सतत ट्रैकिंग',
    value2Text: 'साप्ताहिक मॉक टेस्ट सीरीज और मासिक रिपोर्ट सुनिश्चित करती हैं कि माता-पिता और शिक्षक छात्र की प्रगति से जुड़े रहें।',
    value3Title: 'व्यक्तिगत मार्गदर्शन',
    value3Text: 'विशेष संदेह-निवारण सत्र आयोजित किए जाते हैं ताकि कोई भी छात्र अपनी तैयारी में पीछे न छूटे।',
    facultyTitle: 'हमारे विशेषज्ञ शिक्षकों से मिलें',
    facultySubtitle: 'प्रतिस्पर्धी परीक्षाओं की तैयारी कराने में वर्षों का अनुभव रखने वाले उच्च योग्य शिक्षकों से मार्गदर्शन लें।',
    f1Name: 'प्रो. राजेश त्रिवेदी',
    f1Role: 'गणित प्रमुख (JEE विशेषज्ञ)',
    f1Bio: '१५ से अधिक वर्षों का शिक्षण अनुभव और कई टॉप-१०० AIR JEE रैंकर्स के मार्गदर्शक।',
    f2Name: 'डॉ. नेहा व्यास',
    f2Role: 'वरिष्ठ जीव विज्ञान शिक्षक (NEET प्रमुख)',
    f2Bio: 'वनस्पति विज्ञान में पी.एच.डी. NEET उम्मीदवारों के लिए जीव विज्ञान को आसान बनाने में माहिर।',
    f3Name: 'प्रो. अमित जोशी',
    f3Role: 'भौतिकी विभाग प्रमुख',
    f3Bio: 'पूर्व आईआईटीयन जो व्यावहारिक मॉडलों के माध्यम से भौतिक विज्ञान को आसान बनाते हैं।',
    f4Name: 'श्रीमती शीला परमार',
    f4Role: 'स्पोकन इंग्लिश और सॉफ्ट स्किल्स प्रमुख',
    f4Bio: 'छात्रों और कामकाजी पेशेवरों को संकोच दूर करने और आत्मविश्वास से अंग्रेजी बोलने में मदद करती हैं।',
    ctaTitle: 'क्या आप अपनी सफलता की यात्रा शुरू करने के लिए तैयार हैं?',
    ctaText: 'अपने लिए सही बैच और पढ़ाई का शेड्यूल चुनने के लिए आज ही हमारे काउंसलर से संपर्क करें।',
    ctaBtn: 'मुफ्त डेमो क्लास बुक करें'
  }
}

export default function AboutPageClient({ coursesCount, studentsCount }: AboutPageClientProps) {
  const { language } = useLanguage()
  const t = aboutTranslations[language] || aboutTranslations['en']

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Header Section */}
      <section className="relative bg-gradient-to-br from-primary via-slate-900 to-slate-950 text-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden text-center">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35"></div>
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-80 h-80 bg-orange-650/10 rounded-full blur-3xl"></div>

        <div className="max-w-4xl mx-auto relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-semibold tracking-wide uppercase">
            <GraduationCap className="h-4 w-4" />
            <span>Since 2014 • Rajkot, Gujarat</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold leading-tight">
            {t.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>
      </section>

      {/* Dynamic Statistics Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-slate-100 text-center">
          <div className="flex flex-col items-center justify-center p-4">
            <span className="text-3xl sm:text-4xl font-extrabold text-primary font-sans">{studentsCount}+</span>
            <span className="mt-2 text-xs text-slate-500 font-bold uppercase tracking-wider">Active Students</span>
          </div>
          <div className="flex flex-col items-center justify-center p-4 pt-8 lg:pt-4">
            <span className="text-3xl sm:text-4xl font-extrabold text-primary font-sans">{coursesCount}+</span>
            <span className="mt-2 text-xs text-slate-500 font-bold uppercase tracking-wider">Active Programs</span>
          </div>
          <div className="flex flex-col items-center justify-center p-4 pt-8 lg:pt-4">
            <span className="text-3xl sm:text-4xl font-extrabold text-primary font-sans">12+ Years</span>
            <span className="mt-2 text-xs text-slate-500 font-bold uppercase tracking-wider">Excellence Hub</span>
          </div>
          <div className="flex flex-col items-center justify-center p-4 pt-8 lg:pt-4">
            <span className="text-3xl sm:text-4xl font-extrabold text-accent font-sans">95% Success</span>
            <span className="mt-2 text-xs text-slate-500 font-bold uppercase tracking-wider">Board & JEE/NEET</span>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Mission Card */}
        <div className="bg-white rounded-3xl border border-slate-250 p-8 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-bl-full pointer-events-none transition-all group-hover:scale-110"></div>
          <div className="space-y-4">
            <div className="p-3 bg-accent/15 rounded-2xl w-max text-accent">
              <Target className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-primary">{t.missionTitle}</h3>
            <p className="text-slate-650 text-sm leading-relaxed">{t.missionText}</p>
          </div>
        </div>

        {/* Vision Card */}
        <div className="bg-white rounded-3xl border border-slate-250 p-8 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full pointer-events-none transition-all group-hover:scale-110"></div>
          <div className="space-y-4">
            <div className="p-3 bg-primary/10 rounded-2xl w-max text-primary">
              <Compass className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-primary">{t.visionTitle}</h3>
            <p className="text-slate-650 text-sm leading-relaxed">{t.visionText}</p>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <h2 className="font-serif text-3xl font-bold text-primary">{t.valuesTitle}</h2>
          <div className="w-12 h-1 bg-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Value 1 */}
          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-3 text-left">
            <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl w-max">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h4 className="font-bold text-slate-800 text-base">{t.value1Title}</h4>
            <p className="text-slate-600 text-xs leading-relaxed">{t.value1Text}</p>
          </div>

          {/* Value 2 */}
          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-3 text-left">
            <div className="p-2.5 bg-rose-50 text-rose-600 rounded-xl w-max">
              <Activity className="h-5 w-5" />
            </div>
            <h4 className="font-bold text-slate-800 text-base">{t.value2Title}</h4>
            <p className="text-slate-600 text-xs leading-relaxed">{t.value2Text}</p>
          </div>

          {/* Value 3 */}
          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-3 text-left">
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl w-max">
              <HeartHandshake className="h-5 w-5" />
            </div>
            <h4 className="font-bold text-slate-800 text-base">{t.value3Title}</h4>
            <p className="text-slate-600 text-xs leading-relaxed">{t.value3Text}</p>
          </div>
        </div>
      </section>

      {/* Expert Faculty section */}
      <section className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <h2 className="font-serif text-3xl font-bold">{t.facultyTitle}</h2>
            <p className="text-slate-400 text-sm max-w-md mx-auto">{t.facultySubtitle}</p>
            <div className="w-12 h-1 bg-accent mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Faculty 1 */}
            <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl hover:border-accent transition-colors flex flex-col justify-between text-left space-y-4">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center font-bold">
                  RT
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">{t.f1Name}</h4>
                  <span className="block text-[10px] text-accent uppercase font-bold tracking-wider">{t.f1Role}</span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">{t.f1Bio}</p>
              </div>
            </div>

            {/* Faculty 2 */}
            <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl hover:border-accent transition-colors flex flex-col justify-between text-left space-y-4">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center font-bold">
                  NV
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">{t.f2Name}</h4>
                  <span className="block text-[10px] text-sky-400 uppercase font-bold tracking-wider">{t.f2Role}</span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">{t.f2Bio}</p>
              </div>
            </div>

            {/* Faculty 3 */}
            <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl hover:border-accent transition-colors flex flex-col justify-between text-left space-y-4">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center font-bold">
                  AJ
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">{t.f3Name}</h4>
                  <span className="block text-[10px] text-emerald-400 uppercase font-bold tracking-wider">{t.f3Role}</span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">{t.f3Bio}</p>
              </div>
            </div>

            {/* Faculty 4 */}
            <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl hover:border-accent transition-colors flex flex-col justify-between text-left space-y-4">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center font-bold">
                  SP
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">{t.f4Name}</h4>
                  <span className="block text-[10px] text-indigo-400 uppercase font-bold tracking-wider">{t.f4Role}</span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">{t.f4Bio}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 text-left relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full pointer-events-none"></div>
          <div className="space-y-2 max-w-xl">
            <h3 className="font-serif text-2xl font-bold text-primary">{t.ctaTitle}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{t.ctaText}</p>
          </div>
          <Link
            href="/contact"
            className="bg-accent hover:bg-accent/90 text-white font-bold py-3 px-6 rounded-xl shadow-md transition-colors text-sm text-center flex-shrink-0 cursor-pointer focus:outline-none"
          >
            {t.ctaBtn}
          </Link>
        </div>
      </section>
    </div>
  )
}
