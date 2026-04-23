import React, { useState } from 'react';
import { BookOpen, Trophy, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';
import InternalHeader from './InternalHeader';

// 1. TRANSLATION SCRIPTS
const QUIZ_TRANSLATIONS = {
    en: {
        score: "Your Score",
        next: "Next Question",
        finish: "Finish Quiz",
        correct: "Correct!",
        wrong: "Incorrect",
        restart: "Restart Quiz",
        select_sub: "Select Subject"
    },
    kn: {
        score: "ನಿಮ್ಮ ಅಂಕಗಳು",
        next: "ಮುಂದಿನ ಪ್ರಶ್ನೆ",
        finish: "ರಸಪ್ರಶ್ನೆ ಮುಗಿಸಿ",
        correct: "ಸರಿಯಾಗಿದೆ!",
        wrong: "ತಪ್ಪು",
        restart: "ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ",
        select_sub: "ವಿಷಯವನ್ನು ಆರಿಸಿ"
    },
    hi: {
        score: "आपका स्कोर",
        next: "अगला प्रश्न",
        finish: "क्विज़ समाप्त करें",
        correct: "सही!",
        wrong: "गलत",
        restart: "पुನः प्रारंभ करें",
        select_sub: "विषय चुनें"
    }
};

const QUIZ_DATA = {
    thermo: {
        en: [
            {
                q: "Which law of thermodynamics states that energy cannot be created or destroyed, only transformed?",
                options: ["Zeroth Law", "First Law", "Second Law", "Third Law"],
                ans: 1,
                explanation: "It is essentially the law of conservation of energy."
            },
            {
                q: "In a P-V diagram, what does the area under the curve represent for a reversible process?",
                options: ["Entropy", "Internal Energy", "Work Done", "Temperature"],
                ans: 2,
                explanation: "The integral $\int P \, dV$ calculates the work transferred."
            },
            {
                q: "What is the efficiency of a Carnot engine operating between 600 K and 300 K?",
                options: ["25%", "50%", "75%", "100%"],
                ans: 1,
                explanation: "Efficiency = $1 - (300/600) = 0.5$ or 50%."
            }
        ],
        kn: [
            {
                q: "ಶಕ್ತಿಯನ್ನು ಸೃಷ್ಟಿಸಲು ಅಥವಾ ನಾಶಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ, ಕೇವಲ ರೂಪಾಂತರಿಸಬಹುದು ಎಂದು ಉಷ್ಣಬಲ ವಿಜ್ಞಾನದ ಯಾವ ನಿಯಮ ಹೇಳುತ್ತದೆ?",
                options: ["ಶೂನ್ಯ ನಿಯಮ", "ಮೊದಲ ನಿಯಮ", "ಎರಡನೇ ನಿಯಮ", "ಮೂರನೇ ನಿಯಮ"],
                ans: 1,
                explanation: "ಇದು ಮೂಲಭೂತವಾಗಿ ಶಕ್ತಿ ಸಂರಕ್ಷಣಾ ನಿಯಮವಾಗಿದೆ."
            },
            {
                q: "P-V ರೇಖಾಚಿತ್ರದಲ್ಲಿ, ಹಿಂತಿರುಗಿಸಬಹುದಾದ ಪ್ರಕ್ರಿಯೆಯ ವಕ್ರರೇಖೆಯ ಕೆಳಗಿನ ಪ್ರದೇಶವು ಏನನ್ನು ಪ್ರತಿನಿಧಿಸುತ್ತದೆ?",
                options: ["ಎಂಟ್ರೋಪಿ", "ಆಂತರಿಕ ಶಕ್ತಿ", "ಕೆಲಸ (Work Done)", "ತಾಪಮಾನ"],
                ans: 2,
                explanation: "ಇದು ವರ್ಗಾಯಿಸಲಾದ ಕೆಲಸವನ್ನು ಲೆಕ್ಕಾಚಾರ ಮಾಡುತ್ತದೆ."
            }
        ]
    },
    dsa: {
        en: [
            {
                q: "Which data structure follows the Last-In, First-Out (LIFO) principle?",
                options: ["Queue", "Linked List", "Stack", "Binary Tree"],
                ans: 2,
                explanation: "Think of a stack of plates; the last one you put on top is the first one you take off."
            },
            {
                q: "What is the time complexity to access an element in an array if you know the index?",
                options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"],
                ans: 0,
                explanation: "Arrays provide 'random access', allowing direct jumps to memory locations."
            },
            {
                q: "In a Singly Linked List, what does the 'next' pointer of the last node point to?",
                options: ["The head node", "Itself", "NULL", "The middle node"],
                ans: 2,
                explanation: "NULL indicates the end of the list."
            },
            {
                q: "Which graph traversal algorithm uses a Queue to visit nodes level by level?",
                options: ["DFS", "BFS", "Dijkstra’s", "Kruskal’s"],
                ans: 1,
                explanation: "BFS explores all neighbors at the present depth before moving to the next level."
            }
        ],
        kn: [
            {
                q: "ಯಾವ ಡೇಟಾ ಸ್ಟ್ರಕ್ಚರ್ Last-In, First-Out (LIFO) ತತ್ವವನ್ನು ಅನುಸರಿಸುತ್ತದೆ?",
                options: ["Queue", "Linked List", "Stack", "Binary Tree"],
                ans: 2,
                explanation: "ಪ್ಲೇಟ್‌ಗಳ ಜೋಡಣೆಯಂತೆ; ಕೊನೆಯದಾಗಿ ಇಟ್ಟಿದ್ದನ್ನು ಮೊದಲು ತೆಗೆಯಲಾಗುತ್ತದೆ."
            },
            {
                q: "ಅರೇನಲ್ಲಿ ಇಂಡೆಕ್ಸ್ ತಿಳಿದಿದ್ದರೆ ಎಲಿಮೆಂಟ್ ಪಡೆಯಲು ಎಷ್ಟು ಸಮಯ ಬೇಕಾಗುತ್ತದೆ (Time Complexity)?",
                options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"],
                ans: 0,
                explanation: "ಅರೇಗಳು 'Random Access' ನೀಡುತ್ತವೆ, ಆದ್ದರಿಂದ ಇಂಡೆಕ್ಸ್ ಬಳಸಿ ತಕ್ಷಣ ಪಡೆಯಬಹುದು."
            }
        ]
    },
    med: {
        en: [
            {
                q: "What does an Electrocardiogram (ECG/EKG) primarily measure?",
                options: ["Brain activity", "Heart electrical activity", "Muscle strength", "Oxygen levels"],
                ans: 1,
                explanation: "It records the depolarization and repolarization of the heart muscle."
            },
            {
                q: "In Pulse Oximetry, what determines oxygen saturation ($SpO_2$)?",
                options: ["Skin resistance", "Light absorption of hemoglobin", "Blood pH", "Ultrasonic reflection"],
                ans: 1,
                explanation: "Oxygenated and deoxygenated hemoglobin absorb red and infrared light differently."
            },
            {
                q: "What is the typical amplitude range of an EEG signal?",
                options: ["10 - 100 mV", "1 - 10 V", "10 - 100 $\\mu$V", "1 - 5 A"],
                ans: 2,
                explanation: "Brain waves are extremely weak and require high-gain amplifiers."
            }
        ],
        kn: [
            {
                q: "ಎಲೆಕ್ಟ್ರೋಕಾರ್ಡಿಯೋಗ್ರಾಮ್ (ECG) ಪ್ರಾಥಮಿಕವಾಗಿ ಏನನ್ನು ಅಳೆಯುತ್ತದೆ?",
                options: ["ಮೆದುಳಿನ ಚಟುವಟಿಕೆ", "ಹೃದಯದ ವಿದ್ಯುತ್ ಚಟುವಟಿಕೆ", "ಸ್ನಾಯುವಿನ ಬಲ", "ಆಮ್ಲಜನಕದ ಮಟ್ಟ"],
                ans: 1,
                explanation: "ಇದು ಹೃದಯ ಸ್ನಾಯುವಿನ ವಿದ್ಯುತ್ ಸಂಕೇತಗಳನ್ನು ದಾಖಲಿಸುತ್ತದೆ."
            },
            {
                q: "ಪಲ್ಸ್ ಆಕ್ಸಿಮೆಟ್ರಿಯಲ್ಲಿ, ಆಮ್ಲಜನಕದ ಸ್ಯಾಚುರೇಶನ್ ($SpO_2$) ಅನ್ನು ಹೇಗೆ ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ?",
                options: ["ಚರ್ಮದ ಪ್ರತಿರೋಧ", "ಹಿಮೋಗ್ಲೋಬಿನ್‌ನ ಬೆಳಕಿನ ಹೀರಿಕೊಳ್ಳುವಿಕೆ", "ರಕ್ತದ pH ಮಟ್ಟ", "ಅಲ್ಟ್ರಾಸಾನಿಕ್ ಪ್ರತಿಫಲನ"],
                ans: 1,
                explanation: "ಆಮ್ಲಜನಕಯುಕ್ತ ಮತ್ತು ಆಮ್ಲಜನಕವಿಲ್ಲದ ಹಿಮೋಗ್ಲೋಬಿನ್ ಬೆಳಕನ್ನು ವಿಭಿನ್ನವಾಗಿ ಹೀರಿಕೊಳ್ಳುತ್ತವೆ."
            }
        ]
    },

    // NEW SUBJECT: MICROCONTROLLERS
    mcu: {
        en: [
            {
                q: "Which architecture stores both data and instructions in the same memory space?",
                options: ["Harvard Architecture", "Von Neumann Architecture", "RISC", "CISC"],
                ans: 1,
                explanation: "Von Neumann uses a single bus for both, whereas Harvard separates them."
            },
            {
                q: "Which communication protocol uses only two wires (SDA and SCL)?",
                options: ["SPI", "UART", "I$^2$C", "USB"],
                ans: 2,
                explanation: "I$^2$C is a two-wire serial protocol for connecting multiple chips."
            },
            {
                q: "What is the function of a Watchdog Timer (WDT)?",
                options: ["Keep real-time clock", "Reset system if software hangs", "Measure clock speed", "Control LED brightness"],
                ans: 1,
                explanation: "If the program gets stuck, the WDT expires and forces a system reset."
            }
        ],
        kn: [
            {
                q: "ಡೇಟಾ ಮತ್ತು ಸೂಚನೆಗಳನ್ನು ಒಂದೇ ಮೆಮೊರಿ ಜಾಗದಲ್ಲಿ ಶೇಖರಿಸುವ ಆರ್ಕಿಟೆಕ್ಚರ್ ಯಾವುದು?",
                options: ["ಹಾರ್ವರ್ಡ್ ಆರ್ಕಿಟೆಕ್ಚರ್", "ವಾನ್ ನ್ಯೂಮನ್ ಆರ್ಕಿಟೆಕ್ಚರ್", "RISC", "CISC"],
                ans: 1,
                explanation: "ವಾನ್ ನ್ಯೂಮನ್ ಒಂದೇ ಬಸ್ ಅನ್ನು ಬಳಸುತ್ತದೆ."
            },
            {
                q: "ಕೇವಲ ಎರಡು ವೈರ್‌ಗಳನ್ನು (SDA ಮತ್ತು SCL) ಬಳಸುವ ಕಮ್ಯುನಿಕೇಶನ್ ಪ್ರೋಟೋಕಾಲ್ ಯಾವುದು?",
                options: ["SPI", "UART", "I$^2$C", "USB"],
                ans: 2,
                explanation: "I$^2$C ಎನ್ನುವುದು ಸೆನ್ಸರ್‌ಗಳನ್ನು ಸಂಪರ್ಕಿಸಲು ಬಳಸುವ ಪ್ರೋಟೋಕಾಲ್ ಆಗಿದೆ."
            }
        ]
    }
};
const QuizForum = ({ setView }) => {
    const [selectedSubject, setSelectedSubject] = useState(null);
    const [currentStep, setCurrentStep] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [quizLang, setQuizLang] = useState('en');
    const [selectedOption, setSelectedOption] = useState(null);

    // Helper for general UI translations
    const t = (key) => QUIZ_TRANSLATIONS[quizLang][key] || QUIZ_TRANSLATIONS['en'][key];

    /** * DYNAMIC FETCHING LOGIC:
     * 1. Go into QUIZ_DATA
     * 2. Find the object for 'thermo' or 'dsa' (selectedSubject)
     * 3. Find the array for 'en' or 'kn' (quizLang)
     */
    const subjectData = QUIZ_DATA[selectedSubject] || {};
    const questions = subjectData[quizLang] || subjectData['en'] || [];

    const handleAnswer = (index) => {
        if (selectedOption !== null) return;
        setSelectedOption(index);
        if (index === questions[currentStep].ans) {
            setScore(score + 1);
        }
    };

    const nextQuestion = () => {
        if (currentStep + 1 < questions.length) {
            setCurrentStep(currentStep + 1);
            setSelectedOption(null);
        } else {
            setShowResult(true);
        }
    };

    // SUBJECT SELECTION VIEW
    if (!selectedSubject) {
        return (
            <div className="container py-5">
                <InternalHeader title="Quiz Forum" icon={<Trophy size={30} />} setView={setView} />
                <div className="row justify-content-center g-4 mt-4">
                    {/* THERMODYNAMICS CARD */}
                    <div className="col-md-5">
                        <div
                            className="card border-0 shadow-sm rounded-4 p-4 text-center hover-card"
                            style={{ cursor: 'pointer' }}
                            onClick={() => setSelectedSubject('thermo')}
                        >
                            <div className="display-4 mb-3">🔥</div>
                            <h3 className="fw-bold">Thermodynamics</h3>
                            <p className="text-muted small">Laws of energy and heat transfer.</p>
                            <button className="btn btn-primary rounded-pill mt-2">Start Quiz</button>
                        </div>
                    </div>

                    {/* DATA STRUCTURES CARD */}
                    <div className="col-md-5">
                        <div
                            className="card border-0 shadow-sm rounded-4 p-4 text-center hover-card"
                            style={{ cursor: 'pointer' }}
                            onClick={() => setSelectedSubject('dsa')}
                        >
                            <div className="display-4 mb-3">🌳</div>
                            <h3 className="fw-bold">Data Structures</h3>
                            <p className="text-muted small">Stacks, Queues, and Algorithms.</p>
                            <button className="btn btn-primary rounded-pill mt-2">Start Quiz</button>
                        </div>
                    </div>
                    {/* MEDICAL ELECTRONICS CARD */}
                    <div className="col-md-5">
                        <div
                            className="card border-0 shadow-sm rounded-4 p-4 text-center hover-card"
                            style={{ cursor: 'pointer' }}
                            onClick={() => setSelectedSubject('med')}
                        >
                            <div className="display-4 mb-3">🏥</div>
                            <h3 className="fw-bold">Medical Electronics</h3>
                            <p className="text-muted small">ECG, Imaging, and Bio-sensors.</p>
                            <button className="btn btn-primary rounded-pill mt-2">Start Quiz</button>
                        </div>
                    </div>

                    {/* MICROCONTROLLERS CARD */}
                    <div className="col-md-5">
                        <div
                            className="card border-0 shadow-sm rounded-4 p-4 text-center hover-card"
                            style={{ cursor: 'pointer' }}
                            onClick={() => setSelectedSubject('mcu')}
                        >
                            <div className="display-4 mb-3">🤖</div>
                            <h3 className="fw-bold">Microcontrollers</h3>
                            <p className="text-muted small">Architecture, I/O, and Timers.</p>
                            <button className="btn btn-primary rounded-pill mt-2">Start Quiz</button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // QUIZ VIEW (Remains same, but now 'questions' is dynamic)
    return (
        <div className="container py-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <button
                    onClick={() => {
                        setSelectedSubject(null);
                        setCurrentStep(0);
                        setScore(0);
                        setShowResult(false);
                        setSelectedOption(null);
                    }}
                    className="btn btn-light rounded-pill px-3"
                >
                    ← {t('select_sub')}
                </button>
                <select className="form-select w-auto rounded-pill shadow-sm" value={quizLang} onChange={(e) => setQuizLang(e.target.value)}>
                    <option value="en">English</option>
                    <option value="kn">ಕನ್ನಡ</option>
                    <option value="hi">हिन्दी</option>
                </select>
            </div>

            <div className="row justify-content-center">
                <div className="col-lg-8">
                    {!showResult ? (
                        <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
                            <div className="progress rounded-0" style={{ height: '8px' }}>
                                <div className="progress-bar bg-primary" style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}></div>
                            </div>
                            <div className="card-body p-5">
                                <h6 className="text-primary fw-bold mb-3 text-uppercase">
                                    {selectedSubject.toUpperCase()} • Question {currentStep + 1} of {questions.length}
                                </h6>
                                <h3 className="fw-bold mb-4">{questions[currentStep].q}</h3>

                                <div className="d-grid gap-3">
                                    {questions[currentStep].options.map((opt, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handleAnswer(i)}
                                            className={`btn py-3 px-4 rounded-4 text-start border-2 transition-all ${selectedOption === i
                                                    ? (i === questions[currentStep].ans ? 'btn-success border-success' : 'btn-danger border-danger text-white')
                                                    : 'btn-outline-light text-dark border-light shadow-sm'
                                                }`}
                                        >
                                            <span className="fw-bold me-3">{String.fromCharCode(65 + i)})</span> {opt}
                                        </button>
                                    ))}
                                </div>

                                {selectedOption !== null && (
                                    <div className="mt-4 animate-fade-in p-4 rounded-4 bg-light border-start border-primary border-4">
                                        <p className="mb-0 text-dark"><strong>Explanation:</strong> {questions[currentStep].explanation}</p>
                                        <button onClick={nextQuestion} className="btn btn-primary rounded-pill mt-3 px-5 float-end shadow">
                                            {currentStep + 1 === questions.length ? t('finish') : t('next')}
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="card border-0 shadow-lg rounded-4 p-5 text-center">
                            <Trophy size={80} className="text-warning mx-auto mb-4" />
                            <h2 className="fw-bold mb-2">Quiz Completed!</h2>
                            <p className="fs-4">{t('score')}: <span className="text-primary fw-bold">{score}/{questions.length}</span></p>
                            <button onClick={() => { setSelectedSubject(null); setShowResult(false); setScore(0); setCurrentStep(0); setSelectedOption(null); }} className="btn btn-primary rounded-pill px-5 py-3 mt-4">
                                <RotateCcw size={20} className="me-2" /> {t('restart')}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
export default QuizForum;