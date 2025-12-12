
export const siteData = {
  en: {
    nav: [
      { name: 'Home', href: '#home', icon: 'home' },
      { name: 'About', href: '#about', icon: 'user' },
      { name: 'Experience', href: '#experience', icon: 'briefcase' },
      { name: 'Skills', href: '#skills', icon: 'shapes' },
      { name: 'Projects', href: '#projects', icon: 'folderKanban' },
      { name: 'Certificates', href: '#certificates', icon: 'award' },
      { name: 'Books', href: '#books', icon: 'book' },
      { name: 'Gallery', href: '#gallery', icon: 'galleryHorizontal' },
      { name: 'Courses', href: '#courses', icon: 'youtube' },
      { name: 'Contact', href: '#contact', icon: 'mail' },
    ],
    hero: {
      initials: 'M . H',
      name: 'MAHMOUD OMAR HASSANI',
      subtitle: 'Management Information Systems Graduate | Full Stack Web Developer',
      caption: "Ambitious and practical MIS graduate with a strong foundation in Full Stack Development and AI. Proven track record of building 10+ deployed applications. Experienced in technical training and leadership.",
      cta: {
        cv: 'DOWNLOAD CV',
        whatsapp: 'CONTACT ON WHATSAPP',
      },
    },
    about: {
      title: 'About Me',
      imageAlt: 'Photo of Mahmoud Omar Hassani',
      bio: "Ambitious and practical Management Information Systems (MIS) graduate (2025) with a strong foundation in Full Stack Web Development and AI integration. Proven track record of building 10+ deployed web applications and platforms. Experienced in technical training and leadership, having instructed students in programming languages (Python, C#, SQL). Seeking to leverage strong technical skills, strategic planning abilities, and passion for continuous learning in a challenging IT or Software Development role.",
      roles: [
        { icon: 'grad', title: 'MIS Graduate', desc: 'Bachelor\'s in Management Information Systems.' },
        { icon: 'dev', title: 'Full Stack Developer', desc: 'Building robust web and mobile applications.' },
        { icon: 'instructor', title: 'Programming Instructor', desc: 'Teaching and mentoring aspiring coders.' },
      ],
    },
    experience: {
        title: "Professional Experience",
        list: [
            {
                role: "Programming Instructor",
                company: "Abaad Institute",
                date: "2024 – Present",
                points: [
                    "Delivered comprehensive training courses in Python, C++, C#, SQL, and Web Development (HTML, CSS).",
                    "Taught Windows Form applications and database management to diverse groups of students.",
                    "Mentored students in practical coding exercises, enhancing their problem-solving skills."
                ]
            },
            {
                role: "Educational Content Creator",
                company: "YouTube (Mahmoud Hassani Channel)",
                date: "2024 – Present",
                points: [
                    "Created and published technical tutorials focusing on programming and software development.",
                    "Built a community of learners by simplifying complex coding concepts."
                ]
            }
        ]
    },
    skills: {
      title: 'Skills',
      categories: [
        {
          name: 'Web Development',
          icon: 'web',
          skills: [
            { name: 'HTML', level: 85 },
            { name: 'CSS', level: 80 },
            { name: 'PHP', level: 70 },
            { name: 'ASP.NET', level: 65 },
          ],
        },
        {
          name: 'Programming & Databases',
          icon: 'programming',
          skills: [
            { name: 'Python', level: 80 },
            { name: 'SQL', level: 75 },
            { name: 'C#', level: 78 },
            { name: 'C++', level: 70 },
          ],
        },
        {
          name: 'Tools & Technologies',
          icon: 'tools',
          skills: [
            { name: 'Git & GitHub', level: 75 },
            { name: 'VS Code', level: 85 },
            { name: 'Visual Studio', level: 80 },
            { name: 'SQL Server Management Studio', level: 70 },
          ],
        },
        {
          name: 'Design',
          icon: 'design',
          skills: [
            { name: 'Photoshop', level: 70 },
            { name: 'UI/UX Basics', level: 65 },
            { name: 'Figma', level: 60 },
            { name: 'Microsoft Office', level: 80 },
          ],
        },
        {
          name: 'Soft Skills',
          icon: 'soft',
          skills: [
            { name: 'Leadership', level: 75 },
            { name: 'Communication', level: 80 },
            { name: 'Planning', level: 70 },
            { name: 'Teamwork', level: 75 },
          ],
        },
      ],
    },
    projects: {
        title: "Key Technical Projects",
        linkText: "Live Demo",
        list: [
            { id: "project_portfolio", title: "Mahmoud Al-Hasani Portfolio", title_ar: "ملف محمود الحسني الشخصي", description: "My personal portfolio website showcasing my projects, skills, and experience.", description_ar: "موقعي الشخصي الذي يعرض مشاريعي ومهاراتي وخبراتي.", tech: ["Next.js", "TypeScript", "Tailwind CSS"], link: "https://portfolio-mahmoud-hassani.vercel.app/" },
            { id: "project3", title: "Abaad Institute Website", title_ar: "موقع معهد أبعاد", description: "Comprehensive platform for course enrollment, trainer profiles, book sales, and institute information.", description_ar: "منصة شاملة لتسجيل الدورات، ملفات المدربين، مبيعات الكتب، ومعلومات المعهد.", tech: ["PHP", "MySQL", "Bootstrap"], link: "https://abaad-institute.vercel.app/" },   
            { id: "project2", title: "Nabd Jawhar", title_ar: "نبض جوهر", description: "Home healthcare service platform connecting patients with registered nurses for in-home medical care.", description_ar: "منصة خدمات رعاية صحية منزلية تربط المرضى بممرضين مسجلين للرعاية الطبية في المنزل.", tech: ["Next.js", "TypeScript", "PostgreSQL", "Zod"], link: "https://nabd-jawhar-app.vercel.app/" },

            { id: "project7", title: "Bashaib E-commerce", title_ar: "باشعيب للتجارة الإلكترونية", description: "E-commerce platform designed for selling motorcycles, spare parts, and accessories.", description_ar: "منصة تجارة إلكترونية مصممة لبيع الدراجات النارية وقطع الغيار والإكسسوارات.", tech: ["HTML", "CSS", "JavaScript"], link: "https://bashaib-ecommerce.vercel.app/" },
            { id: "project8", title: "Fioncah E-commerce", title_ar: "فيونكة للتجارة الإلكترونية", description: "Online store specializing in women’s accessories, clothing, and perfumes.", description_ar: "متجر إلكتروني متخصص في إكسسوارات النساء والملابس والعطور.", tech: ["React", "Vite", "TypeScript"], link: "https://fioncah-ecommerce.vercel.app/" },
            { id: "project5", title: "Organization Developer Batch", title_ar: "دفعة مطور المنظمات", description: "Documentation website for the MIS student cohort, featuring student profiles and project showcases.", description_ar: "موقع توثيقي لدفعة طلاب نظم المعلومات الإدارية، يضم ملفات الطلاب وعروض المشاريع.", tech: ["React", "Vite", "TypeScript"], link: "https://od10-mis.vercel.app/" },

            { id: "project1", title: "Aduai (Graduation Project)", title_ar: "أدعية (مشروع تخرج)", description: "An integrated educational platform powered by 40+ AI tools for academic research and student assistance.", description_ar: "منصة تعليمية متكاملة مدعومة بأكثر من 40 أداة ذكاء اصطناعي للبحث الأكاديمي ومساعدة الطلاب.", tech: ["Next.js", "TypeScript", "Firebase", "AI"], link: "https://aduai-graduation-project.vercel.app/" },
            { id: "project6", title: "Everest Company Site", title_ar: "موقع شركة إيفرست", description: "Corporate website showcasing services, courses, and programs for a media and advertising company.", description_ar: "موقع إلكتروني يعرض الخدمات والدورات والبرامج لشركة إعلام وإعلان.", tech: ["React", "Vite", "TypeScript"], link: "https://everest-sigma.vercel.app/" },
            { id: "project_wethaqq", title: "Wethaqq", title_ar: "وثّق", description: "A platform for documenting and verifying information, built with a modern tech stack.", description_ar: "منصة لتوثيق والتحقق من المعلومات، تم بناؤها باستخدام تقنيات حديثة.", tech: ["Next.js", "TypeScript", "Tailwind CSS"], link: "https://wathaq-logstic.vercel.app/" },

            { id: "project9", title: "Sakina Islamic Site", title_ar: "موقع سكينة الإسلامي", description: "Integrated Islamic platform featuring Quran recitation, Prophets' stories, Du'as, and religious inquiries.", description_ar: "منصة إسلامية متكاملة تضم تلاوة القرآن، قصص الأنبياء، أدعية، واستفسارات دينية.", tech: ["React", "Vite", "TypeScript"], link: "https://sakina-islam.vercel.app/" },
            { id: "project4", title: "Saqia Charity", title_ar: "جمعية سقيا الخيرية", description: "Charitable donation platform for mosques, integrating local payment processors for direct contributions.", description_ar: "منصة تبرعات خيرية للمساجد، مع دمج معالجات دفع محلية للتبرعات المباشرة.", tech: ["React", "Vite", "TypeScript"], link: "https://saqia-charity-app.vercel.app/" },
            { id: "project10", title: "Omqi Mobile App (UI/UX)", title_ar: "تطبيق الجوال عمقي (UI/UX)", description: "Mobile application UI design focused on enhancing user experience for financial service transactions.", description_ar: "تصميم واجهة مستخدم لتطبيق جوال يركز على تحسين تجربة المستخدم للمعاملات المالية.", tech: ["Figma", "React", "Vite"], link: "https://omqi-mobile-app.vercel.app/" },
        ]
    },
    education: {
        title: "Education",
        degree: "Bachelor of Management Information Systems (MIS)",
        university: "Hadramout University, College of Administrative Sciences",
        date: "2025",
        gpaLabel: "GPA",
        gpa: "86.12% (Very Good)"
    },
    languages: {
        title: "Languages",
        list: [
            { name: "Arabic", level: "Native" },
            { name: "English", level: "Good" }
        ]
    },
    certificates: {
        title: "Certificates",
        list: [
            { id: "cert_biz_8", title: "SDG Strategy", provider: "ESCWA, UNICEF & UNDP", date: "Not specified", category: "Business & Digital" },
            { id: "cert_admin_1", title: "Career Essentials in System Administration", provider: "Microsoft & LinkedIn", date: "2023", category: "System & Office" },            
            { id: "cert_other_2", title: "Effective Websites", provider: "HP LIFE / HP Foundation", date: "2023", category: "Personal Dev" },

            { id: "cert_ai_1", title: "Elements of AI", provider: "University of Helsinki & MinnaLearn", date: "2023", category: "AI & ML" },
            { id: "cert_biz_2", title: "Digital Marketing Fundamentals", provider: "Google IAB Europe Endorsed", date: "2023", category: "Business & Digital" },
            { id: "cert_biz_1", title: "Business Analytics with Excel", provider: "Skillup by Simplilearn", date: "2023", category: "Business & Digital" },

            { id: "cert_other_1", title: "Smart Cities", provider: "Open University", date: "2023", category: "Personal Dev" },
            { id: "cert_other_5", title: "Stress Control", provider: "Seattle International Institute For Training", date: "2023", category: "Personal Dev" },
            { id: "cert_dev_2", title: "Full HTML in Arabic", provider: "M3aarf Platform", date: "2023", category: "Web Dev" },

            { id: "cert_ai_2", title: "AI for Everyone (AI4E)", provider: "Mahara-Tech / ITI (Ministry of Communications)", date: "2025", category: "AI & ML" },
            { id: "cert_ai_3", title: "One Million Prompters Initiative", provider: "Dubai Future Foundation / Dubai Centre for Artificial Intelligence", date: "Not specified", category: "AI & ML" },
            { id: "cert_ai_4", title: "Git up with Git and Github", provider: "Mind Luster", date: "2025", category: "AI & ML" },

            { id: "cert_admin_6", title: "Google Drive Intro (Level 1)", provider: "appsevents", date: "2023", category: "System & Office" },
            { id: "cert_admin_2", title: "ICDL Base", provider: "Edraak", date: "2025", category: "System & Office" },
            { id: "cert_other_6", title: "Go.Data / Field Data Collection & Contact Tracing", provider: "WHO", date: "2023", category: "Personal Dev" },
           
            { id: "cert_dev_1", title: "Introduction to C++", provider: "Sololearn", date: "2023", category: "Web Dev" },
            { id: "cert_cyber_4", title: "Cybercrime", provider: "Dawrat Platform", date: "2023", category: "Cybersecurity" },
            { id: "cert_admin_4", title: "Microsoft Advanced Excel Quiz", provider: "ITronix Solutions", date: "2023", category: "System & Office" },
           
            { id: "cert_dev_3", title: "Digital Transformation & Tech Future", provider: "Sadeem", date: "2023", category: "Web Dev" },
            { id: "cert_cyber_1", title: "Malware Analysis Fundamentals", provider: "Mahara-Tech / ITI Platform", date: "2023", category: "Cybersecurity" },
            { id: "cert_admin_7", title: "Google Sites Intro (Level 1)", provider: "appsevents", date: "Not specified", category: "System & Office" },

            { id: "cert_cyber_2", title: "Cybersecurity Awareness", provider: "Edlal Platform", date: "2023", category: "Cybersecurity" },
            { id: "cert_cyber_3", title: "Introduction to Networks", provider: "Edraak", date: "2023", category: "Cybersecurity" },
            { id: "cert_admin_3", title: "Computer Essentials", provider: "Edraak", date: "2025", category: "System & Office" },
            { id: "cert_admin_8", title: "PowerPoint 2013 Skills", provider: "Nadrus.com", date: "2023", category: "System & Office" },
            { id: "cert_biz_3", title: "Principles of Business", provider: "Kursat Platform", date: "2023", category: "Business & Digital" },
            { id: "cert_biz_4", title: "Business Model Basics", provider: "Rwaq", date: "2023", category: "Business & Digital" },
            { id: "cert_biz_5", title: "Design Thinking", provider: "Forsa", date: "2023", category: "Business & Digital" },
            { id: "cert_biz_6", title: "Online Selling", provider: "HP LIFE / HP Foundation", date: "2023", category: "Business & Digital" },
            { id: "cert_biz_7", title: "Work Efficiency", provider: "Edlal", date: "2023", category: "Business & Digital" },
            { id: "cert_other_3", title: "Strategic Planning", provider: "Sadeem", date: "2023", category: "Personal Dev" },
            { id: "cert_admin_5", title: "Google Admin Console - Level 1", provider: "appsevents", date: "Not specified", category: "System & Office" }, 
            { id: "cert_other_4", title: "Adobe Photoshop", provider: "Twa Courses", date: "2023", category: "Personal Dev" },
        ]
    },
    books: {
        title: "My Books",
        authorLabel: "By",
        pagesLabel: "pages",
        cta: "Order via WhatsApp",
        whatsappMessage: "Hello, I want to order the book: [Book Title]. My name is ",
        list: [
            { id: "book_python", title: "Python Basics for Beginners", description: "A simple and practical introduction to learning the basics of the Python language with practical examples suitable for beginners.", author: "Eng. Mahmoud Al-Hassani", pages: 135, rating: 4.9 },
            { id: "book_sql", title: "SQL Databases", description: "A practical explanation of SQL concepts, creating tables, queries, and dealing with databases step by step.", author: "Eng. Mahmoud Al-Hassani", pages: 107, rating: 4.8 },
            { id: "book_winforms", title: "Visual Programming - Windows Forms", description: "Your guide to learning how to design graphical interfaces and connect them to code using Windows Forms.", author: "Eng. Mahmoud Al-Hassani", pages: 105, rating: 4.7 },
            { id: "book_csharp_console", title: "Learn Programming Basics - Console (C#)", description: "Learn the basics of programming in C# through console applications in a simple and clear way.", author: "Eng. Mahmoud Al-Hassani", pages: 133, rating: 4.8 },
        ]
    },
    gallery: {
        title: "Training Gallery",
        imageAlt: "Photo from a training session"
    },
    courses: {
        title: "My YouTube Channel & Courses",
        cta: "Watch on YouTube",
        channel: {
            id: "channel_main",
            title: "Mahmoud Code - Educational Channel",
            description: "My channel is dedicated to simplifying programming and development concepts. I share tutorials and courses on various technologies to help build the next generation of developers. Subscribe to stay updated!",
            link: "https://www.youtube.com/@mahmoud_code",
        },
        list: [
            { id: "course_os", title: "Operating Systems Course - Ubuntu", description: "Learn the basics of the Ubuntu operating system, how to use the terminal, and manage files.", link: "https://youtube.com/playlist?list=PLBqHNq4xMtKbvnceyc0XIKjCGeeP8PjtV", featured: false, rating: 5 },
            { id: "course_csharp", title: "C# Programming Fundamentals", description: "Start your programming journey by learning variables, loops, conditions, and functions in C#.", link: "https://youtube.com/playlist?list=PLBqHNq4xMtKaS3omNaEGCos8igXSP3wTK", featured: false, rating: 5 },
            { id: "course_winforms", title: "Visual Programming Course - Windows Forms", description: "Learn to design professional graphical interfaces and connect them to code using C#.", link: "https://youtube.com/playlist?list=PLBqHNq4xMtKZu1Zfpl7dUTM7OPjWtvERf", featured: false, rating: 4 },
            { id: "course_web", title: "Intro to Web - HTML + CSS", description: "The basics of building web pages and styling them using HTML and CSS in a simple and clear way.", link: "https://youtube.com/playlist?list=PLBqHNq4xMtKaMSF0YMx7xCzc2Eu79IDiv", featured: false, rating: 4 },
            { id: "course_sql", title: "Intro to Databases - SQL", description: "Learn how to create databases, execute queries, and work with tables.", link: "https://youtube.com/playlist?list=PLBqHNq4xMtKYorFE5tCByMEPYs4odgN5n", featured: false, rating: 5 },
            { id: "course_misc", title: "Miscellaneous Tech Tutorials", description: "A variety of quick and practical technical lessons in multiple fields.", link: "https://youtube.com/playlist?list=PLBqHNq4xMtKa8eUleU43wcY23Exhvhbkt", featured: false, rating: 4.3 },
        ]
    },
    contact: {
        title: "Get in Touch",
        info: {
            title: "Contact Information",
            description: "Feel free to reach out to me for collaborations, inquiries, or just to say hi! I'm always open to discussing new projects and ideas.",
            email: "pr.mahmoud.20@gmail.com",
            phone: "+967 775 258 830",
            location: "Hadramout, Yemen",
        },
        form: {
            name: "Full Name",
            email: "Email Address",
            message: "Your Message",
            submit: "Send Message",
            whatsapp: "Chat on WhatsApp",
            validation: {
                name: "Name must be at least 2 characters.",
                email: "Invalid email address.",
                message: "Message must be at least 10 characters.",
            },
            toast: {
                title: "Message Sent!",
                description: "Thank you for reaching out. I'll get back to you soon.",
            }
        }
    },
    footer: {
        copyright: "Mahmoud Omar Hassani. All rights reserved."
    },
    socialLinks: [
      { name: "GitHub", icon: "github", url: "https://github.com/alqaysar217" },
      { name: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/mahmoudhassani/" },
      { name: "YouTube", icon: "youtube", url: "https://www.youtube.com/@mahmoud_code" },
      { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/mahmoud_codes/" },
    ],
  },
  ar: {
    nav: [
      { name: 'الرئيسية', href: '#home', icon: 'home' },
      { name: 'عني', href: '#about', icon: 'user' },
      { name: 'الخبرة', href: '#experience', icon: 'briefcase' },
      { name: 'المهارات', href: '#skills', icon: 'shapes' },
      { name: 'المشاريع', href: '#projects', icon: 'folderKanban' },
      { name: 'الشهادات', href: '#certificates', icon: 'award' },
      { name: 'الكتب', href: '#books', icon: 'book' },
      { name: 'المعرض', href: '#gallery', icon: 'galleryHorizontal' },
      { name: 'الدورات', href: '#courses', icon: 'youtube' },
      { name: 'تواصل', href: '#contact', icon: 'mail' },
    ],
    hero: {
      initials: 'م . ح',
      name: 'محمود عمر حساني',
      subtitle: 'خريج نظم معلومات إدارية | مطور ويب متكامل',
      caption: 'خريج نظم معلومات إدارية طموح وعملي ولدي أساس قوي في تطوير الويب المتكامل والذكاء الاصطناعي. سجل حافل ببناء أكثر من 10 تطبيقات منشورة. لدي خبرة في التدريب الفني والقيادة.',
      cta: {
        cv: 'تحميل السيرة الذاتية',
        whatsapp: 'تواصل عبر واتساب',
      },
    },
    about: {
      title: 'عني',
      imageAlt: 'صورة محمود عمر حساني',
      bio: 'خريج نظم معلومات إدارية (2025) طموح وعملي، ولدي أساس قوي في تطوير الويب المتكامل وتكامل الذكاء الاصطناعي. سجل حافل ببناء أكثر من 10 تطبيقات ومنصات ويب تم نشرها. لدي خبرة في التدريب الفني والقيادة، حيث قمت بتدريب الطلاب على لغات البرمجة (Python، C#، SQL). أسعى إلى الاستفادة من المهارات التقنية القوية، وقدرات التخطيط الاستراتيجي، والشغف بالتعلم المستمر في دور مليء بالتحديات في مجال تكنولوجيا المعلومات أو تطوير البرمجيات.',
      roles: [
        { icon: 'grad', title: 'خريج نظم معلومات إدارية', desc: 'بكالوريوس في نظم المعلومات الإدارية.' },
        { icon: 'dev', title: 'مطور ويب متكامل', desc: 'بناء تطبيقات ويب وموبايل قوية.' },
        { icon: 'instructor', title: 'مدرب برمجة', desc: 'تعليم وتوجيه المبرمجين الطموحين.' },
      ],
    },
    experience: {
        title: "الخبرة المهنية",
        list: [
            {
                role: "مدرب برمجة",
                company: "معهد أبعاد",
                date: "2024 – الآن",
                points: [
                    "قدمت دورات تدريبية شاملة في Python, C++, C#, SQL, وتطوير الويب (HTML, CSS).",
                    "درّست تطبيقات Windows Form وإدارة قواعد البيانات لمجموعات متنوعة من الطلاب.",
                    "وجهت الطلاب في تمارين برمجية عملية، مما عزز مهاراتهم في حل المشكلات."
                ]
            },
            {
                role: "صانع محتوى تعليمي",
                company: "يوتيوب (قناة محمود حسني)",
                date: "2024 – الآن",
                points: [
                    "أنشأت ونشرت دروسًا فنية تركز على البرمجة وتطوير البرمجيات.",
                    "بنيت مجتمعًا من المتعلمين من خلال تبسيط مفاهيم البرمجة المعقدة."
                ]
            }
        ]
    },
    skills: {
      title: 'المهارات',
      categories: [
        {
          name: 'تطوير الويب',
          icon: 'web',
          skills: [
            { name: 'HTML', level: 85 },
            { name: 'CSS', level: 80 },
            { name: 'PHP', level: 70 },
            { name: 'ASP.NET', level: 65 },
          ],
        },
        {
          name: 'البرمجة وقواعد البيانات',
          icon: 'programming',
          skills: [
            { name: 'Python', level: 80 },
            { name: 'SQL', level: 75 },
            { name: 'C#', level: 78 },
            { name: 'C++', level: 70 },
          ],
        },
        {
          name: 'الأدوات والتقنيات',
          icon: 'tools',
          skills: [
            { name: 'Git & GitHub', level: 75 },
            { name: 'VS Code', level: 85 },
            { name: 'Visual Studio', level: 80 },
            { name: 'SQL Server Management Studio', level: 70 },
          ],
        },
        {
          name: 'التصميم',
          icon: 'design',
          skills: [
            { name: 'Photoshop', level: 70 },
            { name: 'أساسيات UI/UX', level: 65 },
            { name: 'Figma', level: 60 },
            { name: 'Microsoft Office', level: 80 },
          ],
        },
        {
          name: 'المهارات الشخصية',
          icon: 'soft',
          skills: [
            { name: 'القيادة', level: 75 },
            { name: 'التواصل', level: 80 },
            { name: 'التخطيط', level: 70 },
            { name: 'العمل الجماعي', level: 75 },
          ],
        },
      ],
    },
    projects: {
        title: "أبرز المشاريع التقنية",
        linkText: "عرض مباشر",
        list: [
            { id: "project_portfolio", title: "Mahmoud Al-Hasani Portfolio", title_ar: "ملف محمود الحسني الشخصي", description: "My personal portfolio website showcasing my projects, skills, and experience.", description_ar: "موقعي الشخصي الذي يعرض مشاريعي ومهاراتي وخبراتي.", tech: ["Next.js", "TypeScript", "Tailwind CSS"], link: "https://protofilo.mahmoud.vecel.app/" },
            { id: "project_wethaqq", title: "Wethaqq", title_ar: "وثّق", description: "A platform for documenting and verifying information, built with a modern tech stack.", description_ar: "منصة لتوثيق والتحقق من المعلومات، تم بناؤها باستخدام تقنيات حديثة.", tech: ["Next.js", "TypeScript", "Tailwind CSS"], link: "https://protofilo.mahmoud.vecel.app/" },
            { id: "project3", title: "Abaad Institute Website", title_ar: "موقع معهد أبعاد", description: "Comprehensive platform for course enrollment, trainer profiles, book sales, and institute information.", description_ar: "منصة شاملة لتسجيل الدورات، ملفات المدربين، مبيعات الكتب، ومعلومات المعهد.", tech: ["PHP", "MySQL", "Bootstrap"], link: "https://abaad-institute.vercel.app/" },
            { id: "project2", title: "Nabd Jawhar", title_ar: "نبض جوهر", description: "Home healthcare service platform connecting patients with registered nurses for in-home medical care.", description_ar: "منصة خدمات رعاية صحية منزلية تربط المرضى بممرضين مسجلين للرعاية الطبية في المنزل.", tech: ["Next.js", "TypeScript", "PostgreSQL", "Zod"], link: "https://nabd-jawhar.vercel.app/" },
            { id: "project6", title: "Everest Company Site", title_ar: "موقع شركة إيفرست", description: "Corporate website showcasing services, courses, and programs for a media and advertising company.", description_ar: "موقع إلكتروني يعرض الخدمات والدورات والبرامج لشركة إعلام وإعلان.", tech: ["React", "Vite", "TypeScript"], link: "https://everest-sigma.vercel.app/" },
            { id: "project7", title: "Bashaib E-commerce", title_ar: "باشعيب للتجارة الإلكترونية", description: "E-commerce platform designed for selling motorcycles, spare parts, and accessories.", description_ar: "منصة تجارة إلكترونية مصممة لبيع الدراجات النارية وقطع الغيار والإكسسوارات.", tech: ["HTML", "CSS", "JavaScript"], link: "https://bashaib-ecommerce.vercel.app/" },
            { id: "project5", title: "Organization Developer Batch", title_ar: "دفعة مطور المنظمات", description: "Documentation website for the MIS student cohort, featuring student profiles and project showcases.", description_ar: "موقع توثيقي لدفعة طلاب نظم المعلومات الإدارية، يضم ملفات الطلاب وعروض المشاريع.", tech: ["React", "Vite", "TypeScript"], link: "https://od10-mis.vercel.app/" },
            { id: "project8", title: "Fioncah E-commerce", title_ar: "فيونكة للتجارة الإلكترونية", description: "Online store specializing in women’s accessories, clothing, and perfumes.", description_ar: "متجر إلكتروني متخصص في إكسسوارات النساء والملابس والعطور.", tech: ["React", "Vite", "TypeScript"], link: "https://fioncah-ecommerce.vercel.app/" },
            { id: "project1", title: "Aduai (Graduation Project)", title_ar: "أدعية (مشروع تخرج)", description: "An integrated educational platform powered by 40+ AI tools for academic research and student assistance.", description_ar: "منصة تعليمية متكاملة مدعومة بأكثر من 40 أداة ذكاء اصطناعي للبحث الأكاديمي ومساعدة الطلاب.", tech: ["Next.js", "TypeScript", "Firebase", "AI"], link: "https://aduai.vercel.app/" },
            { id: "project9", title: "Sakina Islamic Site", title_ar: "موقع سكينة الإسلامي", description: "Integrated Islamic platform featuring Quran recitation, Prophets' stories, Du'as, and religious inquiries.", description_ar: "منصة إسلامية متكاملة تضم تلاوة القرآن، قصص الأنبياء، أدعية، واستفسارات دينية.", tech: ["React", "Vite", "TypeScript"], link: "https://sakina-islam.vercel.app/" },
            { id: "project4", title: "Saqia Charity", title_ar: "جمعية سقيا الخيرية", description: "Charitable donation platform for mosques, integrating local payment processors for direct contributions.", description_ar: "منصة تبرعات خيرية للمساجد، مع دمج معالجات دفع محلية للتبرعات المباشرة.", tech: ["React", "Vite", "TypeScript"], link: "https://saqia-charity-app.vercel.app/" },
            { id: "project10", title: "Omqi Mobile App (UI/UX)", title_ar: "تطبيق الجوال عمقي (UI/UX)", description: "Mobile application UI design focused on enhancing user experience for financial service transactions.", description_ar: "تصميم واجهة مستخدم لتطبيق جوال يركز على تحسين تجربة المستخدم للمعاملات المالية.", tech: ["Figma", "React", "Vite"], link: "https://omqi-mobile-app.vercel.app/" },
        ]
    },
    education: {
        title: "التعليم",
        degree: "بكالوريوس في نظم المعلومات الإدارية (MIS)",
        university: "جامعة حضرموت، كلية العلوم الإدارية",
        date: "2025",
        gpaLabel: "المعدل",
        gpa: "86.12% (جيد جداً)"
    },
    languages: {
        title: "اللغات",
        list: [
            { name: "العربية", level: "اللغة الأم" },
            { name: "الإنجليزية", level: "جيد" }
        ]
    },
    certificates: {
        title: "الشهادات",
        list: [
            { id: "cert_ai_1", title: "عناصر الذكاء الاصطناعي", provider: "جامعة هلسنكي و MinnaLearn", date: "2023", category: "AI & ML" },
            { id: "cert_ai_2", title: "الذكاء الاصطناعي للجميع", provider: "مهارة-تك / ITI (وزارة الاتصالات)", date: "2025", category: "AI & ML" },
            { id: "cert_ai_3", title: "مبادرة مليون مبرمج أوامر", provider: "مؤسسة دبي للمستقبل / مركز دبي للذكاء الاصطناعي", date: "غير محدد", category: "AI & ML" },
            { id: "cert_ai_4", title: "Git and Github", provider: "Mind Luster", date: "2025", category: "AI & ML" },
            { id: "cert_dev_1", title: "مقدمة في C++", provider: "Sololearn", date: "2023", category: "Web Dev" },
            { id: "cert_dev_2", title: "HTML الكامل باللغة العربية", provider: "منصة معارف", date: "2023", category: "Web Dev" },
            { id: "cert_dev_3", title: "التحول الرقمي ومستقبل التكنولوجيا", provider: "سديم", date: "2023", category: "Web Dev" },
            { id: "cert_cyber_1", title: "أساسيات تحليل البرمجيات الخبيثة", provider: "منصة مهارة-تك / ITI", date: "2023", category: "Cybersecurity" },
            { id: "cert_cyber_2", title: "الوعي بالأمن السيبراني", provider: "منصة إدلال", date: "2023", category: "Cybersecurity" },
            { id: "cert_cyber_3", title: "مقدمة في الشبكات", provider: "إدراك", date: "2023", category: "Cybersecurity" },
            { id: "cert_cyber_4", title: "الجرائم الإلكترونية", provider: "منصة دورات", date: "2023", category: "Cybersecurity" },
            { id: "cert_admin_1", title: "أساسيات مهنة إدارة النظم", provider: "مايكروسوفت و لينكد إن", date: "2023", category: "System & Office" },
            { id: "cert_admin_2", title: "ICDL Base", provider: "إدراك", date: "2025", category: "System & Office" },
            { id: "cert_admin_3", title: "أساسيات الحاسوب", provider: "إدراك", date: "2025", category: "System & Office" },
            { id: "cert_admin_4", title: "اختبار Excel المتقدم من مايكروسوفت", provider: "ITronix Solutions", date: "2023", category: "System & Office" },
            { id: "cert_admin_5", title: "وحدة تحكم المشرف في Google - المستوى 1", provider: "appsevents", date: "غير محدد", category: "System & Office" },
            { id: "cert_admin_6", title: "مقدمة في جوجل درايف (المستوى 1)", provider: "appsevents", date: "2023", category: "System & Office" },
            { id: "cert_admin_7", title: "مقدمة في مواقع جوجل (المستوى 1)", provider: "appsevents", date: "غير محدد", category: "System & Office" },
            { id: "cert_admin_8", title: "مهارات PowerPoint 2013", provider: "Nadrus.com", date: "2023", category: "System & Office" },
            { id: "cert_biz_1", title: "تحليل الأعمال باستخدام Excel", provider: "Skillup by Simplilearn", date: "2023", category: "Business & Digital" },
            { id: "cert_biz_2", title: "أساسيات التسويق الرقمي", provider: "معتمدة من Google IAB Europe", date: "2023", category: "Business & Digital" },
            { id: "cert_biz_3", title: "مبادئ الأعمال", provider: "منصة كورسات", date: "2023", category: "Business & Digital" },
            { id: "cert_biz_4", title: "أساسيات نموذج العمل التجاري", provider: "رواق", date: "2023", category: "Business & Digital" },
            { id: "cert_biz_5", title: "التفكير التصميمي", provider: "فرصة", date: "2023", category: "Business & Digital" },
            { id: "cert_biz_6", title: "البيع عبر الإنترنت", provider: "HP LIFE / HP Foundation", date: "2023", category: "Business & Digital" },
            { id: "cert_biz_7", title: "كفاءة العمل", provider: "إدلال", date: "2023", category: "Business & Digital" },
            { id: "cert_biz_8", title: "استراتيجية أهداف التنمية المستدامة", provider: "ESCWA, UNICEF & UNDP", date: "غير محدد", category: "Business & Digital" },
            { id: "cert_other_1", title: "المدن الذكية", provider: "الجامعة المفتوحة", date: "2023", category: "Personal Dev" },
            { id: "cert_other_2", title: "مواقع الويب الفعالة", provider: "HP LIFE / HP Foundation", date: "2023", category: "Personal Dev" },
            { id: "cert_other_3", title: "التخطيط الاستراتيجي", provider: "سديم", date: "2023", category: "Personal Dev" },
            { id: "cert_other_4", "title": "أدوبي فوتوشوب", provider: "Twa Courses", date: "2023", category: "Personal Dev" },
            { id: "cert_other_5", title: "التحكم في التوتر", provider: "معهد سياتل الدولي للتدريب", date: "2023", category: "Personal Dev" },
            { id: "cert_other_6", title: "جمع البيانات الميدانية وتتبع جهات الاتصال", provider: "منظمة الصحة العالمية", date: "2023", category: "Personal Dev" },
        ]
    },
    books: {
        title: "كتبي",
        authorLabel: "تأليف",
        pagesLabel: "صفحة",
        cta: "اطلب عبر واتساب",
        whatsappMessage: "مرحباً، أريد طلب كتاب: [Book Title]. اسمي هو ",
        list: [
            { id: "book_python", title: "أساسيات بايثون للمبتدئين", description: "مدخل مبسط وعملي لتعلم أساسيات لغة بايثون مع أمثلة تطبيقية مناسبة للمبتدئين.", author: "م. محمود الحسني", pages: 135, rating: 4.9 },
            { id: "book_sql", title: "قواعد البيانات SQL", description: "شرح عملي لمفاهيم SQL، إنشاء الجداول، الاستعلامات، والتعامل مع قواعد البيانات خطوة بخطوة.", author: "م. محمود الحسني", pages: 107, rating: 4.8 },
            { id: "book_winforms", title: "البرمجة المرئية Windows Forms", description: "دليلك لتعلم تصميم الواجهات الرسومية وربطها بالكود باستخدام Windows Forms.", author: "م. محمود الحسني", pages: 105, rating: 4.7 },
            { id: "book_csharp_console", title: "تعلم أساسيات البرمجة Console (C#)", description: "تعلم أساسيات البرمجة بلغة C# عبر تطبيقات الكونسول بشكل مبسط وواضح.", author: "م. محمود الحسني", pages: 133, rating: 4.8 },
        ]
    },
    gallery: {
        title: "معرض التدريب",
        imageAlt: "صورة من جلسة تدريبية"
    },
    courses: {
        title: "قناتي على يوتيوب ودوراتي",
        cta: "شاهد على يوتيوب",
        channel: {
            id: "channel_main",
            title: "محمود كود - قناة تعليمية",
            description: "قناتي مخصصة لتبسيط مفاهيم البرمجة والتطوير. أشارك دروسًا ودورات في تقنيات مختلفة للمساعدة في بناء الجيل القادم من المطورين. اشترك لتبقى على اطلاع!",
            link: "https://www.youtube.com/@mahmoud_code",
        },
        list: [
            { id: "course_os", title: "كورس نظم تشغيل – أوبونتو", description: "تعلم أساسيات نظام تشغيل أوبونتو وكيفية التعامل مع الطرفية وإدارة الملفات.", link: "https://youtube.com/playlist?list=PLBqHNq4xMtKbvnceyc0XIKjCGeeP8PjtV", featured: false, rating: 5 },
            { id: "course_csharp", title: "أساسيات البرمجة بلغة C#", description: "ابدأ رحلتك في البرمجة بتعلم المتغيرات، الحلقات، الشروط، والدوال بلغة #C.", link: "https://youtube.com/playlist?list=PLBqHNq4xMtKaS3omNaEGCos8igXSP3wTK", featured: false, rating: 5 },
            { id: "course_winforms", title: "كورس البرمجة المرئية – Windows Forms", description: "تعلم تصميم واجهات رسومية احترافية وربطها بالكود باستخدام C#.", link: "https://youtube.com/playlist?list=PLBqHNq4xMtKZu1Zfpl7dUTM7OPjWtvERf", featured: false, rating: 4 },
            { id: "course_web", title: "مقدمة في الويب – HTML + CSS", description: "أساسيات بناء صفحات الويب والتصميم باستخدام HTML و CSS بطريقة بسيطة وواضحة.", link: "https://youtube.com/playlist?list=PLBqHNq4xMtKaMSF0YMx7xCzc2Eu79IDiv", featured: false, rating: 4 },
            { id: "course_sql", title: "مقدمة قواعد البيانات – SQL", description: "تعلم كيفية إنشاء قواعد البيانات، تنفيذ الاستعلامات، والتعامل مع الجداول.", link: "https://youtube.com/playlist?list=PLBqHNq4xMtKYorFE5tCByMEPYs4odgN5n", featured: false, rating: 5 },
            { id: "course_misc", title: "دروس تقنية متنوعة", description: "مجموعة متنوعة من الدروس التقنية في مجالات متعددة بشكل عملي وسريع.", link: "https://youtube.com/playlist?list=PLBqHNq4xMtKa8eUleU43wcY23Exhvhbkt", featured: false, rating: 4.3 },
        ]
    },
    contact: {
        title: "تواصل معي",
        info: {
            title: "معلومات التواصل",
            description: "لا تتردد في التواصل معي للتعاون أو الاستفسارات أو حتى لإلقاء التحية! أنا منفتح دائمًا لمناقشة المشاريع والأفكار الجديدة.",
            email: "pr.mahmoud.20@gmail.com",
            phone: "+967 775 258 830",
            location: "حضرموت، اليمن",
        },
        form: {
            name: "الاسم الكامل",
            email: "البريد الإلكتروني",
            message: "رسالتك",
            submit: "إرسال الرسالة",
            whatsapp: "محادثة عبر واتساب",
            validation: {
                name: "يجب أن يتكون الاسم من حرفين على الأقل.",
                email: "بريد إلكتروني غير صالح.",
                message: "يجب أن تتكون الرسالة من 10 أحرف على الأقل.",
            },
            toast: {
                title: "تم إرسال الرسالة!",
                description: "شكراً لتواصلك. سأرد عليك قريباً.",
            }
        }
    },
    footer: {
        copyright: "محمود عمر حساني. جميع الحقوق محفوظة."
    },
    socialLinks: [
      { name: "GitHub", icon: "github", url: "https://github.com/alqaysar217" },
      { name: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/mahmoudhassani/" },
      { name: "YouTube", icon: "youtube", url: "https://www.youtube.com/@mahmoud_code" },
      { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/mahmoud_codes/" },
    ],
  },
};

    

    

    






    