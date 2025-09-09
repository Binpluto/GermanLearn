// Global variables
let currentLevel = null;
let currentContent = null;
let currentLanguage = 'zh';

// Points and learning tracking system
let userPoints = parseInt(localStorage.getItem('userPoints')) || 0;
let userLevel = parseInt(localStorage.getItem('userLevel')) || 1;
let studyStartTime = null;
let totalStudyTime = parseInt(localStorage.getItem('totalStudyTime')) || 0; // in minutes

// Points system configuration
const POINTS_CONFIG = {
    reading: {
        B1: { basePoints: 10, timeMultiplier: 2 },
        B2: { basePoints: 15, timeMultiplier: 3 },
        C1: { basePoints: 20, timeMultiplier: 4 },
        C2: { basePoints: 25, timeMultiplier: 5 }
    },
    listening: {
        B1: { basePoints: 12, timeMultiplier: 2.5 },
        B2: { basePoints: 18, timeMultiplier: 3.5 },
        C1: { basePoints: 24, timeMultiplier: 4.5 },
        C2: { basePoints: 30, timeMultiplier: 5.5 }
    },
    workplace: {
        B1: { basePoints: 15, timeMultiplier: 3 },
        B2: { basePoints: 22, timeMultiplier: 4 },
        C1: { basePoints: 30, timeMultiplier: 5 },
        C2: { basePoints: 35, timeMultiplier: 6 }
    }
};

// Points and learning tracking functions
function startStudySession() {
    studyStartTime = Date.now();
}

function endStudySession(category, difficulty) {
    if (!studyStartTime) return;
    
    const studyDuration = Math.floor((Date.now() - studyStartTime) / 60000); // in minutes
    const earnedPoints = calculatePoints(category, difficulty, studyDuration);
    
    addPoints(earnedPoints);
    addStudyTime(studyDuration);
    
    studyStartTime = null;
    
    // Show points earned notification
    showNotification(`学习完成！获得 ${earnedPoints} 积分，学习时长 ${studyDuration} 分钟`, 'success');
}

function calculatePoints(category, difficulty, minutes) {
    const config = POINTS_CONFIG[category] && POINTS_CONFIG[category][difficulty];
    if (!config) return 10; // default points
    
    const basePoints = config.basePoints;
    const timeBonus = Math.floor(minutes * config.timeMultiplier);
    
    return basePoints + timeBonus;
}

function addPoints(points) {
    userPoints += points;
    localStorage.setItem('userPoints', userPoints.toString());
    
    // Check for level up
    const newLevel = calculateLevel(userPoints);
    if (newLevel > userLevel) {
        userLevel = newLevel;
        localStorage.setItem('userLevel', userLevel.toString());
        showNotification(`恭喜升级！现在是 ${getLevelName(userLevel)} 级别！`, 'success');
    }
    
    updatePointsDisplay();
}

function addStudyTime(minutes) {
    totalStudyTime += minutes;
    localStorage.setItem('totalStudyTime', totalStudyTime.toString());
}

function calculateLevel(points) {
    for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
        if (points >= LEVEL_THRESHOLDS[i]) {
            return i;
        }
    }
    return 0;
}

function getLevelName(level) {
    return LEVEL_NAMES[level] || 'Unknown';
}

function getPointsForNextLevel(currentLevel) {
    if (currentLevel >= LEVEL_THRESHOLDS.length - 1) {
        return LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1];
    }
    return LEVEL_THRESHOLDS[currentLevel + 1];
}

function updatePointsDisplay() {
    const pointsElement = document.getElementById('user-points');
    const levelElement = document.getElementById('user-level');
    const progressBar = document.getElementById('level-progress');
    const nextLevelPoints = document.getElementById('next-level-points');
    
    if (pointsElement) pointsElement.textContent = userPoints;
    if (levelElement) levelElement.textContent = getLevelName(userLevel);
    
    if (progressBar && nextLevelPoints) {
        const currentLevelPoints = LEVEL_THRESHOLDS[userLevel];
        const nextLevelRequiredPoints = getPointsForNextLevel(userLevel);
        const progress = ((userPoints - currentLevelPoints) / (nextLevelRequiredPoints - currentLevelPoints)) * 100;
        
        progressBar.style.width = Math.min(progress, 100) + '%';
        nextLevelPoints.textContent = nextLevelRequiredPoints - userPoints;
    }
}

// Level system - points required for each level
const LEVEL_THRESHOLDS = [
    0, 100, 250, 450, 700, 1000, 1400, 1850, 2350, 2900, 3500,
    4200, 4950, 5750, 6600, 7500, 8500, 9600, 10800, 12100, 13500
];

const LEVEL_NAMES = [
    'Anfänger', 'Lernender', 'Entdecker', 'Fortgeschrittener', 'Experte',
    'Meister', 'Virtuose', 'Gelehrter', 'Weiser', 'Guru', 'Legende',
    'Champion', 'Titan', 'Mythisch', 'Legendär', 'Unsterblich',
    'Göttlich', 'Transzendent', 'Allmächtig', 'Unendlich', 'Absolut'
];

// 国际化数据
const i18nData = {
    zh: {
        nav: {
            home: '首页',
            levels: '级别选择',
            reading: '阅读练习',
            listening: '听力练习',
            workplace: '职场德语',
            community: '共创学习',
            about: '关于我们',
            login: '登录/注册',
            admin: '管理'
        },
        hero: {
            title: '德语学习平台',
            subtitle: '专注B1-C2级别的阅读与听力训练',
            cta: '开始学习'
        },
        levels: {
            title: '选择您的德语水平',
            subtitle: '根据欧洲共同语言参考标准(CEFR)选择适合的学习级别'
        },
        level: {
            b1: {
                title: 'B1 中级',
                badge: '中级',
                description: '能够理解工作、学校、娱乐等场合遇到的熟悉话题的要点',
                skill1: '理解日常对话',
                skill2: '阅读简单文章',
                skill3: '表达个人观点',
                button: '选择B1级别'
            },
            b2: {
                title: 'B2 中高级',
                badge: '中高级',
                description: '能够理解复杂文章的主要内容，包括技术性讨论',
                skill1: '理解复杂文本',
                skill2: '流利自然交流',
                skill3: '详细表达观点',
                button: '选择B2级别'
            },
            c1: {
                title: 'C1 高级',
                badge: '高级',
                description: '能够理解广泛的长篇文章，并掌握其隐含意义',
                skill1: '理解隐含意义',
                skill2: '灵活有效表达',
                skill3: '学术专业交流',
                button: '选择C1级别'
            },
            c2: {
                title: 'C2 精通',
                badge: '精通',
                description: '能够毫不费力地理解几乎所有听到或读到的内容',
                skill1: '完全理解复杂内容',
                skill2: '精确流畅表达',
                skill3: '母语水平交流',
                button: '选择C2级别'
            }
        },
        reading: {
            title: '阅读练习',
            subtitle: '通过德语新闻、杂志和文学作品提升阅读理解能力',
            news: {
                title: '德语新闻',
                description: '来自德国主流媒体的最新新闻报道，了解时事的同时提升德语水平',
                tag1: '时事',
                tag2: '政治',
                tag3: '经济',
                button: '开始阅读'
            },
            magazine: {
                title: 'Perfekt杂志',
                description: '专为德语学习者设计的杂志，内容丰富且难度适中',
                tag1: '文化',
                tag2: '生活',
                tag3: '学习',
                button: '开始阅读'
            },
            literature: {
                title: '文学作品',
                description: '精选的德语文学作品片段，感受德语的文学魅力',
                tag1: '小说',
                tag2: '诗歌',
                tag3: '散文',
                button: '开始阅读'
            }
        },
        listening: {
            title: '听力练习',
            subtitle: '通过播客、视频等多媒体内容提升德语听力水平',
            podcast: {
                title: '德语播客',
                description: '精选德语播客节目，涵盖新闻、文化、科技等多个主题',
                tag1: '新闻',
                tag2: '文化',
                tag3: '科技',
                button: '开始收听'
            },
            video: {
                title: '德语视频',
                description: '来自YouTube、ARD等平台的优质德语视频内容',
                tag1: '纪录片',
                tag2: '新闻',
                tag3: '教育',
                button: '开始观看'
            },
            radio: {
                title: '广播节目',
                description: '德国广播电台的精选节目，提供纯正的德语听力材料',
                tag1: '广播',
                tag2: '访谈',
                tag3: '音乐',
                button: '开始收听'
            }
        },
        about: {
            title: '关于我们',
            description1: 'Deutsch Lernen是一个专注于德语阅读和听力技能提升的在线学习平台。我们根据欧洲共同语言参考标准(CEFR)，为B1到C2级别的学习者提供系统化的学习内容。',
            description2: '我们的内容来源于德国主流媒体、专业杂志和优质播客，确保学习者接触到最地道、最实用的德语材料。',
            feature1: '分级学习内容',
            feature2: '真实语言材料',
            feature3: '多媒体学习'
        },
        footer: {
            copyright: '© 2024 Deutsch Lernen. 专注德语学习，助您成功。'
        },
        modal: {
            title: '内容标题',
            content: '这里将显示选中的学习内容...'
        },
        workplace: {
            title: '职场德语',
            subtitle: '专业的商务德语学习内容，助您在职场中游刃有余',
            business: {
                title: '商务沟通',
                description: '学习商务会议、邮件写作、电话沟通等职场必备技能',
                tag1: '会议',
                tag2: '邮件',
                tag3: '电话',
                button: '开始学习'
            },
            negotiation: {
                title: '商务谈判',
                description: '掌握谈判技巧、合同条款、价格讨论等高级商务德语',
                tag1: '谈判',
                tag2: '合同',
                tag3: '价格',
                button: '开始学习'
            },
            presentation: {
                title: '商务演示',
                description: '学习如何进行专业的德语演示和报告',
                tag1: '演示',
                tag2: '报告',
                tag3: '数据',
                button: '开始学习'
            }
        },
        community: {
            title: '共创学习',
            subtitle: '与其他学习者一起分享和创建德语学习资源',
            submit: {
                title: '提交内容',
                description: '分享您发现的优质德语学习材料',
                button: '提交内容'
            },
            shared: {
                title: '共享资源',
                description: '浏览其他用户分享的学习资源',
                button: '浏览资源'
            },
            featured: {
                title: '精选内容',
                description: '查看经过审核的优质学习内容',
                button: '查看精选'
            }
        },
        login: {
            title: '用户登录',
            identifier: '邮箱或用户名:',
            identifierPlaceholder: '请输入邮箱或用户名',
            password: '密码:',
            submit: '登录',
            register: '注册'
        },
        register: {
            title: '用户注册',
            email: '邮箱:',
            username: '用户名:',
            password: '密码:',
            confirm: '确认密码:',
            submit: '注册',
            login: '返回登录'
        },
        submit: {
            title: '提交学习内容',
            contentTitle: '内容标题:',
            contentType: '内容类型:',
            selectType: '请选择类型',
            reading: '阅读材料',
            listening: '听力材料',
            workplace: '职场德语',
            level: '难度级别:',
            selectLevel: '请选择级别',
            url: '内容链接:',
            description: '内容描述:',
            submit: '提交审核',
            cancel: '取消'
        },
        counter: {
            visits: '访问量:'
        },
        admin: {
            title: '内容审核管理',
            pending: '待审核',
            approved: '已通过',
            rejected: '已拒绝',
            approve: '通过',
            reject: '拒绝',
            noApproved: '暂无已通过的内容',
            noRejected: '暂无已拒绝的内容'
        },
        dashboard: {
            title: '个人中心',
            profile: '个人信息',
            submissions: '我的提交',
            progress: '学习进度',
            username: '用户名:',
            email: '邮箱:',
            joinDate: '注册时间:',
            level: '当前级别:',
            contributions: '贡献内容:',
            statusPending: '待审核',
            statusApproved: '已通过',
            statusRejected: '已拒绝',
            articlesRead: '已读文章',
            hoursListened: '听力时长(小时)',
            daysStreak: '连续学习(天)',
            weeklyProgress: '本周学习进度',
            pointsSystem: '积分系统',
            totalPoints: '总积分',
            currentLevel: '当前等级',
            nextLevel: '距离下一等级还需',
            points: '积分'
        }
    },
    en: {
        nav: {
            home: 'Home',
            levels: 'Levels',
            reading: 'Reading',
            listening: 'Listening',
            workplace: 'Business German',
            community: 'Community',
            about: 'About',
            login: 'Login/Register',
            admin: 'Admin'
        },
        hero: {
            title: 'German Learning Platform',
            subtitle: 'Focus on B1-C2 Reading and Listening Training',
            cta: 'Start Learning'
        },
        levels: {
            title: 'Choose Your German Level',
            subtitle: 'Select the appropriate learning level according to the Common European Framework of Reference (CEFR)'
        },
        level: {
            b1: {
                title: 'B1 Intermediate',
                badge: 'Intermediate',
                description: 'Can understand the main points of familiar topics encountered at work, school, leisure, etc.',
                skill1: 'Understand daily conversations',
                skill2: 'Read simple articles',
                skill3: 'Express personal opinions',
                button: 'Choose B1 Level'
            },
            b2: {
                title: 'B2 Upper Intermediate',
                badge: 'Upper Intermediate',
                description: 'Can understand the main ideas of complex texts, including technical discussions',
                skill1: 'Understand complex texts',
                skill2: 'Communicate fluently and naturally',
                skill3: 'Express opinions in detail',
                button: 'Choose B2 Level'
            },
            c1: {
                title: 'C1 Advanced',
                badge: 'Advanced',
                description: 'Can understand a wide range of demanding texts and recognize implicit meaning',
                skill1: 'Understand implicit meanings',
                skill2: 'Express flexibly and effectively',
                skill3: 'Academic and professional communication',
                button: 'Choose C1 Level'
            },
            c2: {
                title: 'C2 Proficient',
                badge: 'Proficient',
                description: 'Can understand virtually everything heard or read with ease',
                skill1: 'Fully understand complex content',
                skill2: 'Express precisely and fluently',
                skill3: 'Native-level communication',
                button: 'Choose C2 Level'
            }
        },
        reading: {
            title: 'Reading Practice',
            subtitle: 'Improve reading comprehension through German news, magazines and literature',
            news: {
                title: 'German News',
                description: 'Latest news reports from German mainstream media, improve German while staying informed',
                tag1: 'Current Affairs',
                tag2: 'Politics',
                tag3: 'Economy',
                button: 'Start Reading'
            },
            magazine: {
                title: 'Perfekt Magazine',
                description: 'Magazine designed for German learners with rich content and moderate difficulty',
                tag1: 'Culture',
                tag2: 'Lifestyle',
                tag3: 'Learning',
                button: 'Start Reading'
            },
            literature: {
                title: 'Literature',
                description: 'Selected German literary excerpts to experience the literary charm of German',
                tag1: 'Novels',
                tag2: 'Poetry',
                tag3: 'Essays',
                button: 'Start Reading'
            }
        },
        listening: {
            title: 'Listening Practice',
            subtitle: 'Improve German listening skills through podcasts, videos and multimedia content',
            podcast: {
                title: 'German Podcasts',
                description: 'Selected German podcast programs covering news, culture, technology and more',
                tag1: 'News',
                tag2: 'Culture',
                tag3: 'Technology',
                button: 'Start Listening'
            },
            video: {
                title: 'German Videos',
                description: 'Quality German video content from YouTube, ARD and other platforms',
                tag1: 'Documentaries',
                tag2: 'News',
                tag3: 'Education',
                button: 'Start Watching'
            },
            radio: {
                title: 'Radio Programs',
                description: 'Selected programs from German radio stations providing authentic listening materials',
                tag1: 'Radio',
                tag2: 'Interviews',
                tag3: 'Music',
                button: 'Start Listening'
            }
        },
        about: {
            title: 'About Us',
            description1: 'Deutsch Lernen is an online learning platform focused on improving German reading and listening skills. We provide systematic learning content for B1 to C2 level learners according to the Common European Framework of Reference (CEFR).',
            description2: 'Our content comes from German mainstream media, professional magazines and quality podcasts, ensuring learners are exposed to the most authentic and practical German materials.',
            feature1: 'Graded Learning Content',
            feature2: 'Authentic Language Materials',
            feature3: 'Multimedia Learning'
        },
        footer: {
            copyright: '© 2024 Deutsch Lernen. Focus on German learning, help you succeed.'
        },
        modal: {
            title: 'Content Title',
            content: 'Selected learning content will be displayed here...'
        },
        workplace: {
            title: 'Business German',
            subtitle: 'Professional business German learning content to help you excel in the workplace',
            business: {
                title: 'Business Communication',
                description: 'Learn essential workplace skills like business meetings, email writing, and phone communication',
                tag1: 'Meetings',
                tag2: 'Emails',
                tag3: 'Phone',
                button: 'Start Learning'
            },
            negotiation: {
                title: 'Business Negotiation',
                description: 'Master negotiation skills, contract terms, and price discussions in advanced business German',
                tag1: 'Negotiation',
                tag2: 'Contracts',
                tag3: 'Pricing',
                button: 'Start Learning'
            },
            presentation: {
                title: 'Business Presentation',
                description: 'Learn how to deliver professional German presentations and reports',
                tag1: 'Presentation',
                tag2: 'Reports',
                tag3: 'Data',
                button: 'Start Learning'
            }
        },
        community: {
            title: 'Collaborative Learning',
            subtitle: 'Share and create German learning resources with other learners',
            submit: {
                title: 'Submit Content',
                description: 'Share quality German learning materials you have found',
                button: 'Submit Content'
            },
            shared: {
                title: 'Shared Resources',
                description: 'Browse learning resources shared by other users',
                button: 'Browse Resources'
            },
            featured: {
                title: 'Featured Content',
                description: 'View curated quality learning content',
                button: 'View Featured'
            }
        },
        login: {
            title: 'User Login',
            identifier: 'Email or Username:',
            identifierPlaceholder: 'Enter email or username',
            password: 'Password:',
            submit: 'Login',
            register: 'Register'
        },
        register: {
            title: 'User Registration',
            email: 'Email:',
            username: 'Username:',
            password: 'Password:',
            confirm: 'Confirm Password:',
            submit: 'Register',
            login: 'Back to Login'
        },
        submit: {
            title: 'Submit Learning Content',
            contentTitle: 'Content Title:',
            contentType: 'Content Type:',
            selectType: 'Please select type',
            reading: 'Reading Material',
            listening: 'Listening Material',
            workplace: 'Business German',
            level: 'Difficulty Level:',
            selectLevel: 'Please select level',
            url: 'Content URL:',
            description: 'Content Description:',
            submit: 'Submit for Review',
            cancel: 'Cancel'
        },
        counter: {
            visits: 'Visits:'
        },
        admin: {
            title: 'Content Moderation',
            pending: 'Pending',
            approved: 'Approved',
            rejected: 'Rejected',
            approve: 'Approve',
            reject: 'Reject',
            noApproved: 'No approved content yet',
            noRejected: 'No rejected content yet'
        },
        dashboard: {
            title: 'User Dashboard',
            profile: 'Profile',
            submissions: 'My Submissions',
            progress: 'Learning Progress',
            username: 'Username:',
            email: 'Email:',
            joinDate: 'Join Date:',
            level: 'Current Level:',
            contributions: 'Contributions:',
            statusPending: 'Pending',
            statusApproved: 'Approved',
            statusRejected: 'Rejected',
            articlesRead: 'Articles Read',
            hoursListened: 'Hours Listened',
            daysStreak: 'Days Streak',
            weeklyProgress: 'Weekly Progress',
            pointsSystem: 'Points System',
            totalPoints: 'Total Points',
            currentLevel: 'Current Level',
            nextLevel: 'Points needed for next level',
            points: 'points'
        }
    },
    de: {
        nav: {
            home: 'Startseite',
            levels: 'Niveaus',
            reading: 'Lesen',
            listening: 'Hören',
            workplace: 'Geschäftsdeutsch',
            community: 'Gemeinschaft',
            about: 'Über uns',
            login: 'Anmelden/Registrieren',
            admin: 'Verwaltung'
        },
        hero: {
            title: 'Deutsche Lernplattform',
            subtitle: 'Fokus auf B1-C2 Lese- und Hörtraining',
            cta: 'Lernen beginnen'
        },
        levels: {
            title: 'Wählen Sie Ihr Deutschniveau',
            subtitle: 'Wählen Sie das passende Lernniveau nach dem Gemeinsamen Europäischen Referenzrahmen (GER)'
        },
        level: {
            b1: {
                title: 'B1 Mittelstufe',
                badge: 'Mittelstufe',
                description: 'Kann die Hauptpunkte verstehen, wenn klare Standardsprache verwendet wird',
                skill1: 'Alltägliche Gespräche verstehen',
                skill2: 'Einfache Artikel lesen',
                skill3: 'Persönliche Meinungen äußern',
                button: 'B1 Niveau wählen'
            },
            b2: {
                title: 'B2 Obere Mittelstufe',
                badge: 'Obere Mittelstufe',
                description: 'Kann die Hauptinhalte komplexer Texte verstehen, auch Fachdiskussionen',
                skill1: 'Komplexe Texte verstehen',
                skill2: 'Fließend und natürlich kommunizieren',
                skill3: 'Meinungen detailliert ausdrücken',
                button: 'B2 Niveau wählen'
            },
            c1: {
                title: 'C1 Fortgeschritten',
                badge: 'Fortgeschritten',
                description: 'Kann ein breites Spektrum anspruchsvoller Texte verstehen und implizite Bedeutungen erkennen',
                skill1: 'Implizite Bedeutungen verstehen',
                skill2: 'Flexibel und effektiv ausdrücken',
                skill3: 'Akademische und berufliche Kommunikation',
                button: 'C1 Niveau wählen'
            },
            c2: {
                title: 'C2 Kompetent',
                badge: 'Kompetent',
                description: 'Kann praktisch alles, was gehört oder gelesen wird, mühelos verstehen',
                skill1: 'Komplexe Inhalte vollständig verstehen',
                skill2: 'Präzise und fließend ausdrücken',
                skill3: 'Muttersprachliche Kommunikation',
                button: 'C2 Niveau wählen'
            }
        },
        reading: {
            title: 'Leseübungen',
            subtitle: 'Verbessern Sie das Leseverständnis durch deutsche Nachrichten, Zeitschriften und Literatur',
            news: {
                title: 'Deutsche Nachrichten',
                description: 'Aktuelle Nachrichtenberichte aus deutschen Mainstream-Medien',
                tag1: 'Aktuelles',
                tag2: 'Politik',
                tag3: 'Wirtschaft',
                button: 'Lesen beginnen'
            },
            magazine: {
                title: 'Perfekt Magazin',
                description: 'Magazin für Deutschlernende mit reichhaltigen Inhalten und angemessener Schwierigkeit',
                tag1: 'Kultur',
                tag2: 'Lifestyle',
                tag3: 'Lernen',
                button: 'Lesen beginnen'
            },
            literature: {
                title: 'Literatur',
                description: 'Ausgewählte deutsche Literaturausschnitte zum Erleben des literarischen Charmes',
                tag1: 'Romane',
                tag2: 'Gedichte',
                tag3: 'Essays',
                button: 'Lesen beginnen'
            }
        },
        listening: {
            title: 'Hörübungen',
            subtitle: 'Verbessern Sie das deutsche Hörverständnis durch Podcasts, Videos und Multimedia-Inhalte',
            podcast: {
                title: 'Deutsche Podcasts',
                description: 'Ausgewählte deutsche Podcast-Programme zu Nachrichten, Kultur, Technologie und mehr',
                tag1: 'Nachrichten',
                tag2: 'Kultur',
                tag3: 'Technologie',
                button: 'Hören beginnen'
            },
            video: {
                title: 'Deutsche Videos',
                description: 'Hochwertige deutsche Videoinhalte von YouTube, ARD und anderen Plattformen',
                tag1: 'Dokumentationen',
                tag2: 'Nachrichten',
                tag3: 'Bildung',
                button: 'Ansehen beginnen'
            },
            radio: {
                title: 'Radioprogramme',
                description: 'Ausgewählte Programme deutscher Radiosender mit authentischen Hörmaterialien',
                tag1: 'Radio',
                tag2: 'Interviews',
                tag3: 'Musik',
                button: 'Hören beginnen'
            }
        },
        about: {
            title: 'Über uns',
            description1: 'Deutsch Lernen ist eine Online-Lernplattform, die sich auf die Verbesserung der deutschen Lese- und Hörfähigkeiten konzentriert. Wir bieten systematische Lerninhalte für Lernende der Niveaus B1 bis C2 nach dem Gemeinsamen Europäischen Referenzrahmen (GER).',
            description2: 'Unsere Inhalte stammen aus deutschen Mainstream-Medien, Fachzeitschriften und hochwertigen Podcasts und stellen sicher, dass die Lernenden mit den authentischsten und praktischsten deutschen Materialien in Kontakt kommen.',
            feature1: 'Gestufte Lerninhalte',
            feature2: 'Authentische Sprachmaterialien',
            feature3: 'Multimedia-Lernen'
        },
        footer: {
            copyright: '© 2024 Deutsch Lernen. Fokus auf Deutschlernen, helfen Ihnen zum Erfolg.'
        },
        modal: {
            title: 'Inhaltstitel',
            content: 'Hier werden die ausgewählten Lerninhalte angezeigt...'
        },
        workplace: {
            title: 'Geschäftsdeutsch',
            subtitle: 'Professionelle Geschäftsdeutsch-Lerninhalte für Ihren beruflichen Erfolg',
            business: {
                title: 'Geschäftskommunikation',
                description: 'Lernen Sie wichtige Arbeitsplatzfähigkeiten wie Geschäftsbesprechungen, E-Mail-Schreiben und Telefonkommunikation',
                tag1: 'Besprechungen',
                tag2: 'E-Mails',
                tag3: 'Telefon',
                button: 'Lernen beginnen'
            },
            negotiation: {
                title: 'Geschäftsverhandlung',
                description: 'Meistern Sie Verhandlungstechniken, Vertragsbedingungen und Preisdiskussionen im fortgeschrittenen Geschäftsdeutsch',
                tag1: 'Verhandlung',
                tag2: 'Verträge',
                tag3: 'Preise',
                button: 'Lernen beginnen'
            },
            presentation: {
                title: 'Geschäftspräsentation',
                description: 'Lernen Sie, wie Sie professionelle deutsche Präsentationen und Berichte halten',
                tag1: 'Präsentation',
                tag2: 'Berichte',
                tag3: 'Daten',
                button: 'Lernen beginnen'
            }
        },
        community: {
            title: 'Gemeinschaftliches Lernen',
            subtitle: 'Teilen und erstellen Sie deutsche Lernressourcen mit anderen Lernenden',
            submit: {
                title: 'Inhalt einreichen',
                description: 'Teilen Sie qualitativ hochwertige deutsche Lernmaterialien, die Sie gefunden haben',
                button: 'Inhalt einreichen'
            },
            shared: {
                title: 'Geteilte Ressourcen',
                description: 'Durchsuchen Sie von anderen Benutzern geteilte Lernressourcen',
                button: 'Ressourcen durchsuchen'
            },
            featured: {
                title: 'Empfohlene Inhalte',
                description: 'Sehen Sie sich kuratierte qualitativ hochwertige Lerninhalte an',
                button: 'Empfohlenes ansehen'
            }
        },
        login: {
            title: 'Benutzeranmeldung',
            identifier: 'E-Mail oder Benutzername:',
            identifierPlaceholder: 'E-Mail oder Benutzername eingeben',
            password: 'Passwort:',
            submit: 'Anmelden',
            register: 'Registrieren'
        },
        register: {
            title: 'Benutzerregistrierung',
            email: 'E-Mail:',
            username: 'Benutzername:',
            password: 'Passwort:',
            confirm: 'Passwort bestätigen:',
            submit: 'Registrieren',
            login: 'Zurück zur Anmeldung'
        },
        submit: {
            title: 'Lerninhalt einreichen',
            contentTitle: 'Inhaltstitel:',
            contentType: 'Inhaltstyp:',
            selectType: 'Bitte Typ auswählen',
            reading: 'Lesematerial',
            listening: 'Hörmaterial',
            workplace: 'Geschäftsdeutsch',
            level: 'Schwierigkeitsgrad:',
            selectLevel: 'Bitte Niveau auswählen',
            url: 'Inhalts-URL:',
            description: 'Inhaltsbeschreibung:',
            submit: 'Zur Überprüfung einreichen',
            cancel: 'Abbrechen'
        },
        counter: {
            visits: 'Besuche:'
        },
        admin: {
            title: 'Inhaltsmoderatation',
            pending: 'Ausstehend',
            approved: 'Genehmigt',
            rejected: 'Abgelehnt',
            approve: 'Genehmigen',
            reject: 'Ablehnen',
            noApproved: 'Noch keine genehmigten Inhalte',
            noRejected: 'Noch keine abgelehnten Inhalte'
        },
        dashboard: {
            title: 'Benutzerzentrum',
            profile: 'Profil',
            submissions: 'Meine Beiträge',
            progress: 'Lernfortschritt',
            username: 'Benutzername:',
            email: 'E-Mail:',
            joinDate: 'Beitrittsdatum:',
            level: 'Aktuelles Niveau:',
            contributions: 'Beiträge:',
            statusPending: 'Ausstehend',
            statusApproved: 'Genehmigt',
            statusRejected: 'Abgelehnt',
            articlesRead: 'Gelesene Artikel',
            hoursListened: 'Gehörte Stunden',
            daysStreak: 'Lerntage in Folge',
            weeklyProgress: 'Wöchentlicher Fortschritt',
            pointsSystem: 'Punktesystem',
            totalPoints: 'Gesamtpunkte:',
            currentLevel: 'Aktuelles Level:',
            nextLevel: 'Nächstes Level:',
            points: 'Punkte'
        }
    }
};

// Sample content data
const contentData = {
    reading: {
        news: {
            B1: [
                {
                    title: "德国的可再生能源发展",
                    content: "德国在可再生能源方面取得了显著进展。2023年，可再生能源占德国电力消费的52%。风能和太阳能是主要的可再生能源来源。政府计划到2030年将这一比例提高到80%。这一转变对环境保护和气候变化具有重要意义。",
                    difficulty: "B1",
                    source: "Deutsche Welle",
                    vocabulary: ["可再生能源 - erneuerbare Energien", "进展 - Fortschritt", "消费 - Verbrauch"]
                },
                {
                    title: "柏林的新地铁线路",
                    content: "柏林将建设一条新的地铁线路，连接市中心和机场。这个项目预计耗资30亿欧元，将于2028年完工。新线路将大大改善柏林的交通状况，减少汽车使用。",
                    difficulty: "B1",
                    source: "Berliner Zeitung",
                    vocabulary: ["地铁 - U-Bahn", "线路 - Linie", "项目 - Projekt"]
                }
            ],
            B2: [
                {
                    title: "德国数字化转型的挑战",
                    content: "德国在数字化转型方面面临诸多挑战。尽管政府投入大量资金推动数字基础设施建设，但与其他欧盟国家相比，德国的数字化进程仍然相对缓慢。专家认为，官僚主义和对数据保护的严格要求是主要障碍。企业需要更灵活的法规框架来促进创新。",
                    difficulty: "B2",
                    source: "Handelsblatt",
                    vocabulary: ["数字化转型 - digitale Transformation", "基础设施 - Infrastruktur", "官僚主义 - Bürokratie"]
                }
            ],
            C1: [
                {
                    title: "德国社会保障体系的改革讨论",
                    content: "德国的社会保障体系正面临人口老龄化带来的巨大压力。政治家和专家们就如何改革养老保险制度展开激烈辩论。一些人主张提高退休年龄，另一些人则建议增加移民来缓解劳动力短缺。这一复杂问题涉及经济、社会和政治多个层面，需要综合考虑各方利益。",
                    difficulty: "C1",
                    source: "Süddeutsche Zeitung",
                    vocabulary: ["社会保障 - Sozialversicherung", "人口老龄化 - demografischer Wandel", "养老保险 - Rentenversicherung"]
                }
            ],
            C2: [
                {
                    title: "后疫情时代的哲学思考",
                    content: "新冠疫情不仅是一场公共卫生危机，更是对现代社会价值观和生活方式的深刻反思。哲学家们从存在主义、伦理学和政治哲学的角度分析疫情对人类社会的影响。疫情暴露了全球化的脆弱性，同时也展现了人类团结合作的可能性。这种双重性质促使我们重新审视个人自由与集体责任之间的平衡。",
                    difficulty: "C2",
                    source: "Die Zeit",
                    vocabulary: ["存在主义 - Existentialismus", "伦理学 - Ethik", "脆弱性 - Vulnerabilität"]
                }
            ]
        },
        perfekt: {
            B1: [
                {
                    title: "德国的咖啡文化",
                    content: "德国人非常喜欢喝咖啡。每个德国人平均每年喝162升咖啡。在德国，咖啡不仅是一种饮料，更是社交的重要组成部分。德国有许多传统的咖啡馆，人们在那里聊天、阅读或工作。",
                    difficulty: "B1",
                    source: "Perfekt Magazin",
                    vocabulary: ["咖啡文化 - Kaffeekultur", "平均 - durchschnittlich", "社交 - sozial"]
                }
            ],
            B2: [
                {
                    title: "德国的环保意识",
                    content: "德国人的环保意识在世界上名列前茅。垃圾分类、使用可再生能源、选择公共交通工具都是德国人日常生活的一部分。这种环保意识源于教育体系的培养和社会文化的影响。德国的环保政策也为其他国家树立了榜样。",
                    difficulty: "B2",
                    source: "Perfekt Magazin",
                    vocabulary: ["环保意识 - Umweltbewusstsein", "垃圾分类 - Mülltrennung", "榜样 - Vorbild"]
                }
            ]
        },
        literature: {
            C1: [
                {
                    title: "歌德《浮士德》选段",
                    content: "\"两个灵魂，唉！住在我的胸中，\n一个要与另一个分离；\n一个以粗野的爱欲\n紧紧抓住这个世界；\n另一个猛烈地要从尘土中\n升向崇高祖先的境界。\"",
                    difficulty: "C1",
                    source: "歌德《浮士德》",
                    vocabulary: ["灵魂 - Seele", "爱欲 - Liebeslust", "崇高 - erhaben"]
                }
            ],
            C2: [
                {
                    title: "卡夫卡《变形记》选段",
                    content: "格里高尔·萨姆萨从不安的梦中醒来时，发现自己在床上变成了一只巨大的甲虫。他仰卧着，看见自己褐色的、拱起的、由弓形的硬片分成许多块的肚皮，被子几乎盖不住肚皮的顶端，快要滑下来了。",
                    difficulty: "C2",
                    source: "卡夫卡《变形记》",
                    vocabulary: ["变形 - Verwandlung", "甲虫 - Käfer", "拱起 - gewölbt"]
                }
            ]
        }
    },
    listening: {
        podcast: {
            B1: [
                {
                    title: "德国的节日传统",
                    description: "了解德国的主要节日和庆祝方式",
                    duration: "15分钟",
                    difficulty: "B1",
                    url: "#",
                    topics: ["圣诞节", "复活节", "啤酒节"]
                }
            ],
            B2: [
                {
                    title: "德国的教育体系",
                    description: "深入了解德国从小学到大学的教育制度",
                    duration: "25分钟",
                    difficulty: "B2",
                    url: "#",
                    topics: ["双轨制", "职业教育", "大学申请"]
                }
            ],
            C1: [
                {
                    title: "德国的政治制度",
                    description: "分析德国联邦制和民主制度的特点",
                    duration: "35分钟",
                    difficulty: "C1",
                    url: "#",
                    topics: ["联邦制", "议会制", "政党体系"]
                }
            ],
            C2: [
                {
                    title: "德国哲学传统",
                    description: "探讨从康德到现代的德国哲学发展",
                    duration: "45分钟",
                    difficulty: "C2",
                    url: "#",
                    topics: ["启蒙运动", "德国观念论", "现象学"]
                }
            ]
        },
        video: {
            B1: [
                {
                    title: "德国城市介绍：慕尼黑",
                    description: "探索巴伐利亚首府的文化和景点",
                    duration: "12分钟",
                    difficulty: "B1",
                    url: "#",
                    topics: ["啤酒花园", "新天鹅堡", "巴伐利亚文化"]
                }
            ],
            B2: [
                {
                    title: "德国工业4.0",
                    description: "了解德国制造业的数字化转型",
                    duration: "20分钟",
                    difficulty: "B2",
                    url: "#",
                    topics: ["自动化", "人工智能", "智能工厂"]
                }
            ]
        },
        radio: {
            B1: [
                {
                    title: "德国音乐节目",
                    description: "介绍德国流行音乐和经典音乐",
                    duration: "30分钟",
                    difficulty: "B1",
                    url: "#",
                    topics: ["流行音乐", "古典音乐", "音乐节"]
                }
            ]
        }
    }
};

// 国际化函数
function updateLanguage(lang) {
    currentLanguage = lang;
    const data = i18nData[lang];
    
    // 更新所有带有 data-i18n 属性的元素
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const keys = key.split('.');
        let value = data;
        
        // 遍历嵌套的键
        for (let k of keys) {
            if (value && value[k]) {
                value = value[k];
            } else {
                console.warn(`Translation key not found: ${key}`);
                return;
            }
        }
        
        element.textContent = value;
    });
    
    // 更新语言切换按钮的激活状态
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });
    
    // 保存语言设置到本地存储
    localStorage.setItem('selectedLanguage', lang);
}

// 初始化语言设置
function initLanguage() {
    // 从本地存储获取保存的语言设置，默认为中文
    const savedLang = localStorage.getItem('selectedLanguage') || 'zh';
    updateLanguage(savedLang);
    
    // 为语言切换按钮添加事件监听器
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            updateLanguage(lang);
        });
    });
}

// 登录相关函数
function showLogin() {
    document.getElementById('loginModal').style.display = 'block';
    document.getElementById('registerModal').style.display = 'none';
}

function closeLogin() {
    document.getElementById('loginModal').style.display = 'none';
}

function showRegister() {
    document.getElementById('registerModal').style.display = 'block';
    document.getElementById('loginModal').style.display = 'none';
}

function closeRegister() {
    document.getElementById('registerModal').style.display = 'none';
}

// 内容提交相关函数
function showSubmitForm() {
    // 检查用户是否已登录
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
        alert('请先登录后再提交内容');
        showLogin();
        return;
    }
    document.getElementById('submitModal').style.display = 'block';
}

function closeSubmitForm() {
    document.getElementById('submitModal').style.display = 'none';
}

// 职场德语内容函数
function openWorkplaceContent(type) {
    // Start study session tracking
    startStudySession();
    
    const modal = document.getElementById('contentModal');
    const modalBody = document.getElementById('modalBody');
    
    const workplaceContent = {
        business: {
            title: '商务沟通',
            content: '在现代商务环境中，有效的沟通是成功的关键。无论是面对面的会议、电话会议还是书面沟通，掌握专业的德语表达方式都至关重要。',
            vocabulary: ['会议 - die Besprechung', '议程 - die Tagesordnung', '决议 - der Beschluss']
        },
        negotiation: {
            title: '商务谈判',
            content: '商务谈判需要精确的语言表达和深入的文化理解。成功的谈判不仅依赖于语言技能，还需要了解德国商务文化的特点。',
            vocabulary: ['谈判 - die Verhandlung', '合同 - der Vertrag', '条款 - die Klausel']
        },
        presentation: {
            title: '商务演示',
            content: '专业的商务演示需要清晰的结构、准确的数据表达和有说服力的论证。在德语环境中进行演示时，需要特别注意语言的正式程度和文化适应性。',
            vocabulary: ['演示 - die Präsentation', '图表 - das Diagramm', '结论 - das Fazit']
        }
    };
    
    const content = workplaceContent[type];
    if (content) {
        const html = `
            <h2>${content.title} - ${currentLevel}级别</h2>
            <div class="content-list">
                <div class="content-item">
                    <h3>${content.title}</h3>
                    <div class="content-meta">
                        <span class="difficulty-badge">${currentLevel}</span>
                        <span class="source">来源: 职场德语专业教材</span>
                    </div>
                    <div class="content-text">
                        ${content.content}
                    </div>
                    <div class="vocabulary-section">
                        <h4>重点词汇:</h4>
                        <ul class="vocabulary-list">
                            ${content.vocabulary.map(word => `<li>${word}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
            <div class="study-controls">
                <button class="btn btn-success" onclick="finishStudySession('workplace', '${currentLevel}')">
                    完成学习并获得积分
                </button>
            </div>
        `;
        modalBody.innerHTML = html;
        modal.style.display = 'block';
    } else {
        showNotification(`正在加载${type}内容...`, 'info');
    }
}

// 共创学习相关函数
function showSharedContent() {
    alert('正在加载共享资源...');
}

function showFeaturedContent() {
    alert('正在加载精选内容...');
}

// 访问量统计函数
function initVisitCounter() {
    let visitCount = localStorage.getItem('visitCount') || 0;
    visitCount = parseInt(visitCount) + 1;
    localStorage.setItem('visitCount', visitCount);
    document.getElementById('visitCount').textContent = visitCount;
}

// 表单提交处理
function initForms() {
    // 登录表单
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // 简单的登录验证（实际项目中应该连接后端）
        if (username && password) {
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('username', username);
            
            // 检查是否为管理员账户
            if (username === 'admin' && password === 'admin123') {
                localStorage.setItem('isAdmin', 'true');
            }
            
            alert('登录成功！');
            closeLogin();
            updateLoginStatus();
        } else {
            alert('请填写完整的登录信息');
        }
    });
    
    // 注册表单
    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('regUsername').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        if (password !== confirmPassword) {
            alert('密码确认不匹配');
            return;
        }
        
        if (username && email && password) {
            // 简单的注册逻辑（实际项目中应该连接后端）
            alert('注册成功！请登录');
            closeRegister();
            showLogin();
        } else {
            alert('请填写完整的注册信息');
        }
    });
    
    // 内容提交表单
    document.getElementById('submitForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const title = document.getElementById('contentTitle').value;
        const type = document.getElementById('contentType').value;
        const level = document.getElementById('contentLevel').value;
        const url = document.getElementById('contentUrl').value;
        const description = document.getElementById('contentDescription').value;
        
        if (title && type && level && url && description) {
            // 简单的提交逻辑（实际项目中应该连接后端）
            alert('内容提交成功！等待审核');
            closeSubmitForm();
            this.reset();
        } else {
            alert('请填写完整的内容信息');
        }
    });
}

// 更新登录状态
function updateLoginStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const username = localStorage.getItem('username');
    const isAdmin = localStorage.getItem('isAdmin');
    const loginLink = document.querySelector('[onclick="showLogin()"]');
    const adminLink = document.getElementById('adminLink');
    
    if (isLoggedIn && username) {
        loginLink.textContent = username;
        loginLink.onclick = function() {
            if (confirm('确定要退出登录吗？')) {
                localStorage.removeItem('isLoggedIn');
                localStorage.removeItem('username');
                localStorage.removeItem('isAdmin');
                updateLoginStatus();
            }
        };
        
        // 显示管理员链接（如果是管理员）
        if (isAdmin === 'true') {
            adminLink.style.display = 'block';
        }
    } else {
        loginLink.textContent = '登录';
        loginLink.onclick = showLogin;
        adminLink.style.display = 'none';
    }
}

// 管理员审核相关函数
function showAdminPanel() {
    const isAdmin = localStorage.getItem('isAdmin');
    if (isAdmin !== 'true') {
        alert('您没有管理员权限');
        return;
    }
    document.getElementById('adminModal').style.display = 'block';
}

function closeAdminPanel() {
    document.getElementById('adminModal').style.display = 'none';
}

function showPendingContent() {
    setActiveTab(0);
    document.getElementById('pendingContent').style.display = 'block';
    document.getElementById('approvedContent').style.display = 'none';
    document.getElementById('rejectedContent').style.display = 'none';
}

function showApprovedContent() {
    setActiveTab(1);
    document.getElementById('pendingContent').style.display = 'none';
    document.getElementById('approvedContent').style.display = 'block';
    document.getElementById('rejectedContent').style.display = 'none';
}

function showRejectedContent() {
    setActiveTab(2);
    document.getElementById('pendingContent').style.display = 'none';
    document.getElementById('approvedContent').style.display = 'none';
    document.getElementById('rejectedContent').style.display = 'block';
}

function setActiveTab(index) {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach((tab, i) => {
        if (i === index) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });
}

function approveContent(contentId) {
    if (confirm('确定要通过这个内容吗？')) {
        // 这里应该连接后端API
        alert(`内容 ${contentId} 已通过审核`);
        // 移除该内容项
        const contentItem = document.querySelector(`[onclick="approveContent(${contentId})"]`).closest('.content-item');
        contentItem.remove();
    }
}

function rejectContent(contentId) {
    const reason = prompt('请输入拒绝理由:');
    if (reason) {
        // 这里应该连接后端API
        alert(`内容 ${contentId} 已被拒绝，理由: ${reason}`);
        // 移除该内容项
        const contentItem = document.querySelector(`[onclick="rejectContent(${contentId})"]`).closest('.content-item');
        contentItem.remove();
    }
}

// 用户个人中心功能
function showUserDashboard() {
    const modal = document.getElementById('userDashboard');
    modal.style.display = 'block';
    showProfileTab();
}

function closeUserDashboard() {
    const modal = document.getElementById('userDashboard');
    modal.style.display = 'none';
}

function showProfileTab() {
    setDashboardActiveTab('profile');
    const content = document.getElementById('profileContent');
    const currentUser = localStorage.getItem('currentUser') || 'user';
    const joinDate = localStorage.getItem('joinDate') || new Date().toLocaleDateString();
    
    content.innerHTML = `
        <div class="profile-info">
            <div class="info-item">
                <span class="info-label" data-i18n="dashboard.username">${i18nData[currentLanguage].dashboard.username}</span>
                <span class="info-value">${currentUser}</span>
            </div>
            <div class="info-item">
                <span class="info-label" data-i18n="dashboard.email">${i18nData[currentLanguage].dashboard.email}</span>
                <span class="info-value">${localStorage.getItem('userEmail') || 'user@example.com'}</span>
            </div>
            <div class="info-item">
                <span class="info-label" data-i18n="dashboard.joinDate">${i18nData[currentLanguage].dashboard.joinDate}</span>
                <span class="info-value">${joinDate}</span>
            </div>
            <div class="info-item">
                <span class="info-label" data-i18n="dashboard.level">${i18nData[currentLanguage].dashboard.level}</span>
                <span class="info-value">B2</span>
            </div>
            <div class="info-item">
                <span class="info-label" data-i18n="dashboard.contributions">${i18nData[currentLanguage].dashboard.contributions}</span>
                <span class="info-value">3</span>
            </div>
        </div>
        
        <div class="points-system">
            <h3 data-i18n="dashboard.pointsSystem">${i18nData[currentLanguage].dashboard.pointsSystem}</h3>
            <div class="points-display">
                <div class="points-item">
                    <span class="info-label" data-i18n="dashboard.totalPoints">${i18nData[currentLanguage].dashboard.totalPoints}</span>
                    <span class="info-value" id="user-points">${userPoints}</span>
                </div>
                <div class="points-item">
                    <span class="info-label" data-i18n="dashboard.currentLevel">${i18nData[currentLanguage].dashboard.currentLevel}</span>
                    <span class="info-value" id="user-level">${getLevelName(userLevel)}</span>
                </div>
                <div class="level-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" id="level-progress"></div>
                    </div>
                    <div class="next-level-info">
                        <span data-i18n="dashboard.nextLevel">${i18nData[currentLanguage].dashboard.nextLevel}</span>
                        <span id="next-level-points">${getPointsForNextLevel(userLevel) - userPoints}</span>
                        <span data-i18n="dashboard.points">${i18nData[currentLanguage].dashboard.points}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Update points display after rendering
    updatePointsDisplay();
}

function showSubmissionsTab() {
    setDashboardActiveTab('submissions');
    const content = document.getElementById('submissionsContent');
    
    // 模拟用户提交的内容
    const submissions = [
        { id: 1, title: '商务邮件写作技巧', status: 'approved', date: '2024-01-15' },
        { id: 2, title: '德语面试常用表达', status: 'pending', date: '2024-01-20' },
        { id: 3, title: '职场沟通礼仪', status: 'rejected', date: '2024-01-18' }
    ];
    
    content.innerHTML = submissions.map(item => `
        <div class="submission-item">
            <div class="submission-title">${item.title}</div>
            <div class="submission-meta">
                <span class="submission-date">${item.date}</span>
                <span class="submission-status status-${item.status}" data-i18n="dashboard.status${item.status.charAt(0).toUpperCase() + item.status.slice(1)}">
                    ${i18nData[currentLanguage].dashboard['status' + item.status.charAt(0).toUpperCase() + item.status.slice(1)]}
                </span>
            </div>
        </div>
    `).join('');
}

function showProgressTab() {
    setDashboardActiveTab('progress');
    const content = document.getElementById('progressContent');
    
    content.innerHTML = `
        <div class="progress-stats">
            <div class="stat-item">
                <div class="stat-number">25</div>
                <div class="stat-label" data-i18n="dashboard.articlesRead">${i18nData[currentLanguage].dashboard.articlesRead}</div>
            </div>
            <div class="stat-item">
                <div class="stat-number">12</div>
                <div class="stat-label" data-i18n="dashboard.hoursListened">${i18nData[currentLanguage].dashboard.hoursListened}</div>
            </div>
            <div class="stat-item">
                <div class="stat-number">7</div>
                <div class="stat-label" data-i18n="dashboard.daysStreak">${i18nData[currentLanguage].dashboard.daysStreak}</div>
            </div>
        </div>
        <div class="progress-chart">
            <h4 data-i18n="dashboard.weeklyProgress">${i18nData[currentLanguage].dashboard.weeklyProgress}</h4>
            <div class="progress-bar">
                <div class="progress-fill" style="width: 65%;"></div>
            </div>
            <div class="progress-text">65%</div>
        </div>
    `;
}

function setDashboardActiveTab(tabName) {
    // 移除所有活动状态
    document.querySelectorAll('.dashboard-tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelectorAll('.dashboard-tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // 设置当前活动状态
    document.querySelector(`[onclick="show${tabName.charAt(0).toUpperCase() + tabName.slice(1)}Tab()"]`).classList.add('active');
    document.getElementById(`${tabName}Content`).classList.add('active');
}

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // 初始化语言设置
    initLanguage();
    
    // 初始化导航
    initNavigation();
    
    // 初始化模态框
    initModal();
    
    // 初始化级别卡片
    initLevelCards();
    
    // 初始化表单
    initForms();
    
    // 初始化访问量统计
    initVisitCounter();
    
    // 更新登录状态
    updateLoginStatus();
    
    // 初始化积分系统
    updatePointsDisplay();
});

// Navigation functionality
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Hamburger menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }

            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Close mobile menu
            if (navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // Update active link on scroll
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// Modal functionality
function initModal() {
    const modal = document.getElementById('contentModal');
    const closeBtn = document.querySelector('.close');

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Level card functionality
function initLevelCards() {
    const levelCards = document.querySelectorAll('.level-card');
    
    levelCards.forEach(card => {
        card.addEventListener('click', () => {
            const level = card.getAttribute('data-level');
            selectLevel(level);
        });
    });
}

// Utility functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

function selectLevel(level) {
    currentLevel = level;
    
    // Update visual feedback
    const levelCards = document.querySelectorAll('.level-card');
    levelCards.forEach(card => {
        card.classList.remove('selected');
        if (card.getAttribute('data-level') === level) {
            card.classList.add('selected');
        }
    });

    // Show success message
    showNotification(`已选择 ${level} 级别！现在可以开始学习相应内容。`);
    
    // Scroll to reading section
    setTimeout(() => {
        scrollToSection('reading');
    }, 1000);
}

function openReadingContent(type) {
    if (!currentLevel) {
        showNotification('请先选择您的德语水平级别！', 'warning');
        scrollToSection('levels');
        return;
    }

    const content = getContent('reading', type, currentLevel);
    if (content && content.length > 0) {
        displayReadingContent(content, type);
    } else {
        showNotification(`暂无 ${currentLevel} 级别的${getTypeDisplayName(type)}内容`, 'info');
    }
}

function openListeningContent(type) {
    if (!currentLevel) {
        showNotification('请先选择您的德语水平级别！', 'warning');
        scrollToSection('levels');
        return;
    }

    const content = getContent('listening', type, currentLevel);
    if (content && content.length > 0) {
        displayListeningContent(content, type);
    } else {
        showNotification(`暂无 ${currentLevel} 级别的${getTypeDisplayName(type)}内容`, 'info');
    }
}

function getContent(category, type, level) {
    return contentData[category]?.[type]?.[level] || [];
}

function getTypeDisplayName(type) {
    const typeNames = {
        news: '新闻',
        perfekt: 'Perfekt杂志',
        literature: '文学作品',
        podcast: '播客',
        video: '视频',
        radio: '广播'
    };
    return typeNames[type] || type;
}

function displayReadingContent(content, type) {
    const modal = document.getElementById('contentModal');
    const modalBody = document.getElementById('modalBody');
    
    // Start study session tracking
    startStudySession();
    
    let html = `
        <h2>${getTypeDisplayName(type)} - ${currentLevel}级别</h2>
        <div class="content-list">
    `;
    
    content.forEach((item, index) => {
        html += `
            <div class="content-item">
                <h3>${item.title}</h3>
                <div class="content-meta">
                    <span class="difficulty-badge">${item.difficulty}</span>
                    <span class="source">来源: ${item.source}</span>
                </div>
                <div class="content-text">
                    ${item.content}
                </div>
                <div class="vocabulary-section">
                    <h4>重点词汇:</h4>
                    <ul class="vocabulary-list">
                        ${item.vocabulary.map(word => `<li>${word}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
    });
    
    html += `
        </div>
        <div class="study-controls">
            <button class="btn btn-success" onclick="finishStudySession('reading', '${currentLevel}')">
                完成学习并获得积分
            </button>
        </div>
    `;
    modalBody.innerHTML = html;
    modal.style.display = 'block';
}

function displayListeningContent(content, type) {
    const modal = document.getElementById('contentModal');
    const modalBody = document.getElementById('modalBody');
    
    // Start study session tracking
    startStudySession();
    
    let html = `
        <h2>${getTypeDisplayName(type)} - ${currentLevel}级别</h2>
        <div class="content-list">
    `;
    
    content.forEach((item, index) => {
        html += `
            <div class="content-item">
                <h3>${item.title}</h3>
                <div class="content-meta">
                    <span class="difficulty-badge">${item.difficulty}</span>
                    <span class="duration">时长: ${item.duration}</span>
                </div>
                <p class="description">${item.description}</p>
                <div class="topics-section">
                    <h4>主要话题:</h4>
                    <div class="topic-tags">
                        ${item.topics.map(topic => `<span class="topic-tag">${topic}</span>`).join('')}
                    </div>
                </div>
                <button class="btn btn-primary" onclick="playContent('${item.url}')">
                    <i class="fas fa-play"></i> 开始收听/观看
                </button>
            </div>
        `;
    });
    
    html += `
        </div>
        <div class="study-controls">
            <button class="btn btn-success" onclick="finishStudySession('listening', '${currentLevel}')">
                完成学习并获得积分
            </button>
        </div>
    `;
    modalBody.innerHTML = html;
    modal.style.display = 'block';
}

function playContent(url) {
    if (url === '#') {
        showNotification('这是演示内容，实际使用时会播放真实的音频/视频', 'info');
    } else {
        window.open(url, '_blank');
    }
}

function finishStudySession(category, difficulty) {
    endStudySession(category, difficulty);
    
    // Close modal after finishing study session
    const modal = document.getElementById('contentModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 4000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle',
        error: 'times-circle'
    };
    return icons[type] || 'info-circle';
}

function getNotificationColor(type) {
    const colors = {
        success: '#10b981',
        warning: '#f59e0b',
        info: '#3b82f6',
        error: '#ef4444'
    };
    return colors[type] || '#3b82f6';
}

// Add CSS for notifications and content items
const additionalStyles = `
<style>
.notification-content {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.content-item {
    background: #f8fafc;
    border-radius: 8px;
    padding: 1.5rem;
    margin-bottom: 1.5rem;
    border-left: 4px solid #3b82f6;
}

.content-meta {
    display: flex;
    gap: 1rem;
    margin-bottom: 1rem;
    flex-wrap: wrap;
}

.difficulty-badge {
    background: #3b82f6;
    color: white;
    padding: 0.25rem 0.75rem;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 500;
}

.source, .duration {
    color: #64748b;
    font-size: 0.9rem;
}

.content-text {
    line-height: 1.8;
    margin-bottom: 1.5rem;
    font-size: 1.1rem;
}

.vocabulary-section, .topics-section {
    margin-top: 1.5rem;
}

.vocabulary-section h4, .topics-section h4 {
    color: #1e293b;
    margin-bottom: 0.5rem;
    font-size: 1rem;
}

.vocabulary-list {
    list-style: none;
    padding: 0;
}

.vocabulary-list li {
    background: white;
    padding: 0.5rem 1rem;
    margin-bottom: 0.5rem;
    border-radius: 6px;
    border-left: 3px solid #10b981;
}

.topic-tags {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin-bottom: 1rem;
}

.topic-tag {
    background: #eff6ff;
    color: #3b82f6;
    padding: 0.25rem 0.75rem;
    border-radius: 20px;
    font-size: 0.8rem;
}

.description {
    color: #64748b;
    margin-bottom: 1rem;
    font-style: italic;
}

/* 积分系统样式 */
.points-system {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 1.5rem;
    border-radius: 12px;
    margin-bottom: 1.5rem;
}

.points-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
}

.points-title {
    font-size: 1.2rem;
    font-weight: 600;
    margin: 0;
}

.total-points {
    font-size: 2rem;
    font-weight: bold;
    color: #ffd700;
}

.level-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
}

.current-level {
    background: rgba(255, 255, 255, 0.2);
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-weight: 500;
}

.study-time {
    font-size: 0.9rem;
    opacity: 0.9;
}

.progress-container {
    margin-bottom: 0.5rem;
}

.progress-bar {
    background: rgba(255, 255, 255, 0.2);
    height: 8px;
    border-radius: 4px;
    overflow: hidden;
}

.progress-fill {
    background: #ffd700;
    height: 100%;
    border-radius: 4px;
    transition: width 0.3s ease;
}

.progress-text {
    font-size: 0.8rem;
    opacity: 0.9;
    margin-top: 0.5rem;
}

.finish-study-btn {
    background: #10b981;
    color: white;
    border: none;
    padding: 0.75rem 1.5rem;
    border-radius: 6px;
    font-size: 1rem;
    cursor: pointer;
    margin-top: 1rem;
    transition: background-color 0.2s;
}

.finish-study-btn:hover {
    background: #059669;
}
</style>
`;

document.head.insertAdjacentHTML('beforeend', additionalStyles);