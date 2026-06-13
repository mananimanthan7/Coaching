'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'
import { useToast } from '@/context/ToastContext'
import {
  Users,
  BookOpen,
  Award,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Send,
  MessageSquare,
  ArrowRight,
  TrendingUp,
  Quote,
  Sparkles,
  Target,
  ShieldCheck,
  GraduationCap,
  CheckCircle2,
  ChevronDown
} from 'lucide-react'

interface Course {
  id: string
  title: string
  slug: string
  description: string
  duration: string
  fees: number
  category: string
}

interface LandingPageClientProps {
  initialCourses: Course[]
}

export default function LandingPageClient({ initialCourses }: LandingPageClientProps) {
  const { language, t } = useLanguage()
  const { showToast } = useToast()

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    courseId: '',
    city: 'Rajkot',
    message: ''
  })

  const [loading, setLoading] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const features = [
    {
      icon: <Users className="h-6 w-6" />,
      bg: 'bg-indigo-50',
      color: 'text-indigo-650',
      title: language === 'gu' ? 'અનુભવી ફેકલ્ટી' : language === 'hi' ? 'अनुभवी शिक्षक' : 'Experienced Faculty',
      description: language === 'gu' 
        ? '૧૦+ વર્ષનો કોચિંગ અનુભવ ધરાવતા રાજકોટના શ્રેષ્ઠ અને અનુભવી શિક્ષકો પાસેથી ભણો.' 
        : language === 'hi' 
        ? '१०+ वर्षों के कोचिंग अनुभव वाले राजकोट के सर्वश्रेष्ठ और अनुभवी शिक्षकों से सीखें।' 
        : 'Learn from top educators and industry veterans with over 10+ years of coaching experience.'
    },
    {
      icon: <GraduationCap className="h-6 w-6" />,
      bg: 'bg-emerald-50',
      color: 'text-emerald-650',
      title: language === 'gu' ? 'વ્યક્તિગત માર્ગદર્શન' : language === 'hi' ? 'व्यक्तिगत मार्गदर्शन' : 'Personalized Mentorship',
      description: language === 'gu'
        ? 'દરેક વિદ્યાર્થીને વ્યક્તિગત માર્ગદર્શન અને ખાસ ધ્યાન આપવા માટે નાની બેચ સાઈઝ.'
        : language === 'hi'
        ? 'प्रत्येक छात्र को व्यक्तिगत मार्गदर्शन और विशेष ध्यान देने के लिए छोटा बैच साइज।'
        : 'Small batch sizes to ensure one-on-one attention and customized guidance for every student.'
    },
    {
      icon: <Target className="h-6 w-6" />,
      bg: 'bg-amber-50',
      color: 'text-amber-650',
      title: language === 'gu' ? 'અદ્યતન ટેસ્ટ એનાલિટિક્સ' : language === 'hi' ? 'उन्नत टेस्ट एनालिटिक्स' : 'Advanced Test Analytics',
      description: language === 'gu'
        ? 'સાપ્તાહિક પ્રકરણ-વાર ટેસ્ટ અને વિગતવાર પ્રતિસાદ સાથે મોક પરીક્ષાઓ.'
        : language === 'hi'
        ? 'विस्तृत फीडबैक और प्रदर्शन ट्रैकिंग के साथ साप्ताहिक अध्याय-वार परीक्षण।'
        : 'Weekly chapter-wise tests and mock exams with detailed feedback and performance tracking.'
    },
    {
      icon: <Sparkles className="h-6 w-6" />,
      bg: 'bg-rose-50',
      color: 'text-rose-650',
      title: language === 'gu' ? 'આધુનિક સ્માર્ટ વર્ગો' : language === 'hi' ? 'आधुनिक स्मार्ट कक्षाएं' : 'Modern Smart Classrooms',
      description: language === 'gu'
        ? 'સ્માર્ટ ઇન્ટરેક્ટિવ ડિસ્પ્લે સિસ્ટમથી સજ્જ સંપૂર્ણ એર-કન્ડિશન્ડ આધુનિક વર્ગખંડો.'
        : language === 'hi'
        ? 'स्मार्ट इंटरेक्टिव डिस्प्ले सिस्टम से लैस पूर्ण वातानुकूलित आधुनिक कक्षाएं।'
        : 'Fully air-conditioned modern classrooms equipped with smart interactive display systems.'
    }
  ]

  const methodSteps = [
    {
      icon: <BookOpen className="h-6 w-6" />,
      title: language === 'gu' ? '૧. સંકલ્પના સ્પષ્ટતા' : language === 'hi' ? '१. संकल्पना स्पष्टता' : '1. Concept Clarification',
      description: language === 'gu'
        ? 'દ્રશ્ય સાધનો અને વાસ્તવિક ઉદાહરણોનો ઉપયોગ કરીને પાયાના સ્તરથી ઊંડાણપૂર્વક શિક્ષણ.'
        : language === 'hi'
        ? 'दृश्य साधनों और वास्तविक उदाहरणों का उपयोग करके बुनियादी स्तर से गहन शिक्षण।'
        : 'In-depth teaching of concepts from fundamental levels using visual aids and real-world examples.'
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: language === 'gu' ? '૨. સખત પ્રેક્ટિસ' : language === 'hi' ? '२. गहन अभ्यास' : '2. Rigorous Practice',
      description: language === 'gu'
        ? 'દૈનિક પ્રેક્ટિસ પ્રશ્નો (DPPs), ધોરણસરના પુસ્તકો અને પાછલા ૧૫ વર્ષના પેપર્સનું સોલ્યુશન.'
        : language === 'hi'
        ? 'दैनिक अभ्यास प्रश्न (DPP), मानक पुस्तकें और पिछले १५ वर्षों के पेपर का हल।'
        : 'Solving daily practice problems (DPPs), standard textbooks, and past 15 years exam papers.'
    },
    {
      icon: <CheckCircle2 className="h-6 w-6" />,
      title: language === 'gu' ? '૩. સાપ્તાહિક મૂલ્યાંકન' : language === 'hi' ? '३. साप्ताहिक मूल्यांकन' : '3. Weekly Assessment',
      description: language === 'gu'
        ? 'આત્મવિશ્વાસ અને સમય સંચાલન વધારવા માટે વાસ્તવિક પરીક્ષા જેવી જ સાપ્તાહિક ટેસ્ટ.'
        : language === 'hi'
        ? 'आत्मविश्वास और समय प्रबंधन बढ़ाने के लिए वास्तविक परीक्षा जैसा ही साप्ताहिक टेस्ट।'
        : 'Weekly tests simulating actual exam environments to build confidence and time management skills.'
    },
    {
      icon: <MessageSquare className="h-6 w-6" />,
      title: language === 'gu' ? '૪. શંકા નિવારણ' : language === 'hi' ? '४. संदेह निवारण' : '4. Doubt Clearance',
      description: language === 'gu'
        ? 'શંકા નિવારણ સત્રો જ્યાં વિદ્યાર્થીઓ સીધા જ શિક્ષકો પાસેથી પ્રશ્નોનું નિરાકરણ મેળવી શકે.'
        : language === 'hi'
        ? 'संदेह निवारण सत्र जहां छात्र सीधे शिक्षकों से आमने-सामने प्रश्न हल कर सकते हैं।'
        : 'Dedicated daily doubt hours where students get one-on-one support directly from the teachers.'
    }
  ]

  const faqs = [
    {
      q: language === 'gu' ? 'બેચનો સમય શું છે?' : language === 'hi' ? 'बैच का समय क्या है?' : 'What are the batch timings?',
      a: language === 'gu'
        ? 'અમે શાળાના કલાકોને અનુકૂળ કરવા સવારની બેચ (૭:૦૦ થી ૧૦:૦૦) અને સાંજની બેચ (૪:૦૦ થી ૭:૦૦) બંને ઓફર કરીએ છીએ.'
        : language === 'hi'
        ? 'हम स्कूल के समय को समायोजित करने के लिए सुबह के बैच (७:०० से १०:००) और शाम के बैच (४:०० से ७:००) दोनों प्रदान करते हैं।'
        : 'We offer both morning batches (7:00 AM - 10:00 AM) and evening batches (4:00 PM - 7:00 PM) to accommodate school hours.'
    },
    {
      q: language === 'gu' ? 'શું તમે ફ્રી ડેમો ક્લાસ ઓફર કરો છો?' : language === 'hi' ? 'क्या आप फ्री डेमो क्लास प्रदान करते हैं?' : 'Do you offer demo classes for new students?',
      a: language === 'gu'
        ? 'હા, અમે બધા અભ્યાસક્રમોમાં ૩ ફ્રી ડેમો લેક્ચર્સ ઓફર કરીએ છીએ જેથી વિદ્યાર્થીઓ પ્રવેશ લેતા પહેલા શિક્ષણ પદ્ધતિનો અનુભવ કરી શકે.'
        : language === 'hi'
        ? 'हाँ, हम सभी पाठ्यक्रमों में ३ मुफ्त डेमो व्याख्यान प्रदान करते हैं ताकि छात्र प्रवेश लेने से पहले शिक्षण पद्धति का अनुभव कर सकें।'
        : 'Yes, we offer 3 free demo lectures in all courses so students can experience the teaching methodology before enrolling.'
    },
    {
      q: language === 'gu' ? 'જો કોઈ વિદ્યાર્થી લેક્ચર ચૂકી જાય તો શું થાય?' : language === 'hi' ? 'यदि कोई छात्र व्याख्यान छोड़ देता है तो क्या होगा?' : 'What happens if a student misses a lecture?',
      a: language === 'gu'
        ? 'અમારા બધા લેક્ચર્સ રેકોર્ડ કરવામાં આવે છે, અને વિદ્યાર્થીઓ કોઈપણ મુશ્કેલી વિના ડિજિટલ પોર્ટલ દ્વારા ગમે ત્યારે રેકોર્ડિંગ્સ જોઈ શકે છે.'
        : language === 'hi'
        ? 'हमारे सभी व्याख्यान रिकॉर्ड किए जाते हैं, और छात्र डिजिटल पोर्टल के माध्यम से कभी भी रिकॉर्डिंग देख सकते हैं।'
        : 'All our lectures are recorded, and students can access the recordings on-demand in our digital portal to catch up.'
    },
    {
      q: language === 'gu' ? 'શું બોર્ડ સ્કોર્સના આધારે કોઈ સ્કોલરશીપનો વિકલ્પ છે?' : language === 'hi' ? 'क्या बोर्ड परीक्षा के अंकों के आधार पर छात्रवृत्ति का कोई विकल्प है?' : 'Is there any scholarship option based on school board scores?',
      a: language === 'gu'
        ? 'હા! બોર્ડની પરીક્ષામાં ૯૦% કે તેથી વધુ મેળવનાર વિદ્યાર્થીઓ માટે અમે કુલ ફી પર ૪૦% સુધીની સ્કોલરશીપ ઓફર કરીએ છીએ.'
        : language === 'hi'
        ? 'हाँ! बोर्ड परीक्षा में ९०% या उससे अधिक अंक प्राप्त करने वाले छात्रों के लिए हम कुल फीस पर ४०% तक की छात्रवृत्ति प्रदान करते हैं।'
        : 'Yes! We offer merit-based scholarships up to 40% discount on total fees for students who score 90% or above in board exams.'
    }
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name.trim()) {
      showToast('Name is required', 'error')
      return
    }

    // Indian phone validation (10 digits)
    const phoneRegex = /^[6-9]\d{9}$/
    if (!phoneRegex.test(formData.phone)) {
      showToast('Please enter a valid 10-digit Indian phone number', 'error')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        showToast(t('submitSuccess'), 'success')
        setFormData({
          name: '',
          phone: '',
          email: '',
          courseId: '',
          city: 'Rajkot',
          message: ''
        })
      } else {
        const err = await response.json()
        showToast(err.error || t('submitError'), 'error')
      }
    } catch (error) {
      showToast(t('submitError'), 'error')
    } finally {
      setLoading(false)
    }
  }

  // Format currency in Indian Rupees
  const formatINR = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const testimonials = [
    {
      name: 'Aarav Mehta',
      course: 'JEE Mains Aspirant',
      area: 'Kalawad Road, Rajkot',
      quote: 'The weekly mock tests and faculty support at EduTrack helped me crack JEE Main with a 99.4 percentile! Best decision of my life.',
      avatar: 'AM'
    },
    {
      name: 'Priya Patel',
      course: 'NEET Foundation',
      area: 'Yagnik Road, Rajkot',
      quote: 'The teachers are extremely patient. Their doubt-solving sessions make NEET prep a lot less stressful. The material is very high quality.',
      avatar: 'PP'
    },
    {
      name: 'Hardik Vaghela',
      course: 'Spoken English Student',
      area: 'Mavdi, Rajkot',
      quote: 'I had a massive fear of public speaking. The spoken English class at EduTrack completely changed my confidence level. Now I speak fluently.',
      avatar: 'HV'
    }
  ]

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-slate-900 to-slate-950 text-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Decorative background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35"></div>

        {/* Glow Effects */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-80 h-80 bg-orange-650/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent text-sm font-semibold tracking-wide uppercase">
              <TrendingUp className="h-4 w-4" />
              <span>Rajkot's Premier Institute</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-white">
              {t('heroTitle')}
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
              {t('heroSubtitle')}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#inquiry"
                className="bg-accent hover:bg-accent/90 text-white font-semibold px-6 py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center gap-2 text-base"
              >
                <span>{t('enrollNow')}</span>
                <ArrowRight className="h-5 w-5" />
              </a>
              <Link
                href="/courses"
                className="bg-slate-800 hover:bg-slate-700/80 border border-slate-700 text-white font-semibold px-6 py-3.5 rounded-xl transition-all flex items-center gap-2 text-base"
              >
                <span>Explore Courses</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 hidden lg:block">
            {/* Visual element representing a modern learning environment */}
            <div className="relative p-1 bg-gradient-to-tr from-accent to-orange-500 rounded-3xl shadow-2xl overflow-hidden">
              <div className="bg-slate-900/90 backdrop-blur-xl p-8 rounded-[22px] space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <span className="text-xs text-slate-500 font-mono">EduTrack_Live_Status</span>
                </div>
                <div className="space-y-4">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center gap-4">
                    <div className="p-2.5 bg-accent/15 rounded-lg text-accent">
                      <Users className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Current Admissions</div>
                      <div className="text-lg font-bold text-white">Batch Filling Fast!</div>
                    </div>
                  </div>
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center gap-4">
                    <div className="p-2.5 bg-emerald-500/15 rounded-lg text-emerald-400">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Scholarships</div>
                      <div className="text-lg font-bold text-white">Up to 40% Merit Discount</div>
                    </div>
                  </div>
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center gap-4">
                    <div className="p-2.5 bg-indigo-500/15 rounded-lg text-indigo-400">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Next Batches Start</div>
                      <div className="text-lg font-bold text-white">15th June, 2026</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
          <div className="flex flex-col items-center justify-center p-4">
            <span className="text-3xl sm:text-4xl font-extrabold text-primary font-sans">1,500+</span>
            <span className="mt-2 text-sm text-slate-500 font-medium text-center">{t('statsStudents')}</span>
          </div>
          <div className="flex flex-col items-center justify-center p-4 pt-8 lg:pt-4">
            <span className="text-3xl sm:text-4xl font-extrabold text-primary font-sans">5+ Programs</span>
            <span className="mt-2 text-sm text-slate-500 font-medium text-center">{t('statsCourses')}</span>
          </div>
          <div className="flex flex-col items-center justify-center p-4 pt-8 lg:pt-4">
            <span className="text-3xl sm:text-4xl font-extrabold text-primary font-sans">12+ Years</span>
            <span className="mt-2 text-sm text-slate-500 font-medium text-center">{t('statsYears')}</span>
          </div>
          <div className="flex flex-col items-center justify-center p-4 pt-8 lg:pt-4">
            <span className="text-3xl sm:text-4xl font-extrabold text-accent font-sans">95% Success</span>
            <span className="mt-2 text-sm text-slate-500 font-medium text-center">{t('statsResults')}</span>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary">{t('whyChooseUs')}</h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {t('whyChooseUsSubtitle')}
          </p>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feat, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 space-y-4 text-left">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${feat.bg} ${feat.color}`}>
                {feat.icon}
              </div>
              <h3 className="text-lg font-bold text-primary">{feat.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{feat.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
        <div className="space-y-3">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary">{t('featuredCourses')}</h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {initialCourses.slice(0, 3).map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl shadow-md border border-slate-100 hover:shadow-lg transition-all duration-300 flex flex-col text-left overflow-hidden group hover:-translate-y-1"
            >
              <div className="p-6 space-y-4 flex-grow">
                <div className="flex justify-between items-start">
                  <span className="bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                    {course.category}
                  </span>
                  <span className="text-sm font-semibold text-slate-500 flex items-center gap-1">
                    <Calendar className="h-4 w-4" /> {course.duration}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors">
                  {course.title}
                </h3>
                <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
                  {course.description}
                </p>
              </div>
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-450 uppercase font-semibold">Course Fee</div>
                  <div className="text-lg font-bold text-primary">{formatINR(course.fees)}</div>
                </div>
                <Link
                  href={`/courses/${course.slug}`}
                  className="bg-primary hover:bg-slate-800 text-white font-medium text-sm px-4 py-2.5 rounded-lg transition-colors flex items-center gap-1"
                >
                  <span>{t('viewDetails')}</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div>
          <Link
            href="/courses"
            className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-orange-600 transition-colors group"
          >
            <span>View All Our Batches & Courses</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="bg-slate-50 py-16 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary">{t('methodologyTitle')}</h2>
            <p className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              {t('methodologySubtitle')}
            </p>
            <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {methodSteps.map((step, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-md hover:shadow-lg transition-all duration-300 relative z-10 space-y-4 flex flex-col items-center text-center">
                <div className="absolute -top-3 left-6 bg-accent text-white font-bold px-3 py-0.5 rounded-full text-xs shadow-md">
                  Step 0{index + 1}
                </div>
                <div className="w-14 h-14 rounded-full flex items-center justify-center bg-primary/5 text-primary border-2 border-primary/10 mb-2">
                  {step.icon}
                </div>
                <h3 className="text-lg font-bold text-primary">{step.title}</h3>
                <p className="text-sm text-slate-605 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">{t('testimonialsTitle')}</h2>
            <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((test, index) => (
              <div
                key={index}
                className="bg-slate-950 p-8 rounded-2xl border border-slate-800 shadow-xl relative space-y-6 flex flex-col justify-between"
              >
                <div className="absolute top-6 right-8 text-slate-800">
                  <Quote className="h-10 w-10 fill-slate-800/10" />
                </div>
                <p className="text-slate-300 text-sm leading-relaxed italic z-10">
                  "{test.quote}"
                </p>
                <div className="flex items-center gap-4 pt-4 border-t border-slate-850">
                  <div className="w-10 h-10 rounded-full bg-accent text-white font-bold flex items-center justify-center text-sm shadow-md">
                    {test.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">{test.name}</h4>
                    <p className="text-xs text-slate-400">{test.course} • <span className="text-accent">{test.area}</span></p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary">{t('faqTitle')}</h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
            {t('faqSubtitle')}
          </p>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
        </div>

        <div className="space-y-4 text-left">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index
            return (
              <div key={index} className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                <button
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-primary hover:text-accent transition-colors gap-4 cursor-pointer"
                >
                  <span className="text-base sm:text-lg">{faq.q}</span>
                  <div className={`flex-shrink-0 p-1.5 rounded-lg bg-slate-50 text-slate-500 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-accent/10 text-accent' : ''}`}>
                    <ChevronDown className="h-5 w-5" />
                  </div>
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-40 border-t border-slate-100' : 'max-h-0'
                  }`}
                >
                  <p className="px-6 py-5 text-sm text-slate-600 leading-relaxed bg-slate-50/50">
                    {faq.a}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Inquiry CTA Section */}
      <section id="inquiry" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 sm:p-12 space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/5 rounded-tr-full pointer-events-none"></div>

          <div className="text-center space-y-3">
            <h2 className="font-serif text-3xl font-bold text-primary">{t('enrollNow')}</h2>
            <p className="text-slate-500 text-sm max-w-md mx-auto">
              Get free counseling from our senior teachers in Rajkot. Book your demo seat now.
            </p>
            <div className="w-12 h-1 bg-accent mx-auto rounded-full"></div>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
            {/* Name */}
            <div className="space-y-1 text-left">
              <label htmlFor="name" className="text-xs font-semibold text-slate-600 tracking-wider uppercase">
                {t('formName')} <span className="text-rose-500">*</span>
              </label>
              <input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter your full name"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
              />
            </div>

            {/* Phone */}
            <div className="space-y-1 text-left">
              <label htmlFor="phone" className="text-xs font-semibold text-slate-600 tracking-wider uppercase">
                {t('formPhone')} <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-slate-400 text-sm font-semibold">+91</span>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="90992 15815"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-14 pr-4 py-3 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1 text-left">
              <label htmlFor="email" className="text-xs font-semibold text-slate-600 tracking-wider uppercase">
                {t('formEmail')}
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="example@gmail.com"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
              />
            </div>

            {/* Course Select */}
            <div className="space-y-1 text-left">
              <label htmlFor="courseId" className="text-xs font-semibold text-slate-600 tracking-wider uppercase">
                {t('formCourse')}
              </label>
              <select
                id="courseId"
                value={formData.courseId}
                onChange={(e) => setFormData({ ...formData, courseId: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all appearance-none cursor-pointer"
              >
                <option value="">{t('selectCourse')}</option>
                {initialCourses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} ({c.category})
                  </option>
                ))}
              </select>
            </div>

            {/* City */}
            <div className="space-y-1 text-left">
              <label htmlFor="city" className="text-xs font-semibold text-slate-600 tracking-wider uppercase">
                {t('formCity')}
              </label>
              <input
                id="city"
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="Rajkot"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
              />
            </div>

            {/* Message */}
            <div className="space-y-1 text-left sm:col-span-2">
              <label htmlFor="message" className="text-xs font-semibold text-slate-600 tracking-wider uppercase">
                {t('formMessage')}
              </label>
              <textarea
                id="message"
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell us about your target year, doubts, or custom batch requirements..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="sm:col-span-2 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-accent hover:bg-accent/90 disabled:bg-accent/70 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg transition-all hover:shadow-xl transform active:scale-[0.98] flex items-center justify-center gap-2 text-base cursor-pointer"
              >
                {loading ? (
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    <span>{t('formSubmit')}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  )
}
