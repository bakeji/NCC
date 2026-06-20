export type Blog = {
    id: string
    title: string
    excerpt: string
    body: string[]   // array of paragraphs
    category: string
    author: string
    authorRole: string
    date: string
    readTime: string
    image: string
    slug: string
}

export const blogs: Blog[] = [
    {
        id: '1',
        title: 'Walking in Faith: Lessons from Abraham',
        excerpt: 'Faith is not the absence of doubt — it is choosing to move forward even when the path is unclear. Abrahams journey teaches us what it truly means to trust God completely.',
        body: [
            'Abraham did not know where he was going. That single line from Hebrews 11:8 is perhaps the most honest description of what faith actually looks like in practice. Not a triumphant march into a well-mapped future — but a step into the unknown, taken because the voice of God was more certain than any visible road.',
            'Most of us want to see the whole staircase before we take the first step. We want guarantees, contingency plans, and a clearly-lit path. God rarely offers that. What He offers instead is Himself — His character, His promises, and the testimony of those who walked before us.',
            'Abraham left Ur of the Chaldeans with his household, his livestock, and a promise that stretched beyond anything he could verify with his own eyes. He would become the father of a great nation. His name would be made great. Through him, all the families of the earth would be blessed. None of it was visible in that moment. All of it was held in trust.',
            'What does this mean for us today? It means faith is not a feeling of certainty. It is a posture of trust. On the days when prayer feels hollow and the silence of heaven is deafening, Abrahams story reminds us that the walk is the point. God was forming something in Abraham through the journey itself — patience, dependence, a heart that had learned to hold blessings loosely.',
            'The call on your life may not come with a detailed itinerary. But the God who called Abraham is the same God who calls you. He does not change. His purposes do not fail. And His faithfulness is the only map you will ever need.',
        ],
        category: 'Faith & Devotion',
        author: 'Pastor Emmanuel Adeyemi',
        authorRole: 'Senior Pastor, NCC Ifako',
        date: 'June 8, 2025',
        readTime: '5 min read',
        image: '/blog/blog-pic.png',
        slug: 'walking-in-faith-lessons-from-abraham',
    },
    {
        id: '2',
        title: 'The Power of Corporate Prayer',
        excerpt: 'There is something uniquely powerful about believers gathering together in prayer. When we align our hearts and voices, heaven responds in ways that transform lives.',
        body: [
            'The early church did not have a building, a media team, or a structured programme. What they had was prayer — and it changed the world. Acts 1:14 describes them as continuing "with one accord in prayer and supplication." That phrase, one accord, is worth sitting with. It speaks of a unity of purpose, a shared hunger, a collective leaning into God.',
            'Corporate prayer is not simply many individual prayers happening in the same room. It is something qualitatively different. When believers gather with one mind and one spirit, there is a dimension of agreement that carries its own spiritual weight. Jesus said it plainly: "If two of you agree on earth about anything they ask, it will be done for them by my Father in heaven."',
            'We have experienced this at NCC Ifako. Tuesday evenings have produced testimonies that could fill volumes — healings, restored marriages, breakthroughs in employment, peace in homes where chaos once reigned. Not because our prayers are eloquent, but because we show up together, and God honours that.',
            'If you have been praying in isolation, wrestling with burdens too heavy for one person to carry, we invite you to bring those burdens to the community. Prayer was never meant to be a solo sport. The Body of Christ is most powerful when it functions as a body — unified, interceding, expectant.',
            'Join us any Tuesday at 6:00 PM. Come as you are. Leave having encountered God together.',
        ],
        category: 'Prayer',
        author: 'Deacon Grace Okafor',
        authorRole: 'Head of Prayer Ministry',
        date: 'May 28, 2025',
        readTime: '4 min read',
        image: '/images/blog/blog2.jpg',
        slug: 'the-power-of-corporate-prayer',
    },
    {
        id: '3',
        title: 'Raising Godly Children in a Modern World',
        excerpt: 'Parenting in todays world comes with unique challenges. Here are biblical principles that help parents nurture their childrens faith in a digitally-distracted generation.',
        body: [
            'The screens are winning. That is the quiet fear many Christian parents carry into our church, though few say it out loud. Their children know how to navigate YouTube before they can read a Bible verse. They absorb thousands of hours of media each year and perhaps a handful of hours of intentional spiritual formation. The gap is real, and it is growing.',
            'But the answer is not panic. It is not technology bans or retreating from the world. The answer is what it has always been — a home where God is not a Sunday event but the thread running through everyday life. Deuteronomy 6 describes it as speaking of God when you sit, when you walk, when you lie down, when you rise. Discipleship happened in the rhythms of ordinary life, not just in formal religious instruction.',
            'What does that look like practically? It might be praying together at the dinner table — not a rote recitation but a real conversation with God. It might be watching a film together and asking, "What does this say about how people see the world? What does God say about it?" It is the small, repeated acts of pointing children toward the truth that compound over time into a living faith.',
            'Children are not the church of tomorrow. They are the church of today. At NCC Ifako, our Childrens Church exists because we believe the faith formed in a childs earliest years is the foundation everything else is built on. We take that responsibility seriously.',
            'If you are a parent feeling overwhelmed, you are not alone. Parenting is one of the hardest callings God gives. But you are not doing it without help. The community around you, and the God above you, are both deeply invested in your childrens future.',
        ],
        category: 'Family',
        author: 'Minister Funke Balogun',
        authorRole: 'Childrens Ministry Lead',
        date: 'May 14, 2025',
        readTime: '6 min read',
        image: '/images/blog/blog3.jpg',
        slug: 'raising-godly-children-in-a-modern-world',
    },
    {
        id: '4',
        title: 'Understanding Grace: More Than Unmerited Favour',
        excerpt: 'Many believers know the textbook definition of grace — but few have fully experienced its transforming power. What does it mean to truly live under grace?',
        body: [
            '"Grace is unmerited favour." Most of us learned that definition early. It is accurate, as far as it goes. But like a photograph of a landscape, it captures the fact of the thing without conveying the full weight and beauty of standing inside it.',
            'Grace is not merely the mechanism by which God overlooks our failures. It is the very atmosphere in which the Christian life is meant to be lived. Paul writes in Romans 5:2 that we have "access by faith into this grace in which we stand." That word stand is present tense, continuous. Grace is not a transaction that happened at salvation and then receded. It is the ground beneath your feet right now.',
            'The tragedy is that many believers live beneath their inheritance. They know they are forgiven in theory, but they carry their failures like debt — quietly convinced that God is tolerating rather than delighting in them. That is not grace. That is grace misunderstood.',
            'Titus 2:11-12 tells us that the grace of God "trains us." Grace is not passive. It is an active, formative force that teaches us to say no to ungodliness and yes to lives of integrity and devotion. You do not earn your way to grace, but grace, once received, begins to reshape you from the inside out.',
            'To live under grace is to be released from the exhausting performance of trying to earn Gods approval, and to discover that His approval, fully given in Christ, is the very thing that empowers you to become who He created you to be.',
        ],
        category: 'Theology',
        author: 'Pastor Emmanuel Adeyemi',
        authorRole: 'Senior Pastor, NCC Ifako',
        date: 'April 30, 2025',
        readTime: '5 min read',
        image: '/images/blog/blog4.jpg',
        slug: 'understanding-grace-more-than-unmerited-favour',
    },
    {
        id: '5',
        title: 'Serving Your Community: A Call to Action',
        excerpt: 'The church does not exist within four walls. Discover how NCC Ifako members are stepping outside the building to meet real needs in our neighbourhood.',
        body: [
            'Jesus did not stay in the synagogue. He walked into the margins — to the sick, the outcast, the overlooked, the forgotten. If the church is the body of Christ, it follows that the church must go where Jesus would go. That means the streets of Ifako. The homes where families are struggling. The schools where children lack basic resources. The corners where young people drift without direction.',
            'This is not a new idea. But in every generation, it requires a fresh decision. It is easy for a local church to become comfortable, focused inward, mistaking activity within the building for impact in the community. The two are not the same.',
            'At NCC Ifako, our outreach team has been making that distinction with increasing clarity. In the past year, we have run feeding programmes for over two hundred families in our immediate neighbourhood. We have partnered with local schools to donate learning materials. We have organised medical outreaches in collaboration with healthcare volunteers from our congregation.',
            'None of this is to celebrate ourselves. It is to say: this is possible. With whatever God has placed in our hands — time, skill, finances, compassion — we can make a measurable difference in the lives of real people around us.',
            'If you have been looking for a way to serve beyond Sunday, our outreach ministry is an open door. You do not need a title or a theological degree. You need a willing heart and a few hours. The need is real, and so is the opportunity.',
        ],
        category: 'Community',
        author: 'Deaconess Amaka Eze',
        authorRole: 'Outreach Coordinator',
        date: 'April 15, 2025',
        readTime: '5 min read',
        image: '/images/blog/blog5.jpg',
        slug: 'serving-your-community-a-call-to-action',
    },
    {
        id: '6',
        title: 'Why Bible Study Still Matters',
        excerpt: 'In an age of podcasts and social media devotionals, is dedicated Bible study becoming a lost art? We make the case for going deeper into the Word.',
        body: [
            'We live in the golden age of Christian content. Podcasts, YouTube sermons, Instagram devotionals, Twitter theology — the volume of spiritual material available at our fingertips has never been higher. And yet, by most measures, biblical literacy is declining. We are consuming more content about the Bible while reading the Bible itself less and less.',
            'There is a difference between inspiration and formation. A well-produced podcast can encourage you. A moving sermon clip can stir your emotions. But these are supplements, not substitutes. The Word of God, read slowly and repeatedly, does something in the human soul that no amount of secondary content can replicate.',
            'Hebrews 4:12 describes the Word as "living and active, sharper than any two-edged sword." That language is not metaphor for effect — it is a description of function. The Bible is not a static text waiting to be decoded. It is a living instrument in the hands of the Holy Spirit, capable of reaching places in us that nothing else can access.',
            'Our Tuesday Bible Study exists because we believe this. We do not rush through chapters for the sake of completion. We slow down, ask questions, sit with the tension, and allow the text to address us — not just inform us. Regulars will tell you: the person who walks in the door is never quite the same as the one who leaves.',
            'If you have drifted from consistent engagement with Scripture, we gently invite you back. Not out of obligation, but because there is something in those pages that was written with you in mind.',
        ],
        category: 'Bible Study',
        author: 'Elder Samuel Nwosu',
        authorRole: 'Elder & Bible Study Teacher',
        date: 'March 30, 2025',
        readTime: '5 min read',
        image: '/images/blog/blog6.jpg',
        slug: 'why-bible-study-still-matters',
    },
]