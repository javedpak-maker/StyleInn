import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROCESS_STAGES } from '../data/agencyData';

interface ProcessSectionProps {
  onStartStepOne: () => void;
}

export function ProcessSection({ onStartStepOne }: ProcessSectionProps) {
  const [activeStep, setActiveStep] = useState<number>(1);
  const currentStage = PROCESS_STAGES.find((stage) => stage.step === activeStep) ?? PROCESS_STAGES[0];

  return (
    <section id="process" className="border-b border-white/[0.08] bg-[#0D1322]/55 py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#818CF8]">How We Work</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Four transparent steps from initial brief to live launch.
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Select any milestone below to inspect deliverables, turnaround times, and how our team
            collaborates with you.
          </p>
        </div>

        {/* Horizontal Interactive Stepper */}
        <div
          role="tablist"
          aria-label="Agency workflow stages"
          className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PROCESS_STAGES.map((stage) => {
            const isSelected = stage.step === activeStep;
            return (
              <button
                key={stage.step}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveStep(stage.step)}
                className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1] ${
                  isSelected
                    ? 'border-[#6366F1] bg-[#6366F1]/15 text-white'
                    : 'border-white/[0.09] bg-[#111827]/65 text-slate-300 hover:border-white/20 hover:bg-[#131C30]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums ${
                      isSelected ? 'text-[#F59E0B]' : 'text-slate-400'
                    }`}
                  >
                    Step {stage.code}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                    {stage.timeline}
                  </span>
                </div>
                <span className="mt-3 font-display text-lg font-semibold text-white">
                  {stage.title}
                </span>
                <span className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {stage.shortDesc}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Panel */}
        <div className="mt-6 rounded-2xl border border-white/[0.09] bg-[#111827]/80 p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#F59E0B] tabular-nums">
                Stage {currentStage.code} of 04 · {currentStage.timeline}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                {currentStage.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {currentStage.detail}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-5 border-t border-white/[0.08] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <p className="text-xs font-semibold text-slate-400">What you receive</p>
                <ul className="mt-2.5 space-y-2 text-sm text-slate-200">
                  {currentStage.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <button
                  type="button"
                  onClick={onStartStepOne}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5558E6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
                >
                  <span>Start Step 01 — Build Quote</span>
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
