import React ,{ useState } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Languages, Book, Layout, MessageCircle } from 'lucide-react';

// 1. IMPORTING COMPONENTS
import Translator from './components/Translator'; 
import Glossary from './components/Glossary';
import PeerDiscussion from './components/PeerDiscussion';
import LandingPage from './components/LandingPage';
import InternalHeader from './components/InternalHeader';
import QuizForum from './components/QuizForum'; // Import the new one
import Visualizer from './components/Visualizer';


// 2. KEEP ONLY THE DASHBOARD PLACEHOLDER
// const Dashboard = () => (
//   <div className="p-10 max-w-6xl mx-auto">
//     <div className="mb-12">
//       <h1 className="text-5xl font-black text-blue-900 tracking-tight">Welcome to BhashaSetu</h1>
//       <p className="mt-4 text-xl text-gray-600 max-w-2xl">
//         Bridging the gap between <span className="text-blue-600 font-semibold">English technical terms</span> and <span className="text-blue-600 font-semibold">regional languages</span> for Bharat's future engineers.
//       </p>
//     </div>

//     <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//       {[
//         { title: 'AI Translator', desc: 'Convert complex lectures into your mother tongue.', icon: <Languages />, link: '/translator', color: 'bg-blue-600' },
//         { title: 'Smart Glossary', desc: 'Instant technical definitions with AI search.', icon: <Book />, link: '/glossary', color: 'bg-indigo-600' },
//         { title: 'Peer Forum', desc: 'Discuss doubts with fellow engineering students.', icon: <MessageCircle />, link: '/forum', color: 'bg-purple-600' }
//       ].map((item, i) => (
//         <Link key={i} to={item.link} className="group">
//           <div className="h-full p-8 bg-white rounded-3xl shadow-md border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
//             <div className={`${item.color} text-white w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
//               {item.icon}
//             </div>
//             <h3 className="text-2xl font-bold text-gray-800 mb-2">{item.title}</h3>
//             <p className="text-gray-500 leading-relaxed">{item.desc}</p>
//           </div>
//         </Link>
//       ))}
//     </div>
//   </div>
// );

const TRANSLATIONS = {
  en: {
    nav_home: "Home", nav_subjects: "Subjects", nav_dashboard: "Dashboard",
    nav_login: "Login", nav_start: "Start Learning Free",
    hero_badge: "🇮🇳 Made for Indian Students",
    hero_headline: "Learn Any Concept,\nIn Your Language",
    hero_sub: "Master tough college subjects with visual explanations, interactive simulations & AI-powered tutoring — in Kannada, Tamil, Telugu, Hindi & more.",
    hero_cta: "Start Learning Free", hero_cta2: "Watch Demo",
    hero_students: "50,000+ students", hero_subjects: "200+ subjects", hero_languages: "7 languages",
    section_how: "How EduBridge Works",
    step1_title: "Choose Your Language", step1_desc: "Pick Kannada, Tamil, Hindi or any of 7 regional languages",
    step2_title: "Select Your Subject", step2_desc: "Engineering, Commerce, Science — all courses covered",
    step3_title: "Learn Visually", step3_desc: "Animated diagrams, simulations & step-by-step breakdowns",
    step4_title: "Test & Earn XP", step4_desc: "Quizzes, flashcards & daily streaks to keep you motivated",
    section_subjects: "Popular Subjects",
    section_testimonials: "Students Love EduBridge",
    t1_text: "I finally understood Binary Trees after seeing the animation in Kannada. No English textbook ever made it this clear!", t1_name: "Priya S.", t1_college: "VTU Engineering, Bengaluru",
    t2_text: "The AI tutor explains in Tamil and gives exam-style answers. My marks improved from 55 to 82 in one semester.", t2_name: "Karthik R.", t2_college: "Anna University, Chennai",
    t3_text: "Study planner + daily streaks keep me consistent. It's like Duolingo but for college subjects!", t3_name: "Sneha P.", t3_college: "Nagpur University",
    cta_final: "Ready to Learn Smarter?",
    cta_final_sub: "Join 50,000+ students already learning in their mother tongue",
    cta_final_btn: "Create Free Account",
    dash_welcome: "Welcome back", dash_streak: "Day Streak 🔥",
    dash_xp: "XP Points", dash_lessons: "Lessons Done",
    dash_continue: "Continue Learning",
    dash_recommended: "Recommended For You",
    dash_progress: "Your Progress",
    concept_easy: "Simple Explanation", concept_inter: "College Level",
    concept_exam: "Exam Answer", concept_reallife: "Real-Life Example",
    concept_visual: "Visual Diagram", concept_keyterms: "Key Terms",
    concept_summary: "Summary Notes", concept_mistakes: "Common Mistakes",
    quiz_title: "Quick Quiz", quiz_score: "Your Score",
    quiz_next: "Next Question", quiz_submit: "Submit",
    ai_placeholder: "Ask anything in your language…",
    ai_send: "Send",
    footer_tagline: "Making quality education accessible in every Indian language.",
    login_title: "Welcome to EduBridge",
    login_sub: "Sign in to continue your learning journey",
    login_email: "Email address",
    login_pass: "Password",
    login_btn: "Sign In",
    login_google: "Continue with Google",
    login_new: "New here?", login_signup: "Create account",
    signup_title: "Join EduBridge",
    signup_name: "Full name",
    signup_email: "Email address",
    signup_pass: "Create password",
    signup_lang: "Preferred Language",
    signup_course: "Your Course / Branch",
    signup_btn: "Create Account",
    signup_have: "Already have an account?", signup_signin: "Sign in",
    lang_select: "Select Language",
  },
  kn: {
    nav_home: "ಮುಖಪುಟ", nav_subjects: "ವಿಷಯಗಳು", nav_dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    nav_login: "ಲಾಗಿನ್", nav_start: "ಉಚಿತವಾಗಿ ಕಲಿಯಿರಿ",
    hero_badge: "🇮🇳 ಭಾರತೀಯ ವಿದ್ಯಾರ್ಥಿಗಳಿಗಾಗಿ",
    hero_headline: "ಯಾವುದೇ ಪರಿಕಲ್ಪನೆ ಕಲಿಯಿರಿ,\nನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ",
    hero_sub: "ಕನ್ನಡ, ತಮಿಳು, ತೆಲುಗು, ಹಿಂದಿ ಮತ್ತು ಇತರ ಭಾಷೆಗಳಲ್ಲಿ ದೃಶ್ಯ ವಿವರಣೆಗಳು, ಸಿಮ್ಯುಲೇಶನ್‌ಗಳು ಮತ್ತು AI ಟ್ಯೂಟರಿಂಗ್‌ನೊಂದಿಗೆ ಕಷ್ಟಕರ ವಿಷಯಗಳನ್ನು ಮಾಸ್ಟರ್ ಮಾಡಿ.",
    hero_cta: "ಉಚಿತವಾಗಿ ಪ್ರಾರಂಭಿಸಿ", hero_cta2: "ಡೆಮೋ ನೋಡಿ",
    hero_students: "೫೦,೦೦೦+ ವಿದ್ಯಾರ್ಥಿಗಳು", hero_subjects: "೨೦೦+ ವಿಷಯಗಳು", hero_languages: "೭ ಭಾಷೆಗಳು",
    section_how: "EduBridge ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
    step1_title: "ನಿಮ್ಮ ಭಾಷೆ ಆಯ್ಕೆ ಮಾಡಿ", step1_desc: "ಕನ್ನಡ, ತಮಿಳು, ಹಿಂದಿ ಅಥವಾ ೭ ಪ್ರಾದೇಶಿಕ ಭಾಷೆಗಳಲ್ಲಿ ಒಂದನ್ನು ಆಯ್ಕೆ ಮಾಡಿ",
    step2_title: "ವಿಷಯ ಆಯ್ಕೆ ಮಾಡಿ", step2_desc: "ಇಂಜಿನಿಯರಿಂಗ್, ವಾಣಿಜ್ಯ, ವಿಜ್ಞಾನ — ಎಲ್ಲಾ ಕೋರ್ಸ್‌ಗಳು ಒಳಗೊಂಡಿದೆ",
    step3_title: "ದೃಶ್ಯರೂಪದಲ್ಲಿ ಕಲಿಯಿರಿ", step3_desc: "ಅನಿಮೇಟೆಡ್ ರೇಖಾಚಿತ್ರಗಳು, ಸಿಮ್ಯುಲೇಶನ್‌ಗಳು ಮತ್ತು ಹಂತ-ಹಂತದ ವಿಶ್ಲೇಷಣೆಗಳು",
    step4_title: "ಪರೀಕ್ಷಿಸಿ ಮತ್ತು XP ಗಳಿಸಿ", step4_desc: "ಕ್ವಿಜ್‌ಗಳು, ಫ್ಲ್ಯಾಶ್‌ಕಾರ್ಡ್‌ಗಳು ಮತ್ತು ಪ್ರತಿದಿನದ ಸ್ಟ್ರೀಕ್‌ಗಳು",
    section_subjects: "ಜನಪ್ರಿಯ ವಿಷಯಗಳು",
    section_testimonials: "ವಿದ್ಯಾರ್ಥಿಗಳು EduBridge ಅನ್ನು ಇಷ್ಟಪಡುತ್ತಾರೆ",
    t1_text: "ಅನಿಮೇಶನ್ ಮೂಲಕ ಕನ್ನಡದಲ್ಲಿ Binary Trees ಅನ್ನು ಅಂತಿಮವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಂಡೆ. ಯಾವುದೇ ಇಂಗ್ಲಿಷ್ ಪಠ್ಯಪುಸ್ತಕ ಇದನ್ನು ಇಷ್ಟು ಸ್ಪಷ್ಟವಾಗಿ ಮಾಡಿಲ್ಲ!", t1_name: "ಪ್ರಿಯಾ ಎಸ್.", t1_college: "VTU ಇಂಜಿನಿಯರಿಂಗ್, ಬೆಂಗಳೂರು",
    t2_text: "AI ಟ್ಯೂಟರ್ ತಮಿಳಿನಲ್ಲಿ ವಿವರಿಸುತ್ತದೆ ಮತ್ತು ಪರೀಕ್ಷಾ-ಶೈಲಿಯ ಉತ್ತರಗಳನ್ನು ನೀಡುತ್ತದೆ. ಒಂದು ಸೆಮಿಸ್ಟರ್‌ನಲ್ಲಿ ನನ್ನ ಅಂಕಗಳು 55 ರಿಂದ 82 ಕ್ಕೆ ಸುಧಾರಿಸಿದೆ.", t2_name: "ಕಾರ್ತಿಕ್ ಆರ್.", t2_college: "ಅಣ್ಣಾ ವಿಶ್ವವಿದ್ಯಾಲಯ, ಚೆನ್ನೈ",
    t3_text: "ಸ್ಟಡಿ ಪ್ಲ್ಯಾನರ್ + ಡೈಲಿ ಸ್ಟ್ರೀಕ್‌ಗಳು ನನ್ನನ್ನು ಸ್ಥಿರವಾಗಿರಿಸುತ್ತದೆ. ಇದು ಕಾಲೇಜ್ ವಿಷಯಗಳಿಗಾಗಿ Duolingo ಇದ್ದಂತಿದೆ!", t3_name: "ಸ್ನೇಹಾ ಪಿ.", t3_college: "ನಾಗಪುರ ವಿಶ್ವವಿದ್ಯಾಲಯ",
    cta_final: "ಸ್ಮಾರ್ಟ್ ಆಗಿ ಕಲಿಯಲು ಸಿದ್ಧರಿದ್ದೀರಾ?",
    cta_final_sub: "ಈಗಾಗಲೇ ಮಾತೃಭಾಷೆಯಲ್ಲಿ ಕಲಿಯುತ್ತಿರುವ ೫೦,೦೦೦+ ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ಸೇರಿ",
    cta_final_btn: "ಉಚಿತ ಖಾತೆ ರಚಿಸಿ",
    dash_welcome: "ಸ್ವಾಗತ", dash_streak: "ದಿನ ಸ್ಟ್ರೀಕ್ 🔥",
    dash_xp: "XP ಅಂಕಗಳು", dash_lessons: "ಪಾಠಗಳು ಮಾಡಿದ",
    dash_continue: "ಕಲಿಕೆ ಮುಂದುವರಿಸಿ",
    dash_recommended: "ನಿಮಗಾಗಿ ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ",
    dash_progress: "ನಿಮ್ಮ ಪ್ರಗತಿ",
    concept_easy: "ಸರಳ ವಿವರಣೆ", concept_inter: "ಕಾಲೇಜ್ ಮಟ್ಟ",
    concept_exam: "ಪರೀಕ್ಷಾ ಉತ್ತರ", concept_reallife: "ನಿಜ ಜೀವನದ ಉದಾಹರಣೆ",
    concept_visual: "ದೃಶ್ಯ ರೇಖಾಚಿತ್ರ", concept_keyterms: "ಪ್ರಮುಖ ಪದಗಳು",
    concept_summary: "ಸಾರಾಂಶ ಟಿಪ್ಪಣಿಗಳು", concept_mistakes: "ಸಾಮಾನ್ಯ ತಪ್ಪುಗಳು",
    quiz_title: "ತ್ವರಿತ ಕ್ವಿಜ್", quiz_score: "ನಿಮ್ಮ ಅಂಕ",
    quiz_next: "ಮುಂದಿನ ಪ್ರಶ್ನೆ", quiz_submit: "ಸಲ್ಲಿಸಿ",
    ai_placeholder: "ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಏನಾದರೂ ಕೇಳಿ…",
    ai_send: "ಕಳುಹಿಸಿ",
    footer_tagline: "ಪ್ರತಿ ಭಾರತೀಯ ಭಾಷೆಯಲ್ಲಿ ಗುಣಮಟ್ಟದ ಶಿಕ್ಷಣವನ್ನು ಲಭ್ಯವಾಗಿಸುವುದು.",
    login_title: "EduBridge ಗೆ ಸ್ವಾಗತ", login_sub: "ನಿಮ್ಮ ಕಲಿಕೆಯ ಪ್ರಯಾಣ ಮುಂದುವರಿಸಲು ಸೈನ್ ಇನ್ ಮಾಡಿ",
    login_email: "ಇಮೇಲ್ ವಿಳಾಸ", login_pass: "ಪಾಸ್‌ವರ್ಡ್", login_btn: "ಸೈನ್ ಇನ್",
    login_google: "Google ನೊಂದಿಗೆ ಮುಂದುವರಿಯಿರಿ",
    login_new: "ಹೊಸದಾಗಿ ಇಲ್ಲಿಗೆ ಬಂದಿದ್ದೀರಾ?", login_signup: "ಖಾತೆ ರಚಿಸಿ",
    signup_title: "EduBridge ಸೇರಿ", signup_name: "ಪೂರ್ಣ ಹೆಸರು",
    signup_email: "ಇಮೇಲ್ ವಿಳಾಸ", signup_pass: "ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ",
    signup_lang: "ಆದ್ಯತೆಯ ಭಾಷೆ", signup_course: "ನಿಮ್ಮ ಕೋರ್ಸ್ / ಶಾಖೆ",
    signup_btn: "ಖಾತೆ ರಚಿಸಿ", signup_have: "ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?", signup_signin: "ಸೈನ್ ಇನ್",
    lang_select: "ಭಾಷೆ ಆಯ್ಕೆ ಮಾಡಿ",
  },
  hi: {
    nav_home: "होम", nav_subjects: "विषय", nav_dashboard: "डैशबोर्ड",
    nav_login: "लॉगिन", nav_start: "मुफ़्त में शुरू करें",
    hero_badge: "🇮🇳 भारतीय छात्रों के लिए",
    hero_headline: "कोई भी Concept सीखें,\nअपनी भाषा में",
    hero_sub: "कन्नड़, तमिल, तेलुगु, हिंदी और अन्य भाषाओं में Visual Explanations, Simulations और AI Tutoring के साथ कठिन विषयों को Master करें।",
    hero_cta: "मुफ़्त में शुरू करें", hero_cta2: "Demo देखें",
    hero_students: "50,000+ छात्र", hero_subjects: "200+ विषय", hero_languages: "7 भाषाएँ",
    section_how: "EduBridge कैसे काम करता है",
    step1_title: "अपनी भाषा चुनें", step1_desc: "कन्नड़, तमिल, हिंदी या 7 क्षेत्रीय भाषाओं में से एक चुनें",
    step2_title: "विषय चुनें", step2_desc: "Engineering, Commerce, Science — सभी Courses शामिल हैं",
    step3_title: "Visual तरीके से सीखें", step3_desc: "Animated Diagrams, Simulations और Step-by-Step Breakdowns",
    step4_title: "Test करें और XP कमाएं", step4_desc: "Quizzes, Flashcards और Daily Streaks",
    section_subjects: "लोकप्रिय विषय",
    section_testimonials: "छात्र EduBridge को पसंद करते हैं",
    t1_text: "कन्नड़ में Animation देखकर Binary Trees आखिरकार समझ आया। किसी भी English Textbook ने इसे इतना स्पष्ट नहीं किया!", t1_name: "प्रिया एस.", t1_college: "VTU Engineering, बेंगलुरु",
    t2_text: "AI Tutor तमिल में समझाता है और Exam-style Answers देता है। एक Semester में मेरे Marks 55 से 82 हो गए।", t2_name: "कार्तिक आर.", t2_college: "Anna University, Chennai",
    t3_text: "Study Planner + Daily Streaks मुझे consistent रखती हैं। यह College Subjects के लिए Duolingo जैसा है!", t3_name: "स्नेहा पी.", t3_college: "Nagpur University",
    cta_final: "Smart तरीके से सीखने के लिए तैयार हैं?",
    cta_final_sub: "50,000+ छात्रों से जुड़ें जो पहले से अपनी मातृभाषा में सीख रहे हैं",
    cta_final_btn: "मुफ़्त Account बनाएं",
    dash_welcome: "वापस स्वागत है", dash_streak: "दिन की Streak 🔥",
    dash_xp: "XP Points", dash_lessons: "Lessons पूरे किए",
    dash_continue: "सीखना जारी रखें",
    dash_recommended: "आपके लिए Recommended",
    dash_progress: "आपकी Progress",
    concept_easy: "सरल Explanation", concept_inter: "College Level",
    concept_exam: "Exam Answer", concept_reallife: "Real-Life Example",
    concept_visual: "Visual Diagram", concept_keyterms: "Key Terms",
    concept_summary: "Summary Notes", concept_mistakes: "Common Mistakes",
    quiz_title: "Quick Quiz", quiz_score: "आपका Score",
    quiz_next: "अगला सवाल", quiz_submit: "Submit करें",
    ai_placeholder: "अपनी भाषा में कुछ भी पूछें…",
    ai_send: "भेजें",
    footer_tagline: "हर भारतीय भाषा में गुणवत्तापूर्ण शिक्षा उपलब्ध कराना।",
    login_title: "EduBridge में आपका स्वागत है", login_sub: "अपनी सीखने की यात्रा जारी रखने के लिए Sign In करें",
    login_email: "Email पता", login_pass: "Password", login_btn: "Sign In",
    login_google: "Google से जारी रखें",
    login_new: "नए हैं यहाँ?", login_signup: "Account बनाएं",
    signup_title: "EduBridge से जुड़ें", signup_name: "पूरा नाम",
    signup_email: "Email पता", signup_pass: "Password बनाएं",
    signup_lang: "पसंदीदा भाषा", signup_course: "आपका Course / Branch",
    signup_btn: "Account बनाएं", signup_have: "पहले से Account है?", signup_signin: "Sign In",
    lang_select: "भाषा चुनें",
  },
  ta: {
    nav_home: "முகப்பு", nav_subjects: "பாடங்கள்", nav_dashboard: "டாஷ்போர்டு",
    nav_login: "உள்நுழைவு", nav_start: "இலவசமாக தொடங்கு",
    hero_badge: "🇮🇳 இந்திய மாணவர்களுக்காக",
    hero_headline: "எந்த கருத்தையும் கற்கவும்,\nஉங்கள் மொழியில்",
    hero_sub: "கன்னடம், தமிழ், தெலுங்கு, இந்தி மற்றும் பிற மொழிகளில் காட்சி விளக்கங்கள், சிமுலேஷன்கள் மற்றும் AI டியூட்டரிங்கூடன் கடினமான பாடங்களை தேர்ச்சி பெறுங்கள்.",
    hero_cta: "இலவசமாக தொடங்கு", hero_cta2: "டெமோ பார்க்க",
    hero_students: "50,000+ மாணவர்கள்", hero_subjects: "200+ பாடங்கள்", hero_languages: "7 மொழிகள்",
    section_how: "EduBridge எப்படி செயல்படுகிறது",
    step1_title: "உங்கள் மொழியை தேர்ந்தெடுங்கள்", step1_desc: "கன்னடம், தமிழ், இந்தி அல்லது 7 பிராந்திய மொழிகளில் ஒன்றை தேர்ந்தெடுங்கள்",
    step2_title: "பாடத்தை தேர்ந்தெடுங்கள்", step2_desc: "பொறியியல், வணிகம், அறிவியல் — அனைத்து படிப்புகளும் உள்ளன",
    step3_title: "காட்சியாக கற்கவும்", step3_desc: "அனிமேஷன் வரைபடங்கள், சிமுலேஷன்கள் மற்றும் படி-படியாக விளக்கங்கள்",
    step4_title: "சோதனை செய்து XP சம்பாதியுங்கள்", step4_desc: "வினாடி வினாக்கள், ஃப்ளாஷ்கார்டுகள் மற்றும் தினசரி ஸ்ட்ரீக்குகள்",
    section_subjects: "பிரபலமான பாடங்கள்",
    section_testimonials: "மாணவர்கள் EduBridge-ஐ விரும்புகிறார்கள்",
    t1_text: "தமிழில் அனிமேஷன் பார்த்து Binary Trees இறுதியாக புரிந்தது. எந்த ஆங்கில புத்தகமும் இதை இவ்வளவு தெளிவாக செய்யவில்லை!", t1_name: "பிரியா எஸ்.", t1_college: "VTU பொறியியல், பெங்களூரு",
    t2_text: "AI Tutor தமிழில் விளக்குகிறது மற்றும் தேர்வு-ஸ்டைல் பதில்களை வழங்குகிறது. ஒரு செமஸ்டரில் என் மதிப்பெண்கள் 55 இலிருந்து 82 ஆக மேம்பட்டது.", t2_name: "கார்த்திக் ஆர்.", t2_college: "அண்ணா பல்கலைக்கழகம், சென்னை",
    t3_text: "Study Planner + Daily Streaks என்னை consistent ஆக வைத்திருக்கின்றன. கல்லூரி பாடங்களுக்கான Duolingo போல் உள்ளது!", t3_name: "ஸ்னேஹா பி.", t3_college: "நாக்பூர் பல்கலைக்கழகம்",
    cta_final: "ஸ்மார்ட்டாக கற்க தயாரா?",
    cta_final_sub: "50,000+ மாணவர்களுடன் சேருங்கள் ஏற்கனவே தாய்மொழியில் கற்கிறார்கள்",
    cta_final_btn: "இலவச கணக்கை உருவாக்கவும்",
    dash_welcome: "மீண்டும் வரவேற்கிறோம்", dash_streak: "நாள் ஸ்ட்ரீக் 🔥",
    dash_xp: "XP புள்ளிகள்", dash_lessons: "பாடங்கள் முடிந்தன",
    dash_continue: "கற்றலை தொடரவும்",
    dash_recommended: "உங்களுக்கு பரிந்துரைக்கப்பட்டது",
    dash_progress: "உங்கள் முன்னேற்றம்",
    concept_easy: "எளிய விளக்கம்", concept_inter: "கல்லூரி நிலை",
    concept_exam: "தேர்வு பதில்", concept_reallife: "உண்மை வாழ்க்கை உதாரணம்",
    concept_visual: "காட்சி வரைபடம்", concept_keyterms: "முக்கிய சொற்கள்",
    concept_summary: "சுருக்க குறிப்புகள்", concept_mistakes: "பொதுவான தவறுகள்",
    quiz_title: "விரைவு வினாடி வினா", quiz_score: "உங்கள் மதிப்பெண்",
    quiz_next: "அடுத்த கேள்வி", quiz_submit: "சமர்ப்பி",
    ai_placeholder: "உங்கள் மொழியில் எதையும் கேளுங்கள்…",
    ai_send: "அனுப்பு",
    footer_tagline: "ஒவ்வொரு இந்திய மொழியிலும் தரமான கல்வியை அணுகக்கூடியதாக்குவது.",
    login_title: "EduBridge-க்கு வரவேற்கிறோம்", login_sub: "உங்கள் கற்றல் பயணத்தை தொடர உள்நுழைக",
    login_email: "மின்னஞ்சல் முகவரி", login_pass: "கடவுச்சொல்", login_btn: "உள்நுழைக",
    login_google: "Google உடன் தொடரவும்",
    login_new: "புதியதாக வந்தீர்களா?", login_signup: "கணக்கை உருவாக்கு",
    signup_title: "EduBridge-ல் சேரவும்", signup_name: "முழு பெயர்",
    signup_email: "மின்னஞ்சல் முகவரி", signup_pass: "கடவுச்சொல் உருவாக்கு",
    signup_lang: "விருப்பமான மொழி", signup_course: "உங்கள் படிப்பு / பிரிவு",
    signup_btn: "கணக்கை உருவாக்கு", signup_have: "ஏற்கனவே கணக்கு உள்ளதா?", signup_signin: "உள்நுழைக",
    lang_select: "மொழியை தேர்ந்தெடுங்கள்",
  },
  te: {
    nav_home: "హోమ్", nav_subjects: "సబ్జెక్టులు", nav_dashboard: "డాష్‌బోర్డ్",
    nav_login: "లాగిన్", nav_start: "ఉచితంగా నేర్చుకోండి",
    hero_badge: "🇮🇳 భారతీయ విద్యార్థులకు",
    hero_headline: "ఏ అంశమైనా నేర్చుకోండి,\nమీ భాషలో",
    hero_sub: "కన్నడ, తమిళం, తెలుగు, హిందీ మరియు ఇతర భాషలలో విజువల్ వివరణలు, సిమ్యులేషన్లు మరియు AI ట్యూటరింగ్‌తో కష్టమైన సబ్జెక్టులను మాస్టర్ చేయండి.",
    hero_cta: "ఉచితంగా ప్రారంభించండి", hero_cta2: "డెమో చూడండి",
    hero_students: "50,000+ విద్యార్థులు", hero_subjects: "200+ సబ్జెక్టులు", hero_languages: "7 భాషలు",
    section_how: "EduBridge ఎలా పని చేస్తుంది",
    step1_title: "మీ భాష ఎంచుకోండి", step1_desc: "కన్నడ, తమిళం, హిందీ లేదా 7 ప్రాంతీయ భాషలలో ఒకదాన్ని ఎంచుకోండి",
    step2_title: "సబ్జెక్ట్ ఎంచుకోండి", step2_desc: "ఇంజినీరింగ్, కామర్స్, సైన్స్ — అన్ని కోర్సులు చేర్చబడ్డాయి",
    step3_title: "విజువల్‌గా నేర్చుకోండి", step3_desc: "యానిమేటెడ్ డయాగ్రమ్‌లు, సిమ్యులేషన్లు మరియు దశ-దశ విశ్లేషణలు",
    step4_title: "టెస్ట్ చేసి XP సంపాదించండి", step4_desc: "క్విజ్‌లు, ఫ్లాష్‌కార్డ్‌లు మరియు డెయిలీ స్ట్రీక్‌లు",
    section_subjects: "ప్రముఖ సబ్జెక్టులు",
    section_testimonials: "విద్యార్థులు EduBridge ను ఇష్టపడతారు",
    t1_text: "తెలుగులో యానిమేషన్ చూసి Binary Trees చివరకు అర్థమైంది. ఏ ఆంగ్ల పాఠ్యపుస్తకం ఇంత స్పష్టంగా చేయలేదు!", t1_name: "ప్రియా ఎస్.", t1_college: "VTU ఇంజినీరింగ్, బెంగళూరు",
    t2_text: "AI Tutor తెలుగులో వివరిస్తుంది మరియు పరీక్షా-స్టైల్ సమాధానాలు ఇస్తుంది. ఒక సెమిస్టర్‌లో నా మార్కులు 55 నుండి 82 కి మెరుగయ్యాయి.", t2_name: "కార్తిక్ ఆర్.", t2_college: "అన్నా విశ్వవిద్యాలయం, చెన్నై",
    t3_text: "Study Planner + Daily Streaks నన్ను నిలకడగా ఉంచుతాయి. ఇది కాలేజ్ సబ్జెక్టులకు Duolingo లాంటిది!", t3_name: "స్నేహ పి.", t3_college: "నాగ్‌పూర్ విశ్వవిద్యాలయం",
    cta_final: "స్మార్ట్‌గా నేర్చుకోవడానికి సిద్ధంగా ఉన్నారా?",
    cta_final_sub: "ఇప్పటికే మాతృభాషలో నేర్చుకుంటున్న 50,000+ విద్యార్థులతో చేరండి",
    cta_final_btn: "ఉచిత ఖాతా సృష్టించండి",
    dash_welcome: "తిరిగి స్వాగతం", dash_streak: "రోజు స్ట్రీక్ 🔥",
    dash_xp: "XP పాయింట్లు", dash_lessons: "పాఠాలు పూర్తయ్యాయి",
    dash_continue: "నేర్చుకోవడం కొనసాగించండి",
    dash_recommended: "మీకు సిఫార్సు చేయబడింది",
    dash_progress: "మీ పురోగతి",
    concept_easy: "సరళమైన వివరణ", concept_inter: "కాలేజ్ స్థాయి",
    concept_exam: "పరీక్షా సమాధానం", concept_reallife: "నిజ జీవిత ఉదాహరణ",
    concept_visual: "విజువల్ డయాగ్రమ్", concept_keyterms: "కీలక పదాలు",
    concept_summary: "సారాంశ నోట్స్", concept_mistakes: "సాధారణ తప్పులు",
    quiz_title: "త్వరిత క్విజ్", quiz_score: "మీ స్కోర్",
    quiz_next: "తదుపరి ప్రశ్న", quiz_submit: "సమర్పించు",
    ai_placeholder: "మీ భాషలో ఏదైనా అడగండి…",
    ai_send: "పంపు",
    footer_tagline: "ప్రతి భారతీయ భాషలో నాణ్యమైన విద్యను అందుబాటులో ఉంచడం.",
    login_title: "EduBridge కు స్వాగతం", login_sub: "మీ నేర్చుకునే ప్రయాణం కొనసాగించడానికి సైన్ ఇన్ చేయండి",
    login_email: "ఇమెయిల్ చిరునామా", login_pass: "పాస్‌వర్డ్", login_btn: "సైన్ ఇన్",
    login_google: "Google తో కొనసాగించండి",
    login_new: "కొత్తగా వచ్చారా?", login_signup: "ఖాతా సృష్టించండి",
    signup_title: "EduBridge లో చేరండి", signup_name: "పూర్తి పేరు",
    signup_email: "ఇమెయిల్ చిరునామా", signup_pass: "పాస్‌వర్డ్ సృష్టించండి",
    signup_lang: "ఇష్టమైన భాష", signup_course: "మీ కోర్స్ / బ్రాంచ్",
    signup_btn: "ఖాతా సృష్టించండి", signup_have: "ఇప్పటికే ఖాతా ఉందా?", signup_signin: "సైన్ ఇన్",
    lang_select: "భాష ఎంచుకోండి",
  },
  mr: {
    nav_home: "मुखपृष्ठ", nav_subjects: "विषय", nav_dashboard: "डॅशबोर्ड",
    nav_login: "लॉगिन", nav_start: "मोफत सुरू करा",
    hero_badge: "🇮🇳 भारतीय विद्यार्थ्यांसाठी",
    hero_headline: "कोणतीही संकल्पना शिका,\nआपल्या भाषेत",
    hero_sub: "कन्नड, तमिळ, तेलुगु, हिंदी आणि इतर भाषांमध्ये व्हिज्युअल स्पष्टीकरणे, सिम्युलेशन्स आणि AI ट्युटरिंगसह कठीण विषय मास्टर करा.",
    hero_cta: "मोफत सुरू करा", hero_cta2: "डेमो पाहा",
    hero_students: "50,000+ विद्यार्थी", hero_subjects: "200+ विषय", hero_languages: "7 भाषा",
    section_how: "EduBridge कसे काम करते",
    step1_title: "आपली भाषा निवडा", step1_desc: "कन्नड, तमिळ, हिंदी किंवा 7 प्रादेशिक भाषांपैकी एक निवडा",
    step2_title: "विषय निवडा", step2_desc: "Engineering, Commerce, Science — सर्व Courses समाविष्ट आहेत",
    step3_title: "व्हिज्युअली शिका", step3_desc: "Animated Diagrams, Simulations आणि Step-by-Step Breakdowns",
    step4_title: "Test करा आणि XP मिळवा", step4_desc: "Quizzes, Flashcards आणि Daily Streaks",
    section_subjects: "लोकप्रिय विषय",
    section_testimonials: "विद्यार्थ्यांना EduBridge आवडते",
    t1_text: "मराठीत Animation पाहून Binary Trees शेवटी समजले. कोणत्याही English Textbook ने हे इतके स्पष्ट केले नाही!", t1_name: "प्रिया एस.", t1_college: "VTU Engineering, बेंगळुरू",
    t2_text: "AI Tutor तमिळमध्ये समजावते आणि Exam-style Answers देते. एका Semester मध्ये माझे Marks 55 वरून 82 झाले.", t2_name: "कार्तिक आर.", t2_college: "Anna University, Chennai",
    t3_text: "Study Planner + Daily Streaks मला consistent ठेवतात. हे College Subjects साठी Duolingo सारखे आहे!", t3_name: "स्नेहा पी.", t3_college: "नागपूर विद्यापीठ",
    cta_final: "Smart पद्धतीने शिकण्यास तयार आहात?",
    cta_final_sub: "50,000+ विद्यार्थ्यांमध्ये सामील व्हा जे आधीच मातृभाषेत शिकत आहेत",
    cta_final_btn: "मोफत Account तयार करा",
    dash_welcome: "पुन्हा स्वागत आहे", dash_streak: "दिवस Streak 🔥",
    dash_xp: "XP Points", dash_lessons: "Lessons पूर्ण केले",
    dash_continue: "शिकणे सुरू ठेवा",
    dash_recommended: "तुमच्यासाठी Recommended",
    dash_progress: "तुमची Progress",
    concept_easy: "सोपे Explanation", concept_inter: "College Level",
    concept_exam: "Exam Answer", concept_reallife: "Real-Life Example",
    concept_visual: "Visual Diagram", concept_keyterms: "Key Terms",
    concept_summary: "Summary Notes", concept_mistakes: "Common Mistakes",
    quiz_title: "Quick Quiz", quiz_score: "तुमचा Score",
    quiz_next: "पुढील प्रश्न", quiz_submit: "Submit करा",
    ai_placeholder: "तुमच्या भाषेत काहीही विचारा…",
    ai_send: "पाठवा",
    footer_tagline: "प्रत्येक भारतीय भाषेत दर्जेदार शिक्षण उपलब्ध करून देणे.",
    login_title: "EduBridge मध्ये आपले स्वागत आहे", login_sub: "तुमचा शिकण्याचा प्रवास सुरू ठेवण्यासाठी Sign In करा",
    login_email: "Email पत्ता", login_pass: "Password", login_btn: "Sign In",
    login_google: "Google सह सुरू ठेवा",
    login_new: "नवीन आहात इथे?", login_signup: "Account तयार करा",
    signup_title: "EduBridge मध्ये सामील व्हा", signup_name: "पूर्ण नाव",
    signup_email: "Email पत्ता", signup_pass: "Password तयार करा",
    signup_lang: "पसंतीची भाषा", signup_course: "तुमचा Course / Branch",
    signup_btn: "Account तयार करा", signup_have: "आधीच Account आहे?", signup_signin: "Sign In",
    lang_select: "भाषा निवडा",
  },
  ml: {
    nav_home: "ഹോം", nav_subjects: "വിഷയങ്ങൾ", nav_dashboard: "ഡാഷ്‌ബോർഡ്",
    nav_login: "ലോഗിൻ", nav_start: "സൗജന്യമായി ആരംഭിക്കുക",
    hero_badge: "🇮🇳 ഭാരതീയ വിദ്യാർഥികൾക്കായി",
    hero_headline: "ഏത് ആശയവും പഠിക്കൂ,\nനിങ്ങളുടെ ഭാഷയിൽ",
    hero_sub: "കന്നഡ, തമിഴ്, തെലുങ്ക്, ഹിന്ദി, മറ്റ് ഭാഷകളിൽ ദൃശ്യ വിശദീകരണങ്ങൾ, സിമുലേഷനുകൾ, AI ട്യൂട്ടറിംഗ് വഴി കഠിനമായ വിഷയങ്ങൾ പഠിക്കൂ.",
    hero_cta: "സൗജന്യമായി ആരംഭിക്കൂ", hero_cta2: "ഡെമോ കാണൂ",
    hero_students: "50,000+ വിദ്യാർഥികൾ", hero_subjects: "200+ വിഷയങ്ങൾ", hero_languages: "7 ഭാഷകൾ",
    section_how: "EduBridge എങ്ങനെ പ്രവർത്തിക്കുന്നു",
    step1_title: "ഭാഷ തിരഞ്ഞെടുക്കൂ", step1_desc: "കന്നഡ, തമിഴ്, ഹിന്ദി അല്ലെങ്കിൽ 7 പ്രാദേശിക ഭാഷകളിൽ ഒന്ന് തിരഞ്ഞെടുക്കൂ",
    step2_title: "വിഷയം തിരഞ്ഞെടുക്കൂ", step2_desc: "Engineering, Commerce, Science — എല്ലാ കോഴ്‌സുകളും ഉൾപ്പെടുന്നു",
    step3_title: "ദൃശ്യമായി പഠിക്കൂ", step3_desc: "ആനിമേഷൻ ഡയഗ്രാമുകൾ, സിമുലേഷനുകൾ, ഘട്ടം-ഘട്ടം വിശദീകരണങ്ങൾ",
    step4_title: "ടെസ്റ്റ് ചെയ്ത് XP നേടൂ", step4_desc: "ക്വിസ്സുകൾ, ഫ്ലാഷ്‌കാർഡുകൾ, ഡെയ്‌ലി സ്ട്രീക്കുകൾ",
    section_subjects: "ജനപ്രിയ വിഷയങ്ങൾ",
    section_testimonials: "വിദ്യാർഥികൾ EduBridge ഇഷ്ടപ്പെടുന്നു",
    t1_text: "Malayalam-ൽ Animation കണ്ട് Binary Trees ഒടുവിൽ മനസ്സിലായി. ഒരു ഇംഗ്ലീഷ് പുസ്തകവും ഇത്ര വ്യക്തമാക്കിയിരുന്നില്ല!", t1_name: "പ്രിയ എസ്.", t1_college: "VTU Engineering, ബെംഗളൂരു",
    t2_text: "AI Tutor തമിഴിൽ വിശദീകരിക്കുന്നു, പരീക്ഷ-ശൈലി ഉത്തരങ്ങൾ നൽകുന്നു. ഒരു Semester-ൽ എന്റെ Marks 55-ൽ നിന്ന് 82 ആയി.", t2_name: "കാർത്തിക് ആർ.", t2_college: "Anna University, Chennai",
    t3_text: "Study Planner + Daily Streaks എന്നെ consistent ആക്കുന്നു. ഇത് College Subjects-നുള്ള Duolingo പോലെയാണ്!", t3_name: "സ്നേഹ പി.", t3_college: "Nagpur University",
    cta_final: "Smart ആയി പഠിക്കാൻ തയ്യാറാണോ?",
    cta_final_sub: "ഇതിനകം മാതൃഭാഷയിൽ പഠിക്കുന്ന 50,000+ വിദ്യാർഥികളോടൊപ്പം ചേരൂ",
    cta_final_btn: "സൗജന്യ Account ഉണ്ടാക്കൂ",
    dash_welcome: "തിരികെ സ്വാഗതം", dash_streak: "ദിവസ് Streak 🔥",
    dash_xp: "XP Points", dash_lessons: "Lessons പൂർത്തിയായി",
    dash_continue: "പഠനം തുടരൂ",
    dash_recommended: "നിങ്ങൾക്ക് ശുപാർശ ചെയ്തത്",
    dash_progress: "നിങ്ങളുടെ പുരോഗതി",
    concept_easy: "ലളിത വിശദീകരണം", concept_inter: "College Level",
    concept_exam: "Exam ഉത്തരം", concept_reallife: "Real-Life ഉദാഹരണം",
    concept_visual: "Visual Diagram", concept_keyterms: "Key Terms",
    concept_summary: "Summary Notes", concept_mistakes: "Common Mistakes",
    quiz_title: "Quick Quiz", quiz_score: "നിങ്ങളുടെ Score",
    quiz_next: "അടുത്ത ചോദ്യം", quiz_submit: "Submit",
    ai_placeholder: "നിങ്ങളുടെ ഭാഷയിൽ എന്തും ചോദിക്കൂ…",
    ai_send: "അയക്കൂ",
    footer_tagline: "ഓരോ ഭാരതീയ ഭാഷയിലും ഗുണമേന്മയുള്ള വിദ്യാഭ്യാസം ലഭ്യമാക്കുന്നു.",
    login_title: "EduBridge-ലേക്ക് സ്വാഗതം", login_sub: "നിങ്ങളുടെ പഠന യാത്ര തുടരാൻ Sign In ചെയ്യൂ",
    login_email: "Email വിലാസം", login_pass: "Password", login_btn: "Sign In",
    login_google: "Google-ൽ തുടരൂ",
    login_new: "പുതിയതാണോ ഇവിടെ?", login_signup: "Account ഉണ്ടാക്കൂ",
    signup_title: "EduBridge-ൽ ചേരൂ", signup_name: "പൂർണ്ണ പേര്",
    signup_email: "Email വിലാസം", signup_pass: "Password ഉണ്ടാക്കൂ",
    signup_lang: "ഇഷ്ടമുള്ള ഭാഷ", signup_course: "നിങ്ങളുടെ Course / Branch",
    signup_btn: "Account ഉണ്ടാക്കൂ", signup_have: "ഇതിനകം Account ഉണ്ടോ?", signup_signin: "Sign In",
    lang_select: "ഭാഷ തിരഞ്ഞെടുക്കൂ",
  },
};

const LANGUAGES = [
  { code: "kn", label: "ಕನ್ನಡ", flag: "🇮🇳", name: "Kannada" },
  { code: "ta", label: "தமிழ்", flag: "🇮🇳", name: "Tamil" },
  { code: "te", label: "తెలుగు", flag: "🇮🇳", name: "Telugu" },
  { code: "hi", label: "हिन्दी", flag: "🇮🇳", name: "Hindi" },
  { code: "mr", label: "मराठी", flag: "🇮🇳", name: "Marathi" },
  { code: "ml", label: "മലയാളം", flag: "🇮🇳", name: "Malayalam" },
  { code: "en", label: "English", flag: "🌐", name: "English" },
];

const SUBJECTS = [
  { id: 1, name: "Data Structures", icon: "🌳", color: "#10b981", progress: 68, chapters: 12 },
  { id: 2, name: "DBMS", icon: "🗄️", color: "#3b82f6", progress: 45, chapters: 10 },
  { id: 3, name: "Operating Systems", icon: "⚙️", color: "#f59e0b", progress: 30, chapters: 14 },
  { id: 4, name: "Computer Networks", icon: "🌐", color: "#8b5cf6", progress: 55, chapters: 11 },
  { id: 5, name: "AI / ML", icon: "🤖", color: "#ec4899", progress: 20, chapters: 16 },
  { id: 6, name: "Mathematics", icon: "📐", color: "#14b8a6", progress: 72, chapters: 9 },
  { id: 7, name: "Physics", icon: "⚛️", color: "#f97316", progress: 40, chapters: 13 },
  { id: 8, name: "Economics", icon: "📈", color: "#06b6d4", progress: 60, chapters: 8 },
];

function App() {
  const [view, setView] = useState('landing'); 
  const [lang, setLang] = useState('en');

  const t = (key) => (TRANSLATIONS[lang] || TRANSLATIONS["en"])[key] || key;

  if (view === 'landing') {
    return (
      <LandingPage 
        setView={setView} 
        lang={lang} 
        setLang={setLang} 
        t={t} 
        languages={LANGUAGES} 
      />
    );
  }

  return (
    <Router>
      <div className="flex h-screen bg-gray-100">
        {/* SIDEBAR - Keep as is */}
        {/* <aside className="w-64 bg-blue-900 text-white p-6 space-y-8 shadow-xl">
          <h2 className="text-3xl font-extrabold tracking-tighter text-blue-200 italic">BhashaSetu</h2>
          <nav className="flex flex-col space-y-6">
            <Link to="/" className="flex items-center gap-3 text-lg font-medium hover:text-blue-300">
              <Languages size={24}/> AI Translator
            </Link>
            <Link to="/glossary" className="flex items-center gap-3 text-lg font-medium hover:text-blue-300">
              <Book size={24}/> Smart Glossary
            </Link>
            <Link to="/forum" className="flex items-center gap-3 text-lg font-medium hover:text-blue-300">
              <MessageCircle size={24}/> Peer Discussion
            </Link>
          </nav>
        
          <button onClick={() => setView('landing')} className="mt-10 btn btn-sm btn-outline-light w-100">
            ← Back to Home
          </button>
        </aside> */}

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 overflow-y-auto bg-white">
          <Routes>
            {/* Setting Translator as the default "/" page */}
            <Route path="/" element={<Translator setView={setView} />} /> 
            <Route path="/translator" element={<Translator setView={setView} />} />
            <Route path="/glossary" element={<Glossary setView={setView} />} />
            <Route path="/forum" element={<PeerDiscussion setView={setView} />} />
            <Route path="/translator" element={<Translator setView={setView} />} />
            <Route path="/glossary" element={<Glossary setView={setView} />} />
            <Route path="/quiz" element={<QuizForum setView={setView} />} />
            <Route path="/simulation" element={<Visualizer setView={setView} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
export default App;


// import React, { useState } from 'react';
// import axios from 'axios';

// function App() {
//   const [text, setText] = useState('');
//   const [targetLang, setTargetLang] = useState('Hindi'); // Default language
//   const [result, setResult] = useState('');
//   const [loading, setLoading] = useState(false);

//   const languages = ["Hindi", "Kannada", "Telugu", "Tamil", "English"];

//   const handleTranslate = async () => {
//     if (!text.trim()) return alert("Please enter some text");
//     setLoading(true);
//     try {
//       const { data } = await axios.post('http://localhost:5000/api/translate', {
//         text,
//         targetLang
//       });
//       setResult(data.translatedText);
//     } catch (err) {
//       alert("Error translating. Check if your backend is running!");
//     }
//     setLoading(false);
//   };

//   return (
//     <div style={{ padding: '40px', fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto' }}>
//       <h1 style={{ textAlign: 'center' }}>Engineering Translator ⚙️</h1>
      
//       <div style={{ marginBottom: '15px' }}>
//         <label><b>Select Target Language: </b></label>
//         <select 
//           value={targetLang} 
//           onChange={(e) => setTargetLang(e.target.value)}
//           style={{ padding: '5px', borderRadius: '5px', marginLeft: '10px' }}
//         >
//           {languages.map(lang => <option key={lang} value={lang}>{lang}</option>)}
//         </select>
//       </div>

//       <textarea 
//         rows="6" 
//         style={{ width: '100%', padding: '10px', fontSize: '16px', borderRadius: '8px', border: '1px solid #ccc' }}
//         placeholder="Enter technical text (English or Local Language)..."
//         onChange={(e) => setText(e.target.value)}
//       />

//       <button 
//         onClick={handleTranslate} 
//         disabled={loading}
//         style={{ 
//           width: '100%', marginTop: '10px', padding: '12px', 
//           backgroundColor: '#007bff', color: 'white', border: 'none', 
//           borderRadius: '8px', cursor: 'pointer', fontSize: '16px' 
//         }}
//       >
//         {loading ? 'Translating Technical Specs...' : `Translate to ${targetLang}`}
//       </button>

//       {result && (
//         <div style={{ marginTop: '20px', background: '#e9ecef', padding: '20px', borderRadius: '8px', borderLeft: '5px solid #007bff' }}>
//           <h3 style={{ marginTop: 0 }}>Result for Engineering Student:</h3>
//           <p style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>{result}</p>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;