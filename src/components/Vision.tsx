import { useInView } from '../hooks/useInView';
import { SectionTitle } from './SectionTitle';

const visionPoints = [
  'フラットな組織文化',
  '働きやすい環境の提供',
  '成長とチャレンジの機会',
  'ワークライフバランスの尊重',
  '社員とその家族の幸せ',
];

export const Vision = () => {
  const { ref, isInView } = useInView();

  return (
    <section
      id="vision"
      ref={ref}
      className={`py-32 px-6 md:px-12 section-bg-scroll relative overflow-hidden ${isInView ? 'in-view' : ''}`}
    >
      <div className="max-w-[1000px] mx-auto relative z-10">
        <SectionTitle title="Vision" subtitle="私たちが大切にしていること" centered />

        <div className="mt-16 flex flex-col md:flex-row gap-12 items-center justify-center">
          {/* Main Message with Vertical Japanese Text Accent */}
          <div className="md:w-1/2 text-center md:text-left space-y-8">
            <div className="text-3xl md:text-4xl font-bold leading-relaxed text-primary font-serif-jp">
              <span className="inline-block border-b-4 border-highlight/30 pb-2">
                強いるのではなく、
              </span>
              <br />
              <span className="inline-block mt-2">働きやすい環境を。</span>
            </div>

            <p className="text-lg text-text-light leading-loose font-serif-jp">
              世の中が変化している中で、会社という組織のあり方も変化が必要です。
              <br />
              上も下もなく、自由、希望、夢を与え、
              <br className="hidden md:inline" />
              社員とその家族が幸せになる会社でありたいと思います。
            </p>
          </div>

          {/* Promises List - Organic Layout */}
          <div className="md:w-1/2 w-full">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-primary/10 shadow-sm relative">
              <h3 className="text-xl font-bold mb-6 text-center text-primary border-b border-primary/10 pb-4 font-serif-jp">
                HIGHFLATの約束
              </h3>
              <ul className="space-y-4">
                {visionPoints.map((point) => (
                  <li key={point} className="flex items-center gap-4 group">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-highlight/20 text-primary flex items-center justify-center group-hover:bg-highlight/40 transition-colors">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </span>
                    <span className="text-lg font-medium text-text-dark group-hover:text-primary transition-colors font-serif-jp">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
