import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FileSpreadsheet,
  PenTool,
  Rocket,
} from 'lucide-react';
import { PROCESS_STAGES } from '../data/agencyData';

interface ProcessSectionProps {
  onStartStepOne: () => void;
}

const STEP_VISUALS = [
  {
    icon: ClipboardList,
    activeBg: 'border-blue-700 bg-blue-700 text-white',
    idleIcon: 'bg-blue-50 text-blue-700',
    accentText: 'text-blue-700',
    tintPanel: 'from-blue-50/70 to-white border-blue-200/80',
  },
  {
    icon: FileSpreadsheet,
    activeBg: 'border-teal-700 bg-teal-700 text-white',
    idleIcon: 'bg-teal-50 text-teal-700',
    accentText: 'text-teal-700',
    tintPanel: 'from-teal-50/70 to-white border-teal-200/80',
  },
  {
    icon: PenTool,
    activeBg: 'border-amber-600 bg-amber-600 text-white',
    idleIcon: 'bg-amber-50 text-amber-700',
    accentText: 'text-amber-700',
    tintPanel: 'from-amber-50/70 to-white border-amber-200/80',
  },
  {
    icon: Rocket,
    activeBg: 'border-indigo-700 bg-indigo-700 text-white',
    idleIcon: 'bg-indigo-50 text-indigo-700',
    accentText: 'text-indigo-700',
    tintPanel: 'from-indigo-50/70 to-white border-indigo-200/80',
  },
];

export function ProcessSection({ onStartStepOne }: ProcessSectionProps) {
  const [activeStep, setActiveStep] = useState<number>(1);
  const currentIndex = Math.max(0, activeStep - 1);
  const currentStage = PROCESS_STAGES[currentIndex] ?? PROCESS_STAGES[0];
  const activeVisual = STEP_VISUALS[currentIndex] ?? STEP_VISUALS[0];

  return (
    <section id="process" className="border-b border-slate-200 bg-white py-20 text-slate-900 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-700">How We Work</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            A straightforward process from first message to launch.
          </h2>
          <p className="mt-3 text-[17px] leading-relaxed text-slate-600">
            Click any stage below to see what happens at each step, what we deliver, and how quickly
            your project moves forward.
          </p>
        </div>

        {/* Horizontal Interactive 4-Step Stepper with Visual Progress Bar */}
        <div className="relative mt-10">
          {/* Desktop horizontal connector graphic */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-9 right-16 left-16 hidden h-0.5 bg-gradient-to-r from-blue-200 via-teal-200 to-amber-200 lg:block"
          />

          <div
            role="tablist"
            aria-label="Agency workflow stages"
            className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {PROCESS_STAGES.map((stage, idx) => {
              const isSelected = stage.step === activeStep;
              const visual = STEP_VISUALS[idx] ?? STEP_VISUALS[0];
              const StepIcon = visual.icon;
              return (
                <button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStep(stage.step)}
                  className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                    isSelected
                      ? `${visual.activeBg} shadow-md`
                      : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${
                        isSelected ? 'bg-white/20 text-white' : visual.idleIcon
                      }`}
                    >
                      <StepIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isSelected ? 'text-white/90' : 'text-slate-500'
                      }`}
                    >
                      Step {stage.code}
                    </span>
                  </div>
                  <span
                    className={`mt-4 font-display text-lg font-bold ${
                      isSelected ? 'text-white' : 'text-slate-950'
                    }`}
                  >
                    {stage.title}
                  </span>
                  <span
                    className={`mt-2 text-[15px] leading-relaxed ${
                      isSelected ? 'text-white/90' : 'text-slate-600'
                    }`}
                  >
                    {stage.shortDesc}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Detail Card with Soft Color Tint */}
        <div
          className={`mt-6 rounded-2xl border bg-gradient-to-br p-6 sm:p-8 ${activeVisual.tintPanel}`}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className={`font-mono text-sm font-semibold tabular-nums ${activeVisual.accentText}`}>
                Stage {currentStage.code} of 04 · {currentStage.timeline}
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-slate-950">
                {currentStage.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                {currentStage.detail}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-5 border-t border-slate-200/80 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <p className="text-sm font-semibold text-slate-500">What you receive</p>
                <ul className="mt-3 space-y-2.5 text-base font-medium text-slate-800">
                  {currentStage.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 ${activeVisual.accentText}`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <button
                  type="button"
                  onClick={onStartStepOne}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <span>Start Step 01 — Request Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
