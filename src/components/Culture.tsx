import { memo, useEffect, useRef, useState } from 'react';
import { useInView } from '../hooks/useInView';
import { SectionTitle } from './SectionTitle';

const cultureItems = [
  {
    image: `${import.meta.env.BASE_URL}culture-flat-org.webp`,
    title: 'フラットな組織',
    description: '上下関係にとらわれず、自由に意見を交換できる風通しの良い職場です。',
  },
  {
    image: `${import.meta.env.BASE_URL}culture-exchange.webp`,
    title: 'メンバー同士の交流機会',
    description: '業務外でも気軽に交流できる機会を設け、チームワークを大切にしています。',
  },
  {
    image: `${import.meta.env.BASE_URL}culture-growth.webp`,
    title: '成長できる環境',
    description: '最新技術に触れながら、スキルアップできるプロジェクトに参加できます。',
  },
];

const CultureCard = memo(function CultureCard({
  item,
  index,
}: {
  item: (typeof cultureItems)[0];
  index: number;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className="group relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-lg"
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <img
        src={item.image}
        alt={item.title}
        className={`w-full h-full object-cover transition-transform duration-600 ${
          isVisible ? 'scale-110' : 'scale-100'
        }`}
      />
      <div
        className={`absolute bottom-0 left-0 right-0 h-[70%] bg-gradient-to-t from-[rgba(58,46,34,0.95)] via-[rgba(58,46,34,0.55)] to-transparent p-8 md:p-10 text-white transition-transform duration-500 flex flex-col justify-end ${
          isVisible ? 'translate-y-0' : 'translate-y-[60%]'
        }`}
      >
        <h3
          className="text-xl md:text-2xl mb-3 font-bold"
          style={{ textShadow: '0 2px 8px rgba(40,30,20,0.5)' }}
        >
          {item.title}
        </h3>
        <p
          className={`transition-all duration-400 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          {item.description}
        </p>
      </div>
    </div>
  );
});

export const Culture = () => {
  const { ref, isInView } = useInView();
  return (
    <section
      ref={ref}
      id="culture"
      className={`py-32 px-6 md:px-12 section-bg-scroll ${isInView ? 'in-view' : ''}`}
    >
      <div className="max-w-[1400px] mx-auto">
        <SectionTitle title="Culture" subtitle="働きやすい環境づくり" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {cultureItems.map((item, index) => (
            <CultureCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
