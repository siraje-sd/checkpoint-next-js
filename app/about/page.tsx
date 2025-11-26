import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About | Portfolio',
  description: 'Learn more about my skills, experience, and background',
};

export default function AboutPage() {
  const skills = [
    { category: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML/CSS'] },
    { category: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'Database Design'] },
    { category: 'Tools', items: ['Git', 'Docker', 'AWS', 'CI/CD', 'Testing'] },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white md:text-5xl">
            About Me
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Get to know more about my journey and expertise
          </p>
        </div>

        <div className="mb-12 overflow-hidden rounded-lg bg-white shadow-lg dark:bg-gray-800">
          <div className="flex flex-col md:flex-row">
            <div className="relative h-64 w-full md:h-auto md:w-1/3">
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
                alt="Profile Picture"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="flex-1 p-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">
                Hello, I&apos;m a Developer
              </h2>
              <p className="mb-4 text-gray-600 dark:text-gray-400">
                I&apos;m a passionate full-stack developer with a love for creating beautiful,
                functional, and user-friendly web applications. With expertise in modern
                JavaScript frameworks and a keen eye for design, I bring ideas to life
                through code.
              </p>
              <p className="mb-4 text-gray-600 dark:text-gray-400">
                My journey in web development started with a curiosity about how websites
                work, and it has evolved into a career focused on building scalable,
                maintainable applications that solve real-world problems.
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                When I&apos;m not coding, you can find me exploring new technologies,
                contributing to open-source projects, or sharing knowledge with the
                developer community.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="mb-8 text-3xl font-bold text-gray-900 dark:text-white">
            Skills & Technologies
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {skills.map((skillGroup) => (
              <div
                key={skillGroup.category}
                className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800"
              >
                <h3 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">
                  {skillGroup.category}
                </h3>
                <ul className="space-y-2">
                  {skillGroup.items.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center text-gray-600 dark:text-gray-400"
                    >
                      <svg
                        className="mr-2 h-5 w-5 text-blue-600 dark:text-blue-400"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg bg-white p-8 shadow-sm dark:bg-gray-800">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">
            Experience
          </h2>
          <div className="space-y-6">
            <div className="border-l-4 border-blue-600 pl-6 dark:border-blue-400">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Full Stack Developer
              </h3>
              <p className="text-gray-600 dark:text-gray-400">Company Name • 2022 - Present</p>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Developed and maintained multiple web applications using React, Next.js, and
                Node.js. Collaborated with cross-functional teams to deliver high-quality
                software solutions.
              </p>
            </div>
            <div className="border-l-4 border-blue-600 pl-6 dark:border-blue-400">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Frontend Developer
              </h3>
              <p className="text-gray-600 dark:text-gray-400">Previous Company • 2020 - 2022</p>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Built responsive user interfaces and improved user experience across various
                web platforms. Worked with modern CSS frameworks and JavaScript libraries.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

