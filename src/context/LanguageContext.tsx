'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

type Language = 'en' | 'gu' | 'hi'

type TranslationKeys = 
  | 'navHome'
  | 'navCourses'
  | 'navAbout'
  | 'navContact'
  | 'navLogin'
  | 'navDashboard'
  | 'heroTitle'
  | 'heroSubtitle'
  | 'statsStudents'
  | 'statsCourses'
  | 'statsYears'
  | 'statsResults'
  | 'featuredCourses'
  | 'viewDetails'
  | 'testimonialsTitle'
  | 'enrollNow'
  | 'footerRights'
  | 'contactTitle'
  | 'contactSubtitle'
  | 'formName'
  | 'formPhone'
  | 'formEmail'
  | 'formCity'
  | 'formCourse'
  | 'formMessage'
  | 'formSubmit'
  | 'selectCourse'
  | 'submitSuccess'
  | 'submitError'
  | 'whyChooseUs'
  | 'whyChooseUsSubtitle'
  | 'methodologyTitle'
  | 'methodologySubtitle'
  | 'faqTitle'
  | 'faqSubtitle'

const translations: Record<Language, Record<TranslationKeys, string>> = {
  en: {
    navHome: 'Home',
    navCourses: 'Courses',
    navAbout: 'About Us',
    navContact: 'Contact Us',
    navLogin: 'Admin Login',
    navDashboard: 'Dashboard',
    heroTitle: "Rajkot's Most Trusted Coaching Institute",
    heroSubtitle: 'Empowering students to crack JEE, NEET, Board Exams, and master Spoken English with top-tier faculties and personalized mentorship.',
    statsStudents: 'Total Students',
    statsCourses: 'Specialized Courses',
    statsYears: 'Years of Excellence',
    statsResults: 'Selection Rate',
    featuredCourses: 'Our Featured Programs',
    viewDetails: 'View Syllabus & Fees',
    testimonialsTitle: 'What Our Rajkot Students Say',
    enrollNow: 'Inquire Now / Enroll',
    footerRights: 'All Rights Reserved. Made for Rajkot, Gujarat.',
    contactTitle: 'Get in Touch with EduTrack',
    contactSubtitle: 'Fill out the form below, and our counselors will reach out to you within 24 hours.',
    formName: 'Full Name',
    formPhone: 'Phone Number (10 digit)',
    formEmail: 'Email Address (Optional)',
    formCity: 'City / Location',
    formCourse: 'Select Course',
    formMessage: 'Your Message',
    formSubmit: 'Submit Inquiry',
    selectCourse: 'Choose a program...',
    submitSuccess: 'Inquiry submitted successfully! We will call you soon.',
    submitError: 'Something went wrong. Please try again.',
    whyChooseUs: 'Why Choose EduTrack?',
    whyChooseUsSubtitle: 'We provide a nurturing environment, cutting-edge resources, and seasoned mentors to guide students to academic success.',
    methodologyTitle: 'Our 4-Step Learning Methodology',
    methodologySubtitle: 'How we turn student aspirations into reality through a structured pedagogical approach.',
    faqTitle: 'Frequently Asked Questions',
    faqSubtitle: 'Got questions? We have answers. Find everything you need to know about our batches, facilities, and admissions.'
  },
  gu: {
    navHome: 'હોમ',
    navCourses: 'અભ્યાસક્રમો',
    navAbout: 'અમારા વિશે',
    navContact: 'સંપર્ક કરો',
    navLogin: 'એડમિન લોગિન',
    navDashboard: 'ડેશબોર્ડ',
    heroTitle: 'રાજકોટની સૌથી ભરોસાપાત્ર કોચિંગ ઇન્સ્ટિટ્યુટ',
    heroSubtitle: 'ટોપ-ક્લાસ ફેકલ્ટીઓ અને વ્યક્તિગત માર્ગદર્શન સાથે વિદ્યાર્થીઓને JEE, NEET, બોર્ડ પરીક્ષાઓ અને સ્પોકન ઇંગ્લિશ પાસ કરવા માટે સક્ષમ બનાવવા.',
    statsStudents: 'કુલ વિદ્યાર્થીઓ',
    statsCourses: 'સ્પેશિયલ કોર્સીસ',
    statsYears: 'શ્રેષ્ઠતાના વર્ષો',
    statsResults: 'પસંદગી દર',
    featuredCourses: 'અમારા લોકપ્રિય પ્રોગ્રામ્સ',
    viewDetails: 'સિલેબસ અને ફી જુઓ',
    testimonialsTitle: 'અમારા રાજકોટના વિદ્યાર્થીઓ શું કહે છે',
    enrollNow: 'હમણાં જ પૂછપરછ કરો',
    footerRights: 'બધા હકો અમારી પાસે રાખેલા છે. રાજકોટ, ગુજરાત માટે બનાવેલ.',
    contactTitle: 'એજ્યુટ્રેક સાથે સંપર્ક કરો',
    contactSubtitle: 'નીચે આપેલ ફોર્મ ભરો, અને અમારા કાઉન્સિલર્સ ૨૪ કલાકમાં તમારો સંપર્ક કરશે.',
    formName: 'પૂરું નામ',
    formPhone: 'મોબાઈલ નંબર (૧૦ આંકડાનો)',
    formEmail: 'ઈમેલ સરનામું (વૈકલ્પિક)',
    formCity: 'શહેર / વિસ્તાર',
    formCourse: 'કોર્સ પસંદ કરો',
    formMessage: 'તમારો સંદેશ',
    formSubmit: 'પૂછપરછ સબમિટ કરો',
    selectCourse: 'પ્રોગ્રામ પસંદ કરો...',
    submitSuccess: 'પૂછપરછ સફળતાપૂર્વક સબમિટ થઈ ગઈ છે! અમે ટૂંક સમયમાં ફોન કરીશું.',
    submitError: 'કંઈક ખોટું થયું. કૃપા કરીને ફરી પ્રયાસ કરો.',
    whyChooseUs: 'શા માટે એજ્યુટ્રેક પસંદ કરવું?',
    whyChooseUsSubtitle: 'અમે વિદ્યાર્થીઓને શૈક્ષણિક સફળતા મેળવવા માટે યોગ્ય વાતાવરણ, આધુનિક સંસાધનો અને અનુભવી શિક્ષકો પૂરા પાડીએ છીએ.',
    methodologyTitle: 'અમારી ૪-પગલાની શીખવાની પદ્ધતિ',
    methodologySubtitle: 'વ્યવસ્થિત અભ્યાસ પ્રક્રિયા દ્વારા અમે વિદ્યાર્થીઓના સપનાને કેવી રીતે સાકાર કરીએ છીએ.',
    faqTitle: 'વારંવાર પૂછાતા પ્રશ્નો',
    faqSubtitle: 'પ્રશ્નો છે? અમારી પાસે જવાબો છે. અમારી બેચ, સુવિધાઓ અને પ્રવેશ વિશે બધું જ જાણો.'
  },
  hi: {
    navHome: 'होम',
    navCourses: 'पाठ्यक्रम',
    navAbout: 'हमारे बारे में',
    navContact: 'संपर्क करें',
    navLogin: 'एडमिन लॉगिन',
    navDashboard: 'डैशबोर्ड',
    heroTitle: 'राजकोट का सबसे भरोसेमंद कोचिंग संस्थान',
    heroSubtitle: 'शीर्ष स्तरीय शिक्षकों और व्यक्तिगत मार्गदर्शन के साथ छात्रों को JEE, NEET, बोर्ड परीक्षाओं और स्पोकन इंग्लिश पास करने में सक्षम बनाना।',
    statsStudents: 'कुल छात्र',
    statsCourses: 'विशेष पाठ्यक्रम',
    statsYears: 'उत्कृष्टता के वर्ष',
    statsResults: 'चयन दर',
    featuredCourses: 'हमारे लोकप्रिय कार्यक्रम',
    viewDetails: 'सिलेबस और फीस देखें',
    testimonialsTitle: 'हमारे राजकोट के छात्र क्या कहते हैं',
    enrollNow: 'अभी पूछताछ करें',
    footerRights: 'सर्वाधिकार सुरक्षित। राजकोट, गुजरात के लिए निर्मित।',
    contactTitle: 'एज्यूट्रैक से संपर्क करें',
    contactSubtitle: 'नीचे दिया गया फॉर्म भरें, और हमारे सलाहकार २४ घंटे के भीतर आपसे संपर्क करेंगे.',
    formName: 'पूरा नाम',
    formPhone: 'फ़ोन नंबर (१० अंक)',
    formEmail: 'ईमेल पता (वैकल्पिक)',
    formCity: 'शहर / स्थान',
    formCourse: 'पाठ्यक्रम चुनें',
    formMessage: 'आपका संदेश',
    formSubmit: 'पूछताछ सबमिट करें',
    selectCourse: 'कार्यक्रम चुनें...',
    submitSuccess: 'पूछताछ सफलतापूर्वक जमा हो गई! हम जल्द ही आपसे संपर्क करेंगे।',
    submitError: 'कुछ गलत हो गया। कृपया पुन: प्रयास करें।',
    whyChooseUs: 'एज्यूट्रैक क्यों चुनें?',
    whyChooseUsSubtitle: 'हम छात्रों को शैक्षणिक सफलता दिलाने के लिए एक अनुकूल वातावरण, अत्याधुनिक संसाधन और अनुभवी शिक्षक प्रदान करते हैं।',
    methodologyTitle: 'हमारी ४-चरणीय शिक्षण पद्धति',
    methodologySubtitle: 'हम एक व्यवस्थित शैक्षणिक दृष्टिकोण के माध्यम से छात्रों की आकांक्षाओं को कैसे साकार करते हैं।',
    faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
    faqSubtitle: 'सवाल हैं? हमारे पास जवाब हैं। हमारे बैचों, सुविधाओं और प्रवेश के बारे में सब कुछ जानें।'
  }
}

interface LanguageContextProps {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: TranslationKeys) => string
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined)

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en')

  useEffect(() => {
    const savedLang = localStorage.getItem('edutrack_lang') as Language
    if (savedLang && (savedLang === 'en' || savedLang === 'gu' || savedLang === 'hi')) {
      setLanguageState(savedLang)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('edutrack_lang', lang)
  }

  const t = (key: TranslationKeys): string => {
    return translations[language][key] || translations['en'][key] || ''
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
