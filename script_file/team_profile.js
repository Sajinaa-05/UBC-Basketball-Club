
// big list of players
const profiles = {
    // --- MEN'S TEAM ---
    'm-coach': {
        name: 'Coach Carter',
        role: 'Head Coach (Men\'s)',
        image: 'assets/images/coach carter(men).png',
        stats: { 'Experience': '20+ Years', 'Focus': 'Defense', 'Style': 'Disciplined' },
        bio: 'Legendary coach with over 20 years of experience. Known for his disciplined approach and defensive schemes. He has led the team to multiple national titles.',
        quote: "Hard work beats talent when talent doesn't work hard."
    },
    'm-pg1': {
        name: 'James Wilson',
        role: 'Point Guard #23',
        bio: 'James "The Flash" Wilson is known for his explosive speed and court vision. Led the league in assists last season. A junior majoring in Sports Science.',
        quote: "I play every game like it's my last."
    },
    'm-pg2': {
        name: 'Trey Johnson',
        role: 'Point Guard #0',
        image: 'assets/images/trey johson(men).png',
        stats: { 'Age': '19', 'Height': "6'0\"", 'Style': 'Speed' },
        bio: 'Speedy guard specializing in transition offense and perimeter defense. Brings high energy off the bench.',
        quote: "Speed kills."
    },
    'm-sg1': {
        name: 'Alex Rivera',
        role: 'Shooting Guard #5',
        image: 'assets/images/alex rivera(men).png',
        stats: { '3P%': '45%', 'Height': "6'4\"", 'Age': '22' },
        bio: 'Sharpshooter from downtown. One of the most dangerous perimeter threats in the conference.',
        quote: "One shot, one opportunity."
    },
    'm-sg2': {
        name: 'Kobe Lewis',
        role: 'Shooting Guard #8',
        image: 'assets/images/kobe lewis(men).png',
        stats: { 'Scoring': 'Explosive', 'Height': "6'5\"", 'Age': '20' },
        bio: 'Explosive scorer who can finish at the rim with authority. Modeled his game after the greats.',
        quote: "Mamba mentality."
    },
    'm-sf1': {
        name: 'Michael Wokandi',
        role: 'Small Forward #22',
        image: 'assets/images/michael wokandi(men).png',
        stats: { 'Defense': 'Elite', 'Height': "6'7\"", 'Age': '24' },
        bio: 'Versatile wing defender who can guard 1 through 4. The backbone of the team\'s defense.',
        quote: "Defense wins championships."
    },
    'm-sf2': {
        name: 'Darius Miles',
        role: 'Small Forward #11',
        image: 'assets/images/darius miles(men).png',
        stats: { 'Dunking': 'High', 'Height': "6'8\"", 'Age': '23' },
        bio: 'High-flying athlete known for highlight-reel dunks. brings energy to every game.',
        quote: "The sky is the limit."
    },
    'm-pf1': {
        name: 'Marcus Green',
        role: 'Power Forward #10',
        image: 'assets/images/marcus green(men).png',
        stats: { 'Rebounding': 'High', 'Height': "6'9\"", 'Age': '22' },
        bio: 'Physical presence in the paint. A rebounding machine who dominates the glass.',
        quote: "Board man gets paid."
    },
    'm-pf2': {
        name: 'Tyrone Hill',
        role: 'Power Forward #34',
        image: 'assets/images/tyrone Hill(men).png',
        stats: { 'Shooting': 'Stretch 4', 'Height': "6'9\"", 'Age': '21' },
        bio: 'Stretch four who stretches the floor with his shooting. Creates spacing for the whole team.',
        quote: "Space the floor."
    },
    'm-c1': {
        name: 'David Lee',
        role: 'Center #15',
        image: 'assets/images/david lee(men).png',
        stats: { 'Blocks': 'Leader', 'Height': "7'0\"", 'Age': '23' },
        bio: 'Rim protector and defensive anchor of the team. Intimidates opponents in the paint.',
        quote: "Not in my house."
    },
    'm-c2': {
        name: 'Hakeem Olajuwon Jr.',
        role: 'Center #50',
        image: 'assets/images/hakeem olajuwon(men).png',
        stats: { 'Potential': 'High', 'Height': "7'1\"", 'Age': '20' },
        bio: 'Raw talent with massive upside and shot-blocking ability. Following in legendary footsteps.',
        quote: "Dream big."
    },

    // --- WOMEN'S TEAM ---
    'w-coach': {
        name: 'Sarah Baker',
        role: 'Head Coach (Women\'s)',
        image: 'assets/images/coach_women.png',
        stats: { 'Experience': 'Professional', 'Tactics': 'Elite', 'Focus': 'Development' },
        bio: 'Sarah Baker brings a wealth of tactical knowledge and a focus on player development. A former professional player herself.',
        quote: "Success is a journey, not a destination."
    },
    'w-pg1': {
        name: 'Dilaney Gibb',
        role: 'Point Guard #10',
        image: 'assets/images/delaney gibb(women).png',
        stats: { 'Leadership': 'Veteran', 'Height': "5'9\"", 'Age': '22' },
        bio: 'Veteran leader on the floor. Calm under pressure and directs the offense effectively.',
        quote: "Lead by example."
    },
    'w-pg2': {
        name: 'Kiana Linton',
        role: 'Point Guard #3',
        image: 'assets/images/kiana linton(women).png',
        stats: { 'Speed': 'Lightning', 'Height': "5'7\"", 'Age': '19' },
        bio: 'Lightning quick guard with a deadly crossover. Hard to guard one-on-one.',
        quote: "Catch me if you can."
    },
    'w-sg1': {
        name: 'Sarah Jenkins',
        role: 'Shooting Guard #5',
        image: 'assets/images/sarah_jenkins_1769007326945.png',
        stats: { 'PPG': '28.4', 'Height': "5'11\"", 'MVP': '2024' },
        bio: 'Team captain and leading scorer. Her range extends consistently beyond the arc.',
        quote: "Shooters shoot."
    },
    'w-sg2': {
        name: 'Diana Taurasi Jr.',
        role: 'Shooting Guard #12',
        image: 'assets/images/diana taurasi(women).png',
        stats: { 'Clutchness': 'High', 'Height': "6'0\"", 'Age': '27' },
        bio: 'Clutch performer who lives for big moments. Always wants the ball in crunch time.',
        quote: "Pressure is a privilege."
    },
    'w-sf1': {
        name: 'Emily Chen',
        role: 'Small Forward #24',
        image: 'assets/images/emily chen(women).png',
        stats: { 'Driving': 'Slasher', 'Height': "6'1\"", 'Age': '21' },
        bio: 'Slashing forward who excels at getting to the line. Constant offensive threat.',
        quote: "Attack the rim."
    },
    'w-sf2': {
        name: 'Maya Moore',
        role: 'Small Forward #23',
        image: 'assets/images/maya moore(women).png',
        stats: { 'Defense': 'Lockdown', 'Height': "6'0\"", 'Age': '22' },
        bio: 'Defensive specialist capable of locking down the opponent\'s best player.',
        quote: "Defense demands effort."
    },
    'w-pf1': {
        name: 'Candace Parker',
        role: 'Power Forward #32',
        image: 'assets/images/candace parker(women).png',
        stats: { 'Versatility': 'High', 'Height': "6'4\"", 'Age': '23' },
        bio: 'Versatile forward who handles the ball like a guard. complete all-around player.',
        quote: "Versatility is power."
    },
    'w-c1': {
        name: 'Brittney Griner',
        role: 'Center #42',
        image: 'assets/images/britney griner(women).png',
        stats: { 'Blocks': 'League Leader', 'Height': "6'8\"", 'Age': '24' },
        bio: 'Imposing force in the paint. Dominates the interior on both ends of the floor.',
        quote: "Dominate the paint."
    },
    'w-c2': {
        name: 'Lisa Leslie',
        role: 'Center #9',
        image: 'assets/images/lisa leslie(women).png',
        stats: { 'Footwork': 'Great', 'Height': "6'5\"", 'Age': '21' },
        bio: 'Agile center with great footwork. Can score in the post with a variety of moves.',
        quote: "Fundamentals first."
    },

    // --- JUNIOR TEAM ---
    'j-coach': {
        name: 'Mike Thompson',
        role: 'Youth Coach',
        image: 'assets/images/coach_junior.png',
        stats: { 'Experience': '8 Years', 'Mentorship': 'High', 'Energy': 'Unmatched' },
        bio: 'Mike Thompson is passionate about building the next generation of stars. He focuses on fundamentals, teamwork, and instilling a love for the game in young athletes.',
        quote: "Fundamentals win games."
    },
    'j-1': {
        name: 'Kevin Hart',
        role: 'Junior Point Guard',
        image: 'assets/images/kevin hart(jr).png',
        stats: { 'Year': '1st', 'Strength': 'Steals' },
        bio: 'Shows great potential in ball handling. Needs to work on jump shot consistency, but defense is elite.',
        quote: "Heart over height."
    },
    'j-2': {
        name: 'Michael Scott',
        role: 'Junior Shooting Guard',
        image: 'assets/images/michael scott (jr).png',
        stats: { 'Year': '2nd', 'Strength': '3-Point' },
        bio: 'A natural leader on the court. Great locker room presence.',
        quote: "You miss 100% of the shots you don't take."
    },
    'j-3': {
        name: 'Jim Halpert',
        role: 'Junior Small Forward',
        image: 'assets/images/jim halpert(jr).png',
        stats: { 'Year': '1st', 'Strength': 'Defense' },
        bio: 'Lanky defender with good instincts. Very coachable player.',
        quote: "Work smart."
    },
    'j-4': {
        name: 'Dwight Schrute',
        role: 'Junior Power Forward',
        image: 'assets/images/dwight schrute(jr).png',
        stats: { 'Year': '2nd', 'Strength': 'Rebounding' },
        bio: 'Intense competitor. High motor, sometimes too aggressive.',
        quote: "False. I am the best."
    },
    'j-5': {
        name: 'Stanley Hudson',
        role: 'Junior Center',
        image: 'assets/images/stanley hudson(jr).png',
        stats: { 'Year': '2nd', 'Strength': 'Post Defense' },
        bio: 'Unmovable object in the paint. Consistent effort is key.',
        quote: "Did I stutter?"
    },
    'j-6': {
        name: 'Ryan Howard',
        role: 'Junior Guard',
        image: 'assets/images/ryan howard(jr).png',
        stats: { 'Year': '1st', 'Strength': 'Driving' },
        bio: 'Quick first step. Developing well into a solid guard.',
        quote: "The temp."
    },

    // --- LEGENDS ---
    'l-1': {
        name: 'Michael Jordan',
        role: 'Legend - Shooting Guard',
        image: 'assets/images/legend_mj.png',
        stats: { 'Active': '1981-1984', 'Titles': 'National Champ' },
        bio: 'Widely considered the greatest basketball player of all time. Led the university to a national title in 1982.',
        quote: "I've failed over and over and over again in my life. And that is why I succeed."
    },
    'l-2': {
        name: 'Magic Johnson',
        role: 'Legend - Point Guard',
        image: 'assets/images/magic johson(legend).png',
        stats: { 'Active': '1977-1979', 'Titles': 'National Champ' },
        bio: 'Revolutionized the point guard position with his size and passing ability.',
        quote: "Ask not what your teammates can do for you."
    },
    'l-3': {
        name: 'Larry Bird',
        role: 'Legend - Small Forward',
        image: 'assets/images/larry bird(legend).png',
        stats: { 'Active': '1976-1979', 'Honors': 'Player of Year' },
        bio: 'Legendary shooter and competitor who put the university on the map.',
        quote: "Leadership is diving for a loose ball."
    },
    'l-4': {
        name: 'Kareem Abdul-Jabbar',
        role: 'Legend - Center',
        image: 'assets/images/Kareem Abdul-Jabbar(legend).png',
        stats: { 'Active': '1966-1969', 'Titles': '3x Champ' },
        bio: 'The most dominant college player ever. Master of the skyhook.',
        quote: "You have to be able to center yourself."
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const container = document.getElementById('profile-content');

    if (id && profiles[id]) {
        const p = profiles[id];

        let statsHtml = '';
        for (const [key, value] of Object.entries(p.stats)) {
            statsHtml += `
                <div class="stat-box">
                    <span class="stat-value">${value}</span>
                    <span class="stat-label">${key}</span>
                </div>
            `;
        }

        container.innerHTML = `
            <div class="profile-card-large">
                <div class="profile-image-section">
                    <img src="${p.image}" alt="${p.name}" class="profile-main-img">
                </div>
                <div class="profile-info-section">
                    <h1 class="fade-in-up">${p.name}</h1>
                    <h3 class="role fade-in-up delay-1">${p.role}</h3>
                    
                    <div class="profile-stats fade-in-up delay-1">
                        ${statsHtml}
                    </div>

                    <div class="profile-bio fade-in-up delay-1">
                        <h2>Biography</h2>
                        <p>${p.bio}</p>
                    </div>

                    <blockquote class="profile-quote fade-in-up delay-1">
                        "${p.quote}"
                    </blockquote>
                </div>
            </div>
    `;
    }

    // Floating buttons (Scroll to top, theme toggle, chat) are now handled globally by chatbot.js
});


document.addEventListener('DOMContentLoaded', () => {

    // all the player info

    const teamsData = {
        men: [
            // Point Guards
            { id: 'm-pg1', name: 'James Wilson', role: 'Point Guard', number: '#23', height: '6\'2"', age: '21', bio: 'Elite playmaker with incredible vision. Led the league in assists last season.', img: 'assets/images/james_wilson_1769007112157.png', type: 'standard' },
            { id: 'm-pg2', name: 'Trey Johnson', role: 'Point Guard', number: '#0', height: '6\'0"', age: '19', bio: 'Speedy guard specializing in transition offense and perimeter defense.', img: 'assets/images/trey johson(men).png', type: 'standard' },

            // Shooting Guards
            { id: 'm-sg1', name: 'Alex Rivera', role: 'Shooting Guard', number: '#5', height: '6\'4"', age: '22', bio: 'Sharpshooter from downtown. 45% 3PT shooting average.', img: 'assets/images/alex rivera(men).png', type: 'standard' },
            { id: 'm-sg2', name: 'Kobe Lewis', role: 'Shooting Guard', number: '#8', height: '6\'5"', age: '20', bio: 'Explosive scorer who can finish at the rim with authority.', img: 'assets/images/kobe lewis(men).png', type: 'standard' },

            // Small Forwards
            { id: 'm-sf1', name: 'Michael Wokandi', role: 'Small Forward', number: '#22', height: '6\'7"', age: '24', bio: 'Versatile wing defender who can guard 1 through 4.', img: 'assets/images/michael wokandi(men).png', type: 'standard' },
            { id: 'm-sf2', name: 'Darius Miles', role: 'Small Forward', number: '#11', height: '6\'8"', age: '23', bio: 'High-flying athlete known for highlight-reel dunks.', img: 'assets/images/darius miles(men).png', type: 'standard' },

            // Power Forwards
            { id: 'm-pf1', name: 'Marcus Green', role: 'Power Forward', number: '#10', height: '6\'9"', age: '22', bio: 'Physical presence in the paint. Rebounding machine.', img: 'assets/images/marcus green(men).png', type: 'standard' },
            { id: 'm-pf2', name: 'Tyrone Hill', role: 'Power Forward', number: '#34', height: '6\'9"', age: '21', bio: 'Stretch four who stretches the floor with his shooting.', img: 'assets/images/tyrone Hill(men).png', type: 'standard' },

            // Centers
            { id: 'm-c1', name: 'David Lee', role: 'Center', number: '#15', height: '7\'0"', age: '23', bio: 'Rim protector and defensive anchor of the team.', img: 'assets/images/david lee(men).png', type: 'standard' },
            { id: 'm-c2', name: 'Hakeem Olajuwon Jr.', role: 'Center', number: '#50', height: '7\'1"', age: '20', bio: 'Raw talent with massive upside and shot-blocking ability.', img: 'assets/images/hakeem olajuwon(men).png', type: 'standard' }
        ],
        women: [
            // Point Guards
            { id: 'w-pg1', name: 'Dilaney Gibb', role: 'Point Guard', number: '#10', height: '5\'9"', age: '22', bio: 'Veteran leader on the floor. Calm under pressure.', img: 'assets/images/delaney gibb(women).png', type: 'standard' },
            { id: 'w-pg2', name: 'Kiana Linton', role: 'Point Guard', number: '#3', height: '5\'7"', age: '19', bio: 'Lightning quick guard with a deadly crossover.', img: 'assets/images/kiana linton(women).png', type: 'standard' },

            // Shooting Guards
            { id: 'w-sg1', name: 'Sarah Jenkins', role: 'Shooting Guard', number: '#5', height: '5\'11"', age: '21', bio: 'Team captain and leading scorer. 2024 MVP.', img: 'assets/images/sarah_jenkins_1769007326945.png', type: 'standard' },
            { id: 'w-sg2', name: 'Diana Taurasi Jr.', role: 'Shooting Guard', number: '#12', height: '6\'0"', age: '27', bio: 'Clutch performer who lives for big moments.', img: 'assets/images/diana taurasi(women).png', type: 'standard' },

            // Small Forwards
            { id: 'w-sf1', name: 'Emily Chen', role: 'Small Forward', number: '#24', height: '6\'1"', age: '21', bio: 'Slashing forward who excels at getting to the line.', img: 'assets/images/emily chen(women).png', type: 'standard' },
            { id: 'w-sf2', name: 'Maya Moore', role: 'Small Forward', number: '#23', height: '6\'0"', age: '22', bio: 'Defensive specialist capable of locking down the opponent\'s best player.', img: 'assets/images/maya moore(women).png', type: 'standard' },

            // Power Forwards
            { id: 'w-pf1', name: 'Candace Parker', role: 'Power Forward', number: '#32', height: '6\'4"', age: '23', bio: 'Versatile forward who handles the ball like a guard.', img: 'assets/images/candace parker(women).png', type: 'standard' },

            // Centers
            { id: 'w-c1', name: 'Brittney Griner', role: 'Center', number: '#42', height: '6\'8"', age: '24', bio: 'Imposing force in the paint. League leader in blocks.', img: 'assets/images/britney griner(women).png', type: 'standard' },
            { id: 'w-c2', name: 'Lisa Leslie', role: 'Center', number: '#9', height: '6\'5"', age: '21', bio: 'Agile center with great footwork.', img: 'assets/images/lisa leslie(women).png', type: 'standard' }
        ],
        juniors: [
            { id: 'j-1', name: 'Kevin Hart', role: 'Point Guard', age: '1st Year', bio: 'Shows great potential in ball handling.', strength: 'Excellent in steals', coachFeedback: 'Needs to work on jump shot consistency, but defense is elite.', img: 'assets/images/kevin hart(jr).png', type: 'junior' },
            { id: 'j-2', name: 'Michael Scott', role: 'Shooting Guard', age: '2nd Year', bio: 'A natural leader on the court.', strength: '3-Point Shooting', coachFeedback: 'Great locker room presence.', img: 'assets/images/michael scott (jr).png', type: 'junior' },
            { id: 'j-3', name: 'Jim Halpert', role: 'Small Forward', age: '1st Year', bio: 'Lanky defender with good instincts.', strength: 'Perimeter Defense', coachFeedback: 'Very coachable.', img: 'assets/images/jim halpert(jr).png', type: 'junior' },
            { id: 'j-4', name: 'Dwight Schrute', role: 'Power Forward', age: '2nd Year', bio: 'Intense competitor depending on the matchup.', strength: 'Rebounding', coachFeedback: 'High motor, sometimes too aggressive.', img: 'assets/images/dwight schrute(jr).png', type: 'junior' },
            { id: 'j-5', name: 'Stanley Hudson', role: 'Center', age: '2nd Year', bio: 'Unmovable object in the paint.', strength: 'Post Defense', coachFeedback: 'Consistent effort is key.', img: 'assets/images/stanley hudson(jr).png', type: 'junior' },
            { id: 'j-6', name: 'Ryan Howard', role: 'Guard', age: '1st Year', bio: 'Quick first step.', strength: 'Driving', coachFeedback: 'Developing well.', img: 'assets/images/ryan howard(jr).png', type: 'junior' }
        ],
        coaches: [
            { id: 'm-coach', name: 'Coach Carter', teamAffiliation: "Men's Team", role: 'Head Coach', height: 'N/A', age: '55', bio: 'Legendary coach with over 20 years of experience. Known for his disciplined approach and defensive schemes.', img: 'assets/images/coach carter(men).png', type: 'coach' },
            { id: 'w-coach', name: 'Sarah Baker', teamAffiliation: "Women's Team", role: 'Head Coach', height: 'N/A', age: '38', bio: 'Former professional player turned coach. brings a wealth of tactical knowledge and player development skills.', img: 'assets/images/coach_women.png', type: 'coach' },
            { id: 'j-coach', name: 'Mike Thompson', teamAffiliation: "Junior Team", role: 'Youth Coach', age: '32', bio: 'Passionate about developing young talent. Focuses on fundamentals and teamwork.', strength: 'Patience', coachFeedback: 'Great mentor.', img: 'assets/images/coach_junior.png', type: 'coach' }
        ],
        legends: [
            { id: 'l-1', name: 'Michael Jordan', role: 'Shooting Guard', activeYears: '1981-1984', achievements: 'National Champion, POV, Consensus All-American', bio: 'Widely considered the greatest basketball player of all time. Led the university to a national title in 1982.', img: 'assets/images/legend_mj.png', type: 'legend' },
            { id: 'l-2', name: 'Magic Johnson', role: 'Point Guard', activeYears: '1977-1979', achievements: 'National Champion, Final Four MOP', bio: 'Revolutionized the point guard position with his size and passing ability.', img: 'assets/images/magic johson(legend).png', type: 'legend' },
            { id: 'l-3', name: 'Larry Bird', role: 'Small Forward', activeYears: '1976-1979', achievements: 'National Player of the Year', bio: 'Legendary shooter and competitor who put the university on the map.', img: 'assets/images/larry bird(legend).png', type: 'legend' },
            { id: 'l-4', name: 'Kareem Abdul-Jabbar', role: 'Center', activeYears: '1966-1969', achievements: '3x National Champion, 3x Player of the Year', bio: 'The most dominant college player ever. Master of the skyhook.', img: 'assets/images/Kareem Abdul-Jabbar(legend).png', type: 'legend' }
        ]
    };

    // keeping track of what is clicked
    let currentMenFilter = 'all';
    let currentWomenFilter = 'all';
    let currentJuniorsFilter = 'all';
    let currentLegendsFilter = 'all';
    let currentSearchTerm = '';

    // Modal State
    let modalList = [];
    let modalIndex = 0;

    // getting things from the html
    const menRoster = document.getElementById('men-roster');
    const womenRoster = document.getElementById('women-roster');
    const juniorsRoster = document.getElementById('juniors-roster');
    const legendsRoster = document.getElementById('legends-roster');
    const coachesRoster = document.getElementById('coaches-roster');

    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('player-search');

    // Modal Elements
    const modal = document.getElementById('profile-modal');
    const closeModal = document.querySelector('.close-modal');
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');

    const modalImg = document.getElementById('modal-img');
    const modalName = document.getElementById('modal-name');
    const modalRole = document.getElementById('modal-role');
    const modalStatsContainer = document.querySelector('.modal-stats'); // Wrapper
    const modalBio = document.getElementById('modal-bio');


    // functions to make things work

    function renderRoster(teamKey, container) {
        if (!container) return;
        container.innerHTML = '';

        let data = teamsData[teamKey];

        // Apply Position Filter
        let filter = 'all';
        if (teamKey === 'men') filter = currentMenFilter;
        else if (teamKey === 'women') filter = currentWomenFilter;
        else if (teamKey === 'juniors') filter = currentJuniorsFilter;
        else if (teamKey === 'legends') filter = currentLegendsFilter;

        if (filter !== 'all') {
            data = data.filter(p => p.role === filter);
        }

        if (currentSearchTerm) {
            const term = currentSearchTerm.toLowerCase();
            data = data.filter(p =>
                p.name.toLowerCase().includes(term) ||
                p.role.toLowerCase().includes(term) ||
                (p.number && p.number.includes(term))
            );
        }

        if (data.length === 0) {
            container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">No players found.</p>`;
            return;
        }

        data.forEach(player => {
            const card = document.createElement('div');
            card.classList.add('card');
            if (player.type === 'legend') card.classList.add('legend-card');
            else card.classList.add('player-card');

            // Image Logic
            let imgHTML = '';
            if (player.img.includes('placeholder')) {
                // Determine gradient class based on team if possible or generic
                let gradClass = 'placeholder-p1';
                if (teamKey === 'women') gradClass = 'placeholder-p5';
                if (teamKey === 'legends') gradClass = 'placeholder-old1';
                if (teamKey === 'juniors') gradClass = 'placeholder-p2';

                imgHTML = `<div class="card-image ${gradClass}"></div>`;
            } else {
                imgHTML = `<img src="${player.img}" alt="${player.name}" class="card-image" onerror="this.onerror=null; this.src='assets/images/UBC logo.png'">`;
            }

            // Card Content Logic
            let overlayOrBadge = '';
            if (player.number) {
                overlayOrBadge = `<div class="player-number">${player.number}</div>`;
            } else if (player.activeYears) {
                overlayOrBadge = `<div class="player-number" style="font-size: 0.8rem; width: auto; border-radius: 4px;">${player.activeYears}</div>`;
            } else if (player.teamAffiliation) {
                overlayOrBadge = `<div class="player-number" style="font-size: 0.8rem; width: auto; border-radius: 4px;">${player.teamAffiliation}</div>`;
            }

            // Junior Specific: Strength
            let extraInfo = '';
            if (player.strength) {
                extraInfo = `<p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 10px;">Strength: ${player.strength}</p>`;
            }

            card.innerHTML = `
                <div class="card-image-wrapper">
                    ${imgHTML}
                    ${overlayOrBadge}
                </div>
                <div class="card-content">
                    <h3>${player.name}</h3>
                    <span class="role">${player.role}</span>
                    ${extraInfo}
                    <button class="btn-meet" data-id="${player.id}">View Profile</button>
                </div>
            `;

            container.appendChild(card);

            // Add native click event for the button
            const btn = card.querySelector('.btn-meet');
            btn.addEventListener('click', () => openModal(player, data));
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const team = btn.dataset.team;
            const pos = btn.dataset.pos;

            document.querySelectorAll(`.filter-btn[data-team="${team}"]`).forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            if (team === 'men') currentMenFilter = pos;
            else if (team === 'women') currentWomenFilter = pos;
            else if (team === 'juniors') currentJuniorsFilter = pos;
            else if (team === 'legends') currentLegendsFilter = pos;

            renderAll();
        });
    });

    searchInput.addEventListener('input', (e) => {
        currentSearchTerm = e.target.value;
        renderAll();
    });

    function renderAll() {
        renderRoster('men', menRoster);
        renderRoster('women', womenRoster);
        renderRoster('juniors', juniorsRoster);
        renderRoster('legends', legendsRoster);
        renderRoster('coaches', coachesRoster);
    }

    function openModal(player, currentCtxList) {
        modalList = currentCtxList;
        modalIndex = currentCtxList.findIndex(p => p.id === player.id);

        updateModalContent();
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    function closeModalHandler() {
        modal.classList.remove('show');
        document.body.style.overflow = '';
    }

    function updateModalContent() {
        const p = modalList[modalIndex];

        modalName.textContent = p.name;
        modalRole.textContent = p.role;
        modalBio.innerHTML = p.bio; // Allow HTML in bio if needed

        // Dynamic Stats Section
        modalStatsContainer.innerHTML = ''; // Clear previous

        if (p.type === 'junior') {
            createStatItem('Year', p.age);
            createStatItem('Strength', p.strength);
            if (p.coachFeedback) {
                modalBio.innerHTML += `<br><br><strong style="color: var(--accent-color)">Coach Feedback:</strong> "${p.coachFeedback}"`;
            }
        } else if (p.type === 'legend') {
            createStatItem('Active Years', p.activeYears);
            if (p.achievements) {
                modalBio.innerHTML = `<strong style="color: var(--accent-color)">Achievements:</strong> ${p.achievements}<br><br>${p.bio}`;
            }
        } else if (p.type === 'coach') {
            // Coach specific stats
            createStatItem('Role', 'Head Coach'); // Optional redundancy
            // If we have 'experience' field in data, we could show it.
            // For now, standard bio is fine. We can suppress Number/Height/Age if desired.
            if (p.age) createStatItem('Age', p.age);
        } else {
            // Standard Player
            createStatItem('#', p.number);
            createStatItem('Height', p.height);
            createStatItem('Age', p.age);
        }

        // Image
        if (p.img.includes('placeholder')) {
            modalImg.style.display = 'none';
            modalImg.parentElement.style.background = 'linear-gradient(45deg, #1b2e4f, #ffd700)';
        } else {
            modalImg.style.display = 'block';
            modalImg.src = p.img;
        }
    }

    function createStatItem(label, value) {
        if (!value) return;
        const span = document.createElement('span');
        span.style.marginRight = '15px';
        span.innerHTML = `<span style="color:var(--text-muted); font-size: 0.8rem; text-transform:uppercase;">${label}:</span> ${value}`;
        modalStatsContainer.appendChild(span);
    }

    function nextPlayer() {
        if (modalList.length <= 1) return;
        modalIndex = (modalIndex + 1) % modalList.length;
        updateModalContent();
    }

    function prevPlayer() {
        if (modalList.length <= 1) return;
        modalIndex = (modalIndex - 1 + modalList.length) % modalList.length;
        updateModalContent();
    }

    // Modal Event Listeners
    closeModal.addEventListener('click', closeModalHandler);
    nextBtn.addEventListener('click', nextPlayer);
    prevBtn.addEventListener('click', prevPlayer);

    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModalHandler();
    });

    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('show')) return;
        if (e.key === 'Escape') closeModalHandler();
        if (e.key === 'ArrowRight') nextPlayer();
        if (e.key === 'ArrowLeft') prevPlayer();
    });

    // highlighting the link for the section we are in
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const observerOptions = { root: null, rootMargin: '-20% 0px -60% 0px', threshold: 0 };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => link.classList.remove('active'));
                const activeId = entry.target.getAttribute('id');
                const activeLink = document.querySelector(`.nav-link[href="#${activeId}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));

    // Redundant theme/scroll logic removed (handled by chatbot.js)

    // mobile menu button
    const hamburger = document.querySelector('.hamburger');
    const centerNav = document.querySelector('.center-nav');

    if (hamburger && centerNav) {
        hamburger.addEventListener('click', () => {
            centerNav.classList.toggle('active');
        });

        // Close menu when clicking a link
        const navLinksMobile = centerNav.querySelectorAll('a');
        navLinksMobile.forEach(link => {
            link.addEventListener('click', () => {
                centerNav.classList.remove('active');
            });
        });
    }

    // smooth scrolling to sections
    // Specifically to handle the sticky header offset
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href.startsWith('http')) return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                // Close mobile menu if open
                if (centerNav) centerNav.classList.remove('active');

                const headerOffset = 80; // approx nav height
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });


    renderAll();
});

//Scroll buttom to top btn
document.addEventListener('DOMContentLoaded', () => {
    const scrollBtn = document.querySelector('.scroll-to-top');

    if (!scrollBtn) {
        console.error("Scroll button not found! Check class name.");
        return;
    }

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollBtn.style.display = 'flex';
        } else {
            scrollBtn.style.display = 'none';
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
//Scroll Nav bar when scroll down
document.addEventListener('DOMContentLoaded', () => {
    let lastScrollTop = 0;
    const navbar = document.querySelector('.nav');
    const scrollThreshold = 5; // Minimum scroll amount to trigger change

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Prevent negative scroll values (mobile bounce)
        if (scrollTop < 0) return;

        // Always show navbar at very top
        if (scrollTop < 10) {
            navbar.classList.remove('nav-hidden');
            lastScrollTop = scrollTop;
            return;
        }

        if (Math.abs(lastScrollTop - scrollTop) <= scrollThreshold) return;

        if (scrollTop > lastScrollTop) {
            // Scrolling Down -> Hide Navbar
            navbar.classList.add('nav-hidden');
        } else {
            // Scrolling Up -> Show Navbar
            navbar.classList.remove('nav-hidden');
        }

        lastScrollTop = scrollTop;
    });
});