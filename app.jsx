const { useState, useEffect, useRef } = React;
const { motion, AnimatePresence, useScroll, useTransform } = window.Motion;

// --- Data ---
const NAV_LINKS = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
];

const SKILLS = [
    { name: 'HTML & CSS', level: 90, icon: 'bx bxl-html5' },
    { name: 'JavaScript', level: 85, icon: 'bx bxl-javascript' },
    { name: 'React', level: 75, icon: 'bx bxl-react' },
    { name: 'Canva Design', level: 95, icon: 'bx bxs-paint' },
    { name: 'Video Editing', level: 80, icon: 'bx bxs-video' },
    { name: 'AI Tools', level: 85, icon: 'bx bx-brain' },
];

const PROJECTS = [
    {
        title: 'Business Management App',
        desc: 'A comprehensive dashboard for managing business operations with analytics.',
        tech: ['React', 'Tailwind', 'Firebase'],
        img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
        title: 'AI Productivity Dashboard',
        desc: 'An AI-driven task manager to boost daily productivity.',
        tech: ['Next.js', 'OpenAI API', 'Tailwind'],
        img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
        title: 'Personal Blog Website',
        desc: 'A modern, fast static blog with dark mode and MDX support.',
        tech: ['React', 'Framer Motion'],
        img: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
];

const SERVICES = [
    { title: 'Website Design', icon: 'bx bx-layout', desc: 'Crafting modern, responsive, and beautiful websites.' },
    { title: 'Frontend Development', icon: 'bx bx-code-alt', desc: 'Building dynamic user interfaces with React and Tailwind.' },
    { title: 'Canva Design', icon: 'bx bxs-paint', desc: 'Creating eye-catching graphics for social media and brands.' },
    { title: 'Video Editing', icon: 'bx bxs-video-plus', desc: 'Professional video edits and motion graphics for content creators.' },
    { title: 'Presentation Design', icon: 'bx bx-slideshow', desc: 'Designing premium and impactful presentations for pitches.' },
    { title: 'Social Media Management', icon: 'bx bx-share-alt', desc: 'Growing online presence with strategic content.' },
];

const TESTIMONIALS = [
    { name: 'Sarah Jenkins', role: 'Club President', text: 'Alex completely transformed our club\'s digital presence. The new website is stunning and user engagement is up 50%.' },
    { name: 'Prof. David Chen', role: 'Computer Science Dept.', text: 'One of the most driven first-year students I have encountered. Alex consistently goes above and beyond in every project.' },
    { name: 'Michael Ross', role: 'Local Business Owner', text: 'Hired Alex for a freelance design gig. The work was delivered ahead of schedule and the quality was comparable to a senior designer.' }
];

const CERTIFICATES = [
    { title: 'Meta Front-End Developer', issuer: 'Coursera', year: '2023', icon: 'bx bx-certification' },
    { title: 'UI/UX Design Specialization', issuer: 'Google', year: '2023', icon: 'bx bx-award' },
    { title: 'Advanced JavaScript Concepts', issuer: 'Udemy', year: '2024', icon: 'bx bx-medal' },
];

const EXPERIENCE = [
    { title: 'Volunteer Web Developer', org: 'Tech for Good Non-profit', period: '2023 - Present', desc: 'Building accessible web solutions for local community projects.' },
    { title: 'Event Organizer', org: 'University Hackathon', period: '2023', desc: 'Managed logistics and design assets for a 200+ participant tech event.' },
    { title: 'Freelance Designer', org: 'Self-Employed', period: '2022 - Present', desc: 'Creating branding and digital assets for small businesses and startups.' },
];

// --- Shared Components ---
const SectionTitle = ({ title, subtitle }) => (
    <div className="mb-16 text-center">
        <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-mint font-medium tracking-wider uppercase text-sm mb-2"
        >
            {subtitle}
        </motion.p>
        <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold text-dark dark:text-white"
        >
            {title}
        </motion.h2>
    </div>
);

// --- Sections ---

const Navbar = ({ toggleTheme, isDark }) => {
    const [scrolled, setScrolled] = useState(false);
    
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass py-4' : 'py-6 bg-transparent'}`}
        >
            <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
                <a href="#home" className="text-2xl font-display font-bold tracking-tighter text-gradient">
                    Student<span className="text-dark dark:text-white">Portfolio.</span>
                </a>
                <div className="hidden md:flex gap-8 items-center">
                    {NAV_LINKS.map(link => (
                        <a key={link.name} href={link.href} className="text-gray-600 dark:text-gray-300 hover:text-mint transition-colors text-sm font-medium uppercase tracking-wide">
                            {link.name}
                        </a>
                    ))}
                    <button onClick={toggleTheme} className="text-xl text-gray-600 dark:text-gray-300 hover:text-mint transition-colors">
                        <i className={`bx ${isDark ? 'bx-sun' : 'bx-moon'}`}></i>
                    </button>
                </div>
                <div className="md:hidden flex items-center gap-4 text-2xl text-dark dark:text-white">
                    <button onClick={toggleTheme}><i className={`bx ${isDark ? 'bx-sun' : 'bx-moon'}`}></i></button>
                    <button><i className='bx bx-menu'></i></button>
                </div>
            </div>
        </motion.nav>
    );
};

const Hero = () => {
    const [text, setText] = useState('');
    const fullText = "First-Year Honors Student Exploring Tech, Creativity & Digital Innovation.";
    
    useEffect(() => {
        let i = 0;
        const timer = setInterval(() => {
            if (i < fullText.length) {
                setText(prev => prev + fullText.charAt(i));
                i++;
            } else {
                clearInterval(timer);
            }
        }, 50);
        return () => clearInterval(timer);
    }, []);

    return (
        <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative px-6 overflow-hidden">
            <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
                <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="px-4 py-2 rounded-full glass border border-dark/10 dark:border-white/10 text-xs font-medium text-mint mb-6 inline-block bg-white/50 dark:bg-transparent shadow-sm">
                        👋 Welcome to my digital space
                    </span>
                    <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6 text-dark dark:text-white">
                        Hi, I'm <br/>
                        <span className="text-gradient">Alex Carter</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 h-16 md:h-auto typing-cursor">
                        {text}
                    </p>
                    <div className="flex gap-4 flex-wrap">
                        <a href="#projects" className="bg-dark text-white dark:bg-white dark:text-dark px-8 py-3 rounded-full font-medium hover:scale-105 transition-transform flex items-center gap-2 shadow-lg">
                            View Work <i className='bx bx-right-arrow-alt text-xl'></i>
                        </a>
                        <a href="#contact" className="px-8 py-3 rounded-full font-medium glass hover:bg-dark/5 dark:hover:bg-white/10 transition-colors border border-dark/10 dark:border-white/20 text-dark dark:text-white shadow-sm">
                            Contact Me
                        </a>
                    </div>
                    <div className="flex gap-6 mt-12 text-2xl text-gray-500 dark:text-gray-400">
                        <a href="#" className="hover:text-mint transition-colors"><i className='bx bxl-github'></i></a>
                        <a href="#" className="hover:text-blue transition-colors"><i className='bx bxl-linkedin-square'></i></a>
                        <a href="#" className="hover:text-pink-500 transition-colors"><i className='bx bxl-instagram'></i></a>
                    </div>
                </motion.div>
                
                <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="relative hidden md:block"
                >
                    <div className="absolute inset-0 bg-gradient-to-tr from-mint/30 to-blue/30 blur-3xl rounded-full"></div>
                    <div className="w-80 h-80 md:w-96 md:h-96 mx-auto relative z-10 glass-card rounded-full border-2 border-white/20 overflow-hidden p-2 flex items-center justify-center">
                        <img 
                            src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                            alt="Profile" 
                            className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-500"
                        />
                    </div>
                    <motion.div 
                        animate={{ y: [0, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                        className="absolute top-10 right-0 lg:right-10 glass px-4 py-2 rounded-xl text-sm flex items-center gap-2 border border-white/20 shadow-lg text-dark dark:text-white bg-white/80 dark:bg-transparent"
                    >
                        ⭐ Honors Student
                    </motion.div>
                    <motion.div 
                        animate={{ y: [0, 15, 0] }}
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        className="absolute bottom-10 left-0 glass px-4 py-2 rounded-xl text-sm flex items-center gap-2 border border-white/20 shadow-lg text-dark dark:text-white bg-white/80 dark:bg-transparent"
                    >
                        🚀 Tech Enthusiast
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

const About = () => {
    return (
        <section id="about" className="py-24 px-6 relative bg-gray-50 dark:bg-darker transition-colors duration-300">
            <div className="container mx-auto">
                <SectionTitle subtitle="About Me" title="Driven by curiosity." />
                
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass-card p-8 rounded-3xl relative overflow-hidden group border border-dark/5 dark:border-white/5 bg-white dark:bg-transparent shadow-xl"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-mint/20 blur-2xl rounded-full group-hover:bg-mint/30 transition-all"></div>
                        <h3 className="text-2xl font-display font-bold mb-4 text-dark dark:text-white">My Journey</h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                            As a first-year Honors student, my passion lies at the intersection of technology, design, and business. I believe in the power of a growth mindset, constantly learning new frameworks and methodologies to solve real-world problems.
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                            Beyond academics, I actively volunteer and engage in self-development. Whether I'm designing a user interface, editing a video, or writing code, my goal is to craft digital experiences that leave a lasting impact.
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="border border-dark/10 dark:border-white/10 rounded-xl p-4 text-center">
                                <h4 className="text-mint font-bold text-2xl">10+</h4>
                                <p className="text-xs text-gray-500 uppercase tracking-wide">Projects Done</p>
                            </div>
                            <div className="border border-dark/10 dark:border-white/10 rounded-xl p-4 text-center">
                                <h4 className="text-blue font-bold text-2xl">Honors</h4>
                                <p className="text-xs text-gray-500 uppercase tracking-wide">Program</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        {[
                            { title: 'Continuous Learner', desc: 'Always adapting to new tech.' },
                            { title: 'Creative Thinker', desc: 'Bringing ideas to life visually.' },
                            { title: 'Leadership & Teamwork', desc: 'Active in clubs and events.' }
                        ].map((item, i) => (
                            <div key={i} className="flex gap-4 items-start p-4 border-l-2 border-dark/10 dark:border-white/10 hover:border-mint transition-colors bg-white dark:bg-white/5 rounded-r-xl shadow-sm">
                                <div className="text-mint text-xl mt-1"><i className='bx bxs-check-circle'></i></div>
                                <div>
                                    <h4 className="font-bold mb-1 text-dark dark:text-white">{item.title}</h4>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

const Skills = () => {
    return (
        <section id="skills" className="py-24 px-6 relative">
            <div className="container mx-auto">
                <SectionTitle subtitle="My Expertise" title="Skills & Tools" />
                
                <div className="grid md:grid-cols-2 gap-12">
                    <div className="space-y-6">
                        {SKILLS.slice(0, 3).map((skill, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className="flex justify-between mb-2">
                                    <span className="flex items-center gap-2 font-medium text-dark dark:text-white">
                                        <i className={`${skill.icon} text-mint text-xl`}></i> {skill.name}
                                    </span>
                                    <span className="text-gray-500 text-sm">{skill.level}%</span>
                                </div>
                                <div className="h-2 w-full bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                                    <motion.div 
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${skill.level}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        className="h-full bg-gradient-to-r from-mint to-blue rounded-full"
                                    ></motion.div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    <div className="space-y-6">
                        {SKILLS.slice(3).map((skill, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className="flex justify-between mb-2">
                                    <span className="flex items-center gap-2 font-medium text-dark dark:text-white">
                                        <i className={`${skill.icon} text-blue text-xl`}></i> {skill.name}
                                    </span>
                                    <span className="text-gray-500 text-sm">{skill.level}%</span>
                                </div>
                                <div className="h-2 w-full bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                                    <motion.div 
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${skill.level}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        className="h-full bg-gradient-to-r from-blue to-mint rounded-full"
                                    ></motion.div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

const ExperienceAndEducation = () => {
    return (
        <section id="education" className="py-24 px-6 relative bg-gray-50 dark:bg-darker transition-colors duration-300">
            <div className="container mx-auto max-w-5xl">
                <SectionTitle subtitle="Academic & Beyond" title="Education & Experience" />
                
                <div className="grid md:grid-cols-2 gap-12">
                    {/* Education */}
                    <div>
                        <h3 className="text-2xl font-bold mb-8 text-dark dark:text-white flex items-center gap-2">
                            <i className='bx bxs-graduation text-mint'></i> Education
                        </h3>
                        <div className="relative border-l border-dark/20 dark:border-white/20 ml-4 md:ml-0 md:pl-8 space-y-12">
                            <motion.div 
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="relative"
                            >
                                <div className="absolute w-4 h-4 rounded-full bg-mint -left-[25px] md:-left-[41px] top-1 shadow-[0_0_10px_#00F2FE]"></div>
                                <h3 className="text-xl font-bold text-dark dark:text-white">B.S. in Computer Science</h3>
                                <p className="text-mint font-medium mb-2">University of Technology • 2023 - Present</p>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">First-year Honors student maintaining a 4.0 GPA. Relevant coursework: Data Structures, UI/UX Design, Web Technologies.</p>
                            </motion.div>
                            <motion.div 
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="relative"
                            >
                                <div className="absolute w-4 h-4 rounded-full bg-gray-400 -left-[25px] md:-left-[41px] top-1"></div>
                                <h3 className="text-xl font-bold text-dark dark:text-white">High School Diploma (Valedictorian)</h3>
                                <p className="text-gray-500 font-medium mb-2">Science & Tech Academy • 2019 - 2023</p>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">Graduated top of the class. President of the Robotics Club and editor of the school magazine.</p>
                            </motion.div>
                        </div>
                    </div>

                    {/* Experience */}
                    <div>
                        <h3 className="text-2xl font-bold mb-8 text-dark dark:text-white flex items-center gap-2">
                            <i className='bx bx-briefcase text-blue'></i> Experience
                        </h3>
                        <div className="relative border-l border-dark/20 dark:border-white/20 ml-4 md:ml-0 md:pl-8 space-y-12">
                            {EXPERIENCE.map((exp, i) => (
                                <motion.div 
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="relative"
                                >
                                    <div className="absolute w-4 h-4 rounded-full bg-blue -left-[25px] md:-left-[41px] top-1 shadow-[0_0_10px_#4FACFE]"></div>
                                    <h3 className="text-xl font-bold text-dark dark:text-white">{exp.title}</h3>
                                    <p className="text-blue font-medium mb-2">{exp.org} • {exp.period}</p>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm">{exp.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Services = () => {
    return (
        <section id="services" className="py-24 px-6 relative">
            <div className="container mx-auto">
                <SectionTitle subtitle="What I Offer" title="My Services" />
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SERVICES.map((service, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-card p-8 rounded-2xl border border-dark/5 dark:border-white/5 hover:border-mint/50 transition-colors bg-white dark:bg-transparent shadow-lg text-center group"
                        >
                            <div className="w-16 h-16 mx-auto bg-gray-50 dark:bg-white/5 rounded-full flex items-center justify-center text-3xl text-mint mb-6 group-hover:scale-110 transition-transform">
                                <i className={service.icon}></i>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-dark dark:text-white">{service.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm">{service.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Projects = () => {
    return (
        <section id="projects" className="py-24 px-6 relative bg-gray-50 dark:bg-darker transition-colors duration-300">
            <div className="container mx-auto">
                <SectionTitle subtitle="Portfolio" title="Featured Projects" />
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {PROJECTS.map((project, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="glass-card rounded-2xl overflow-hidden group border border-dark/5 dark:border-white/5 hover:border-mint/50 transition-colors bg-white dark:bg-transparent shadow-xl"
                        >
                            <div className="relative h-48 overflow-hidden">
                                <img src={project.img} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-dark/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                    <button className="w-10 h-10 rounded-full bg-white text-dark flex items-center justify-center hover:bg-mint transition-colors">
                                        <i className='bx bx-link-external'></i>
                                    </button>
                                    <button className="w-10 h-10 rounded-full bg-white text-dark flex items-center justify-center hover:bg-mint transition-colors">
                                        <i className='bx bxl-github' ></i>
                                    </button>
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2 text-dark dark:text-white">{project.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">{project.desc}</p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map(t => (
                                        <span key={t} className="text-xs px-2 py-1 rounded bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Certificates = () => {
    return (
        <section className="py-24 px-6 relative">
            <div className="container mx-auto max-w-5xl">
                <SectionTitle subtitle="Achievements" title="Certificates" />
                
                <div className="grid md:grid-cols-3 gap-6">
                    {CERTIFICATES.map((cert, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-card p-6 rounded-2xl border border-dark/5 dark:border-white/10 flex items-start gap-4 bg-white dark:bg-transparent shadow-md hover:shadow-xl transition-shadow"
                        >
                            <div className="text-3xl text-mint mt-1"><i className={cert.icon}></i></div>
                            <div>
                                <h3 className="font-bold text-dark dark:text-white leading-tight mb-1">{cert.title}</h3>
                                <p className="text-sm text-gray-500 mb-2">{cert.issuer}</p>
                                <span className="text-xs bg-mint/10 text-mint px-2 py-1 rounded-md">{cert.year}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Testimonials = () => {
    return (
        <section className="py-24 px-6 relative bg-gray-50 dark:bg-darker transition-colors duration-300 overflow-hidden">
            <div className="container mx-auto">
                <SectionTitle subtitle="Feedback" title="What People Say" />
                
                <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory no-scrollbar" style={{ scrollbarWidth: 'none' }}>
                    {TESTIMONIALS.map((test, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="min-w-[300px] md:min-w-[400px] snap-center glass-card p-8 rounded-2xl border border-dark/5 dark:border-white/5 bg-white dark:bg-transparent shadow-lg relative"
                        >
                            <i className='bx bxs-quote-alt-left text-4xl text-mint/20 absolute top-4 right-4'></i>
                            <p className="text-gray-600 dark:text-gray-300 italic mb-6 relative z-10">"{test.text}"</p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-mint to-blue flex items-center justify-center text-dark font-bold text-lg">
                                    {test.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-dark dark:text-white">{test.name}</h4>
                                    <p className="text-xs text-gray-500">{test.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Contact = () => {
    return (
        <section id="contact" className="py-24 px-6 relative">
            <div className="container mx-auto max-w-5xl">
                <SectionTitle subtitle="Get In Touch" title="Let's Work Together" />
                
                <div className="grid md:grid-cols-2 gap-12 bg-white dark:bg-white/5 p-8 md:p-12 rounded-3xl border border-dark/5 dark:border-white/10 relative overflow-hidden shadow-2xl">
                    <div className="absolute top-[-50%] right-[-50%] w-full h-full bg-mint/10 dark:bg-mint/5 blur-[100px] rounded-full z-0 pointer-events-none"></div>
                    
                    <div className="relative z-10">
                        <h3 className="text-2xl font-bold mb-4 text-dark dark:text-white">Drop a message</h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-8">Looking for an intern, freelance developer, or just want to chat? Fill out the form or reach out on my socials.</p>
                        
                        <div className="space-y-4 mb-8">
                            <div className="flex items-center gap-4 text-gray-600 dark:text-gray-300">
                                <div className="w-10 h-10 rounded-full glass border border-dark/10 flex items-center justify-center text-mint bg-gray-50 dark:bg-transparent">
                                    <i className='bx bx-envelope'></i>
                                </div>
                                hello@studentportfolio.com
                            </div>
                            <div className="flex items-center gap-4 text-gray-600 dark:text-gray-300">
                                <div className="w-10 h-10 rounded-full glass border border-dark/10 flex items-center justify-center text-blue bg-gray-50 dark:bg-transparent">
                                    <i className='bx bx-map' ></i>
                                </div>
                                Tech Campus, Innovation City
                            </div>
                        </div>

                        <div className="flex gap-4">
                            {['linkedin', 'github', 'facebook', 'whatsapp'].map((social) => (
                                <a key={social} href="#" className="w-12 h-12 rounded-full glass flex items-center justify-center text-xl text-gray-600 dark:text-gray-300 hover:text-mint hover:border-mint/50 transition-all bg-gray-50 dark:bg-transparent shadow-sm">
                                    <i className={`bx bxl-${social}`}></i>
                                </a>
                            ))}
                        </div>
                    </div>

                    <form className="relative z-10 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs text-gray-500 ml-1">Name</label>
                                <input type="text" className="w-full bg-gray-50 dark:bg-dark/50 border border-dark/10 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-mint transition-colors text-sm text-dark dark:text-white" placeholder="John Doe" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs text-gray-500 ml-1">Email</label>
                                <input type="email" className="w-full bg-gray-50 dark:bg-dark/50 border border-dark/10 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-mint transition-colors text-sm text-dark dark:text-white" placeholder="john@example.com" />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs text-gray-500 ml-1">Subject</label>
                            <input type="text" className="w-full bg-gray-50 dark:bg-dark/50 border border-dark/10 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-mint transition-colors text-sm text-dark dark:text-white" placeholder="Opportunity" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs text-gray-500 ml-1">Message</label>
                            <textarea rows="4" className="w-full bg-gray-50 dark:bg-dark/50 border border-dark/10 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-mint transition-colors text-sm resize-none text-dark dark:text-white" placeholder="Let's talk about..."></textarea>
                        </div>
                        <button type="button" className="w-full py-3 rounded-xl bg-dark text-white dark:bg-white dark:text-dark font-bold hover:bg-mint dark:hover:bg-mint transition-colors mt-4 shadow-lg">
                            Send Message <i className='bx bx-send ml-2'></i>
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

const Footer = () => (
    <footer className="py-8 border-t border-dark/10 dark:border-white/10 text-center text-gray-500 text-sm bg-gray-50 dark:bg-transparent">
        <p>© 2026 Alex Carter. Designed with 💡 and React.</p>
    </footer>
);

const CustomCursor = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        const updatePosition = (e) => setPosition({ x: e.clientX, y: e.clientY });
        const handleMouseLeave = () => setHidden(true);
        const handleMouseEnter = () => setHidden(false);

        window.addEventListener("mousemove", updatePosition);
        window.addEventListener("mouseleave", handleMouseLeave);
        window.addEventListener("mouseenter", handleMouseEnter);

        return () => {
            window.removeEventListener("mousemove", updatePosition);
            window.removeEventListener("mouseleave", handleMouseLeave);
            window.removeEventListener("mouseenter", handleMouseEnter);
        };
    }, []);

    if (window.innerWidth < 768) return null; // Hide on mobile

    return (
        <motion.div 
            className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-mint pointer-events-none z-[100] mix-blend-difference hidden md:block"
            animate={{ x: position.x - 16, y: position.y - 16, opacity: hidden ? 0 : 1 }}
            transition={{ type: "spring", damping: 30, stiffness: 200, mass: 0.5 }}
        >
            <div className="w-1 h-1 bg-mint rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
        </motion.div>
    );
};

const BackToTop = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => setVisible(window.scrollY > 500);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    if (!visible) return null;

    return (
        <motion.button 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-mint text-dark flex items-center justify-center text-2xl shadow-[0_0_15px_rgba(0,242,254,0.5)] z-40 hover:scale-110 transition-transform"
        >
            <i className='bx bx-up-arrow-alt'></i>
        </motion.button>
    );
};

const LoadingScreen = ({ onComplete }) => {
    return (
        <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-dark flex flex-col items-center justify-center"
        >
            <motion.div 
                animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-16 h-16 border-4 border-mint border-t-transparent rounded-full mb-4"
            ></motion.div>
            <h2 className="text-white font-display text-xl tracking-widest uppercase">Loading</h2>
        </motion.div>
    );
};

// --- Main App ---
const App = () => {
    const [isDark, setIsDark] = useState(true);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Theme init
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);

    useEffect(() => {
        // Simulate loading
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const toggleTheme = () => setIsDark(!isDark);

    return (
        <div className="font-sans">
            <AnimatePresence>
                {loading && <LoadingScreen key="loader" />}
            </AnimatePresence>
            
            {!loading && (
                <>
                    <CustomCursor />
                    <Navbar toggleTheme={toggleTheme} isDark={isDark} />
                    <main>
                        <Hero />
                        <About />
                        <Skills />
                        <ExperienceAndEducation />
                        <Services />
                        <Projects />
                        <Certificates />
                        <Testimonials />
                        <Contact />
                    </main>
                    <Footer />
                    <BackToTop />
                </>
            )}
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
