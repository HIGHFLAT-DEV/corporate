import { useInView } from '../hooks/useInView';
import { SectionTitle } from './SectionTitle';

const projects = [
  {
    tag: 'モバイル開発',
    title: 'スマホゲーム開発',
    description:
      '最新技術を活用した高品質なモバイルゲームの設計・開発を担当。ユーザー体験を重視したインターフェース設計により、高い評価を獲得。',
  },
  {
    tag: 'エンタープライズ',
    title: '大手百貨店向け物流システム',
    description:
      '複雑な物流プロセスを最適化するシステムの開発と保守。業務効率を大幅に改善し、運用コストの削減に貢献。',
  },
  {
    tag: 'IoT・先端技術',
    title: 'ドローン向けシステム開発',
    description:
      '次世代技術を活用したドローン制御システムの開発。リアルタイムデータ処理と安定した通信を実現。',
  },
  {
    tag: '教育・社会貢献',
    title: '教育系支援金システム',
    description:
      '教育機会の拡大を支援するシステムの保守開発。セキュアで使いやすいプラットフォームを提供。',
  },
  {
    tag: 'Web開発',
    title: 'アイドル向けファンサイト',
    description:
      '大規模トラフィックに対応したファンコミュニティサイトの開発・運用。高い可用性とユーザー満足度を実現。',
  },
  {
    tag: 'ディレクション',
    title: '有名サイトディレクション',
    description:
      '大規模Webサイトのディレクション業務とフロントエンド開発。プロジェクト管理からUI実装まで幅広く対応。',
  },
];

const iconMap: Record<string, React.ReactNode> = {
  モバイル開発: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
      <path d="M12 18h.01" />
    </svg>
  ),
  エンタープライズ: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  ),
  'IoT・先端技術': (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2a10 10 0 1 0 10 10H12V2z" />
      <path d="M12 2a10 10 0 0 1 10 10" />
      <path d="M12 12L2.5 12" />
    </svg>
  ),
  '教育・社会貢献': (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  Web開発: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  ディレクション: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  ),
};

export const Projects = () => {
  const { ref, isInView } = useInView();
  return (
    <section
      ref={ref}
      id="projects"
      className={`py-32 px-6 md:px-12 section-bg-scroll ${isInView ? 'in-view' : ''}`}
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Updated Section Title to use serif font for subtitle */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-wider mb-4 font-serif-jp">
            PROJECTS
          </h2>
          <p className="text-lg text-primary font-medium font-serif-jp relative inline-block">
            <span className="relative z-10">確かな実績と技術力</span>
            <span className="absolute bottom-1 left-0 w-full h-2 bg-highlight/30 -z-0"></span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group bg-white rounded-xl overflow-hidden border border-primary/10 hover:border-primary/30 transition-all duration-300 relative hover:-translate-y-2 hover:shadow-lg"
            >
              <div className="p-8 md:p-10 flex flex-col h-full">
                <div className="flex items-center gap-3 mb-6">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-highlight/20 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    {iconMap[project.tag]}
                  </span>
                  <span className="text-sm font-bold text-primary tracking-wide font-serif-jp">
                    {project.tag}
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl mb-4 text-text-dark font-bold font-serif-jp leading-snug group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-text-light leading-relaxed text-sm flex-grow">
                  {project.description}
                </p>

                <div className="mt-6 pt-6 border-t border-gray-100 flex justify-end">
                  <div className="w-8 h-8 rounded-full border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14" />
                      <path d="M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
