import React from 'react';
import { apiHealth, apiSubmit, apiGrade, apiStats, getApiBase } from './api';
import { Header } from './components/Header';
import { Section } from './components/Section';
import { FeatureCard } from './components/FeatureCard';
import { TechIcon } from './components/TechIcon';
import { Footer } from './components/Footer';

const App: React.FC = () => {

  const techStack = {
    backend: [
      { name: 'Python', icon: <PythonIcon /> },
      { name: 'Flask', icon: <FlaskIcon /> },
      { name: 'PyTorch', icon: <PyTorchIcon /> },
      { name: 'Pytesseract', icon: <GenericIcon /> },
      { name: 'OpenCV', icon: <OpenCVIcon /> },
      { name: 'LLM (optional)', icon: <LLMIcon /> },
    ],
    frontend: [
      { name: 'React', icon: <ReactIcon /> },
      { name: 'TypeScript', icon: <TypeScriptIcon /> },
      { name: 'ECharts', icon: <ChartIcon /> },
      { name: 'HTML5', icon: <HTMLIcon /> },
    ],
    database: [
      { name: 'SQLite', icon: <DatabaseIcon /> },
    ],
  };

  const [log, setLog] = React.useState<string>("");
  const append = (line: string) => setLog(prev => (prev ? prev + "\n" : "") + line);

  async function handleHealth() {
    try {
      const res = await apiHealth();
      append(`health: ${JSON.stringify(res)}`);
    } catch (e: any) {
      append(`health error: ${e.message || String(e)}`);
    }
  }

  async function handleSubmitGrade() {
    try {
      const sub = await apiSubmit({ student_id: 1, exam_id: 1, ocr_text: 'Overfitting occurs when model memorizes training data. Breadth-first search explores neighbors first.' });
      append(`submit: ${JSON.stringify(sub)}`);
      const grade = await apiGrade({ submission_id: sub.submission_id });
      append(`grade: ${JSON.stringify(grade)}`);
    } catch (e: any) {
      append(`submit/grade error: ${e.message || String(e)}`);
    }
  }

  async function handleStats() {
    try {
      const res = await apiStats({ exam_id: 1 });
      append(`stats: ${JSON.stringify(res)}`);
    } catch (e: any) {
      append(`stats error: ${e.message || String(e)}`);
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 font-sans">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <section className="text-center mb-20">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4">
            AI-Powered Exam Grading System
          </h1>
          <p className="max-w-3xl mx-auto text-lg text-slate-400">
            A prototype system for handwritten subjective question recognition and automated grading, leveraging deep learning and LLMs to improve accuracy and efficiency.
          </p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
              <span className="inline-flex items-center rounded-full bg-green-500/10 px-4 py-1.5 text-sm font-medium text-green-400 ring-1 ring-inset ring-green-500/20">
                Project Status: Completed & Awarded
              </span>
              <span className="inline-flex items-center rounded-full bg-slate-700/60 px-4 py-1.5 text-sm font-medium text-slate-300 ring-1 ring-inset ring-slate-600/60">
                API Base: {getApiBase()}
              </span>
          </div>
          <div className="mt-6 flex justify-center gap-3 flex-wrap">
            <button onClick={handleHealth} className="px-3 py-1.5 rounded bg-indigo-600 text-white hover:bg-indigo-500">Health</button>
            <button onClick={handleSubmitGrade} className="px-3 py-1.5 rounded bg-emerald-600 text-white hover:bg-emerald-500">Submit → Grade</button>
            <button onClick={handleStats} className="px-3 py-1.5 rounded bg-amber-600 text-white hover:bg-amber-500">Stats</button>
          </div>
          <div className="mt-4 mx-auto max-w-3xl">
            <pre className="bg-slate-800/70 text-slate-300 p-4 rounded min-h-[120px] whitespace-pre-wrap break-words">{log}</pre>
          </div>
        </section>
        
        {/* Core Achievements Section */}
        <Section title="Core Achievements">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<GradingIcon />}
              title="Automated Subjective Grading"
              description="Successfully developed a prototype that recognizes handwritten text from scanned answer sheets and performs initial automated scoring."
            />
            <FeatureCard
              icon={<OCRIcon />}
              title="Improved Recognition Accuracy"
              description="Achieved a Character Error Rate (CER) of ~60-65%, a significant improvement over baseline OCR tools for handwritten text."
            />
            <FeatureCard
              icon={<AwardIcon />}
              title="Academic Recognition"
              description="Received an 'Excellent' rating for the course project and was selected for the university's innovation project showcase."
            />
          </div>
        </Section>

        {/* Technical Architecture Section */}
        <Section title="Technical Architecture">
          <div className="bg-slate-800/50 rounded-lg p-8 shadow-2xl ring-1 ring-slate-700">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center">
                  <div className="flex flex-col items-center">
                    <div className="w-24 h-24 mb-3 rounded-full bg-sky-500/10 flex items-center justify-center ring-1 ring-sky-500/30"><ReactIcon className="w-12 h-12 text-sky-400" /></div>
                    <h3 className="font-bold text-white">Frontend</h3>
                    <p className="text-sm text-slate-400">React + TypeScript</p>
                    <p className="text-xs text-slate-500 mt-1">Upload, Display, Feedback</p>
                  </div>

                  <ArrowIcon />

                  <div className="flex flex-col items-center">
                    <div className="w-24 h-24 mb-3 rounded-full bg-indigo-500/10 flex items-center justify-center ring-1 ring-indigo-500/30"><FlaskIcon className="w-12 h-12 text-indigo-400" /></div>
                    <h3 className="font-bold text-white">Backend API</h3>
                    <p className="text-sm text-slate-400">Python + Flask</p>
                    <p className="text-xs text-slate-500 mt-1">RESTful Service</p>
                  </div>
                  
                  <ArrowIcon />

                  <div className="flex flex-col items-center">
                    <div className="w-24 h-24 mb-3 rounded-full bg-rose-500/10 flex items-center justify-center ring-1 ring-rose-500/30"><PyTorchIcon className="w-12 h-12 text-rose-400" /></div>
                    <h3 className="font-bold text-white">AI/ML Core</h3>
                    <p className="text-sm text-slate-400">CRNN Model + Pytesseract</p>
                     <p className="text-xs text-slate-500 mt-1">Text Recognition</p>
                  </div>

                  <ArrowIcon />

                  <div className="flex flex-col items-center">
                    <div className="w-24 h-24 mb-3 rounded-full bg-amber-500/10 flex items-center justify-center ring-1 ring-amber-500/30"><DatabaseIcon className="w-12 h-12 text-amber-400" /></div>
                    <h3 className="font-bold text-white">Database</h3>
                    <p className="text-sm text-slate-400">SQLite</p>
                     <p className="text-xs text-slate-500 mt-1">Store Results & Submissions</p>
                  </div>
              </div>
          </div>
        </Section>

        {/* Extended Exploration Section */}
        <Section title="Extended Exploration: LLM-Powered Correction">
            <div className="bg-slate-800/50 rounded-lg p-8 flex flex-col md:flex-row items-center gap-8 ring-1 ring-slate-700">
                <div className="flex-shrink-0">
                    <LLMIcon className="w-20 h-20 text-teal-400"/>
                </div>
                <div>
                    <h3 className="text-xl font-bold text-white">Contextual Error Correction</h3>
                    <p className="text-slate-400 mt-2">
                        To further enhance accuracy, an experimental pipeline was developed using a Large Language Model for post-processing. The LLM re-evaluates the initial OCR output, applying contextual understanding to correct errors in ambiguous or poorly handwritten text.
                    </p>
                </div>
            </div>
        </Section>

        {/* Technology Stack Section */}
        <Section title="Technology Stack">
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Backend & AI</h3>
              <div className="flex flex-wrap gap-4">
                {techStack.backend.map(tech => <TechIcon key={tech.name} name={tech.name} icon={tech.icon} />)}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Frontend</h3>
              <div className="flex flex-wrap gap-4">
                {techStack.frontend.map(tech => <TechIcon key={tech.name} name={tech.name} icon={tech.icon} />)}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Database</h3>
              <div className="flex flex-wrap gap-4">
                {techStack.database.map(tech => <TechIcon key={tech.name} name={tech.name} icon={tech.icon} />)}
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
};

// ---------- SVG Icons ----------
const PythonIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M11.25 8.572c0-1.07.41-2.078 1.141-2.834.731-.755 1.707-1.166 2.73-1.166s2-.411 2.731 1.166c.73.756 1.141 1.763 1.141 2.834v.356h-7.743v-.356Zm-1.5 6.856c0 1.07-.41 2.078-1.14 2.834-.732.755-1.708 1.166-2.731 1.166s-2-.411-2.73-1.166c-.731-.756-1.141-1.763-1.141-2.834v-5.284h7.742v5.284Z"/></svg>
);
const FlaskIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15.5 1.5a6 6 0 0 0-11 4.5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-12a4.5 4.5 0 0 0-4.5-4.5"/></svg>
);
const PyTorchIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 2 12h4l6-8 6 8h4L12 2zM8.34 11.45c0-1.42 1.15-2.57 2.57-2.57h2.18c1.42 0 2.57 1.15 2.57 2.57s-1.15 2.57-2.57 2.57h-2.18c-1.42 0-2.57-1.15-2.57-2.57z"/></svg>
);
const OpenCVIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/></svg>
);
const LLMIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 18a6 6 0 100-12 6 6 0 000 12z" /></svg>
);
const ReactIcon = ({ className = "w-6 h-6" }) => (
  // simple React-logo-like atom
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="2.2" />
    <ellipse cx="12" cy="12" rx="8" ry="3.2" />
    <ellipse cx="12" cy="12" rx="8" ry="3.2" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="8" ry="3.2" transform="rotate(120 12 12)" />
  </svg>
);
const TypeScriptIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M1.5 0h21v21h-21zM5.12 14.122h2.266v-2.062H9.44v-1.875H7.386V8.125H9.44V6.25H5.12v1.875h2.266v1.438H5.12v2.437zm8.39-7.872h-1.828l-2.438 4.758h-.062l-2.5-4.758H4.852v7.5h1.938V9.18l2.562 4.883h.125l2.5-4.883v5.562h1.938v-7.5z"/></svg>
);
const ChartIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75M9.75 7.5h3.375v12M16.5 3.75h3.375v15.75"/></svg>
);
const HTMLIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0z"/></svg>
);
const DatabaseIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6.5C4 4.57 8.03 3 12 3s8 1.57 8 3.5V8c0 1.93-4.03 3.5-8 3.5S4 9.93 4 8V6.5zm16 5V17c0 1.93-4.03 3.5-8 3.5S4 18.93 4 17v-5"/></svg>
);
const GenericIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 5.25v13.5m6.75-6.75H5.25"/></svg>
);
const GradingIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const OCRIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" />
  </svg>
);
const AwardIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 11l3-3m0 0l3 3m-3-3v8m0-13a9 9 0 110 18 9 9 0 010-18z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M19 3v4M3 19h4m12 0h-4" />
  </svg>
);
const ArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-slate-600 hidden md:block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
  </svg>
);

export default App;
