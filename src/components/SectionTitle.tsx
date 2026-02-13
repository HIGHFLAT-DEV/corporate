interface OrbitConfig {
  size: number;
  radius: number;
  duration: number;
  delay: number;
  color: string;
}

const orbits: OrbitConfig[] = [
  { size: 8, radius: 40, duration: 8, delay: 0, color: 'bg-primary' },
  { size: 6, radius: 55, duration: 12, delay: -3, color: 'bg-secondary' },
  { size: 10, radius: 70, duration: 16, delay: -7, color: 'bg-highlight' },
  { size: 5, radius: 50, duration: 10, delay: -5, color: 'bg-primary/60' },
];

interface SectionTitleProps {
  title: string;
  subtitle: string;
  centered?: boolean;
}

export const SectionTitle = ({ title, subtitle, centered = false }: SectionTitleProps) => {
  const underlinePosition = centered ? 'after:left-1/2 after:-translate-x-1/2' : 'after:left-0';

  return (
    <>
      <div className="relative inline-block">
        <h2
          className={`font-serif text-3xl md:text-4xl mb-4 relative inline-block uppercase tracking-widest font-light after:content-[''] after:absolute after:bottom-[-10px] after:w-20 after:h-1 after:bg-highlight ${underlinePosition}`}
        >
          {title}
        </h2>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {orbits.map((orbit, index) => (
            <div
              key={index}
              className="absolute animate-orbit"
              style={{
                width: `${orbit.radius * 2}px`,
                height: `${orbit.radius * 2}px`,
                animationDuration: `${orbit.duration}s`,
                animationDelay: `${orbit.delay}s`,
              }}
            >
              <span
                className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ${orbit.color} opacity-70`}
                style={{
                  width: `${orbit.size}px`,
                  height: `${orbit.size}px`,
                }}
              />
            </div>
          ))}
        </div>
      </div>
      <p className="text-lg text-text-light mb-16 mt-4 font-serif-jp tracking-wider">{subtitle}</p>
    </>
  );
};
