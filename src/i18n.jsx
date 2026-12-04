import React, { createContext, useContext, useState, useEffect } from 'react'

const LangContext = createContext()

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'en')
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    localStorage.setItem('lang', lang)
  }, [lang])
  return <LangContext.Provider value={{ lang, setLang, t: (k) => translations[lang]?.[k] ?? k }}>{children}</LangContext.Provider>
}

export function useLang() { return useContext(LangContext) }

const translations = {
  en: {
    nav_home: 'Home', nav_about: 'About', nav_skills: 'Skills', nav_projects: 'Projects',
    nav_experience: 'Experience', nav_education: 'Education', nav_achievements: 'Achievements',
    nav_contact: 'Contact', loading: 'INITIALIZING AY0UB WORLD...', welcome: 'Welcome to My World',
    name: 'AYOUB ATTAR', subtitle: 'Software Engineer & Full-Stack Developer',
    intro: 'I build practical software solutions, intelligent applications, and integrated systems that solve real-world problems. My experience combines software engineering with healthcare technology and automation.',
    press_start: 'PRESS START — Explore My Work', download_cv: 'Download CV',
    char_role: 'Software Engineer', char_level: 'Professional Level', char_exp: '5+ Years',
    char_edu: 'Licence in Software Engineering and Information Systems', char_loc: 'Morocco',
    main_quest: 'MAIN QUEST', main_quest_desc: 'Build impactful solutions and create value with technology.',
    obj1: 'Develop real-world applications.', obj2: 'Gain professional experience.',
    obj3: 'Master modern technologies.', obj4: 'Create meaningful technical solutions.',
  },
  ar: {
    nav_home: 'الرئيسية', nav_about: 'نبذة', nav_skills: 'المهارات', nav_projects: 'المشاريع',
    nav_experience: 'الخبرة', nav_education: 'التعليم', nav_achievements: 'الإنجازات',
    nav_contact: 'تواصل', loading: '...تهيئة عالم أيوب', welcome: 'مرحباً بك في عالمي',
    name: 'أيوب عطار', subtitle: 'مهندس برمجيات ومطور متكامل',
    intro: 'أبني حلولاً برمجية عملية وتطبيقات ذكية وأنظمة متكاملة تحل مشاكل واقعية. تجمع خبرتي بين هندسة البرمجيات وتكنولوجيا الصحة والأتمتة.',
    press_start: 'اضغط للبدء — استكشف أعمالي', download_cv: 'تحميل السيرة',
    char_role: 'مهندس برمجيات', char_level: 'المستوى المهني', char_exp: '5+ سنوات',
    char_edu: 'إجازة في هندسة البرمجيات ونظم المعلومات', char_loc: 'المغرب',
    main_quest: 'المهمة الرئيسية', main_quest_desc: 'بناء حلول مؤثرة وخلق قيمة عبر التكنولوجيا.',
    obj1: 'تطوير تطبيقات واقعية.', obj2: 'اكتساب خبرة مهنية.',
    obj3: 'إتقان التقنيات الحديثة.', obj4: 'خلق حلول تقنية ذات معنى.',
  },
}

export default translations