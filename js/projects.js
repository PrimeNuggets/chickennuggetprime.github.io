function newDate(month, day, year) {
    return new Date(year, month - 1, day)
}

const aboutMe = [
    'I am an aspiring Systems Designer with a strong programming passion for creating engaging and immersive experiences. Most of my public projects are school-related with the exception of ',
    {
        'Type': 'Link',
        'Href': 'https://www.elecbyte.com/mugendocs/mugen.html',
        'Display Text': 'MUGEN',
    },
    ' content I create as a hobby. My public MUGEN content is published primarily on my ',
    {
        'Type': 'Link',
        'Href': 'https://mugenarchive.com/forums/member.php?222603-Chickennuggetprime',
        'Display Text': 'MugenArchive', //Mugen archive is currently down
    },
    ' account and ',
    {
        'Type': 'Link',
        'Href': 'https://www.patreon.com/PrimeNuggets',
        'Display Text': 'Patreon',
    },
    '.',
    {
        'Type': 'New Line',
    },
    {
        'Type': 'New Line',
    },
    'A lot of what I focus on in my designs is combat systems, i.e.: entity stats, leveling mechanics, pathfinding AI, combat AI, etc. These systems are my preference to manage because I love to see my creations not only move from point A to point B. But to do so with a purpose.',
    {
        'Type': 'New Line',
    },
    'One other major thing I focus on is the design of the system itself. Things like the UI, physics, controls, etc. While less of a preference, I do like to spend a large amount of time making sure the framework of my game feels smooth or simple for a player to manage.'
]

const schools = [
    {
        'Name': 'Montgomery College',
        'ID': 'schools:mc',
    },
    {
        'Name': 'University of Baltimore',
        'ID': 'schools:ub',
    },
]

const languageMap = {
    'Roblox': 'Lua',
    'RPGMaker': 'Ruby',
    'Unity': 'C#',
    'Unreal Engine': 'C++',
    'Minecraft': 'Java',
    'M.U.G.E.N': 'M.U.G.E.N Coding Language', //Software specific
    'Ikemen': 'M.U.G.E.N Coding Language', //Software specific
}

//For M.U.G.E.N / Ikemen projects, explain that the game engine was created by the developers & assets (like stages, characters, & screenpacks) are created by the community. I create characters.

const projects = [
    {
        'Name': 'M.U.G.E.N Character: Batman',
        'ID': 'projects:batman',
        'Engine': ['M.U.G.E.N'],
        'Tags': ['2D', 'Mod', 'Edit'],
        'Team': 1,
        'Description': '',
        'Links': [
            {
                'Name': 'Patreon Post',
                'Href': 'https://www.patreon.com/PrimeNuggets/posts/batman-gadgets-61547965?utm_medium=clipboard_copy&utm_source=copyLink&utm_campaign=postshare_creator&utm_content=join_link',
            },
        ],
        'Project Date': {
            'Start': null, // Date not recorded yet
        },
        'Media': [],
    },
    {
        'Name': 'M.U.G.E.N Character: Raven',
        'ID': 'projects:raven',
        'Engine': ['M.U.G.E.N'],
        'Tags': ['2D', 'Mod', 'Highlight'],
        'Team': 1,
        'Description': 'I built Raven as a ranged fighter for M.U.G.E.N. Using existing sprites and audio, I assembled her animations and programmed her moveset and passive visual effects.',
        'Links': [
            {
                'Name': 'Patreon Post',
                'Href': 'https://www.patreon.com/PrimeNuggets/posts/raven-public-98563513?utm_medium=clipboard_copy&utm_source=copyLink&utm_campaign=postshare_creator&utm_content=join_link',
            },
        ],
        'Project Date': {
            'Start': newDate(null, null, 2022),
        },
        'Media': [
            {
                'Type': 'Video',
                'Src': 'https://www.youtube.com/watch?v=WJB9vZJpllc',
                'Date': newDate(12, 19, 2022),
                'Title': 'Progress Update'
            },
            {
                'Type': 'Video',
                'Src': 'https://www.youtube.com/watch?v=IMo5viBYDAc',
                'Date': newDate(2, 15, 2024),
                'Title': 'Public Release'
            },
        ],
    },
    {
        'Name': 'M.U.G.E.N Character: Ruby Rose',
        'ID': 'projects:ruby',
        'Engine': ['M.U.G.E.N'],
        'Tags': ['2D', 'Mod', 'Edit'],
        'Team': 1,
        'Description': '',
        'Links': [
            {
                'Name': 'Patreon Post',
                'Href': 'https://www.patreon.com/PrimeNuggets/posts/ruby-rose-76257096?utm_medium=clipboard_copy&utm_source=copyLink&utm_campaign=postshare_creator&utm_content=join_link',
            },
        ],
        'Project Date': {
            'Start': newDate(null, null, 2022),
        },
        'Media': [
            {
                'Type': 'Video',
                'Src': 'https://www.youtube.com/watch?v=s-NXvoV9k8Q',
                'Date': newDate(12, 22, 2022),
                'Title': 'Public Release'
            },
        ],
    },
    {
        'Name': 'M.U.G.E.N Character: Satsuki Kiryuin',
        'ID': 'projects:satsuki',
        'Engine': ['Ikemen'],
        'Tags': ['2D', 'Mod', 'Highlight'],
        'Team': 1,
        'Description': '',
        'Links': [
        ],
        'Project Date': {
            'Start': newDate(null, null, 2026),
        },
        'Media': [
            {
                'Type': 'Video',
                'Src': 'media/Mugen/bandicam 2026-07-14 02-44-39-723.mp4',
                'Date': newDate(7, 14, 2026),
                'Title': 'Special 1 Test'
            },
            {
                'Type': 'Video',
                'Src': 'media/Mugen/bandicam 2026-07-14 02-44-53-320.mp4',
                'Date': newDate(7, 14, 2026),
                'Title': 'Special 2 Test'
            },
            {
                'Type': 'Video',
                'Src': 'media/Mugen/bandicam 2026-07-14 02-45-08-100.mp4',
                'Date': newDate(7, 14, 2026),
                'Title': 'Special 3 Test'
            },
            {
                'Type': 'Video',
                'Src': 'media/Mugen/bandicam 2026-07-14 02-45-33-708.mp4',
                'Date': newDate(7, 14, 2026),
                'Title': 'Special 4 Test'
            },
            {
                'Type': 'Video',
                'Src': 'media/Mugen/bandicam 2026-07-14 02-45-46-435.mp4',
                'Date': newDate(7, 14, 2026),
                'Title': 'Special 5 Test'
            },
            {
                'Type': 'Video',
                'Src': 'media/Mugen/bandicam 2026-07-14 02-45-57-763.mp4',
                'Date': newDate(7, 14, 2026),
                'Title': 'Ult Test'
            },
        ],
    },
    {
        'Name': 'M.U.G.E.N System: Simul Fusions',
        'ID': 'projects:simul-fusions',
        'Engine': ['M.U.G.E.N'],
        'Tags': ['2D', 'Mod', 'System Creation'],
        'Team': 1,
        'Description': 'I designed and implemented a fusion mechanic for M.U.G.E.N.\'s Simul mode. The Goku and Vegeta demo shows the mechanic in action. I\'m also working on a Python script to automate adding the fusion code to eligible characters.',
        'Links': [
            {
                'Name': 'Patreon Post',
                'Href': 'https://www.patreon.com/PrimeNuggets/posts/mugen-simul-goku-100311974?utm_medium=clipboard_copy&utm_source=copyLink&utm_campaign=postshare_creator&utm_content=join_link',
            },
        ],
        'Project Date': {
            'Start': newDate(1, null, 2023),
        },
        'Media': [
            {
                'Type': 'Video',
                'Src': 'https://www.youtube.com/watch?v=68OXgQ4wZhE',
                'Date': newDate(6, 13, 2023),
                'Title': 'Progress Update'
            },
            {
                'Type': 'Video',
                'Src': 'https://www.youtube.com/watch?v=V2u7T4KYZbI',
                'Date': newDate(3, 13, 2024),
                'Title': 'Public Release'
            },
        ],
    },
    {
        'Name': 'Pokemon Dragonscale',
        'ID': 'projects:dragonscale',
        'Engine': ['Roblox', 'RPGMaker', 'Unity'],
        'Tags': ['2D', 'Fangame', 'WIP'], //Formerly 3d: roblox
        'Team': 1,
        'Description': 'I\'ve built several iterations of Pokémon Dragonscale, starting in Roblox, moving to RPG Maker, and now porting it to Unity. The project explores how nine regions from the main Pokémon games could fit into one game. The damage test shows one part of the battle system in action.',
        'Links': [
            {
                'Name': 'GDD',
                'Href': '',
            },
        ],
        'Project Date': {
            'Start': newDate(null, null, 2018),
        },
        'Media': [
            {
                'Type': 'Video',
                'Src': 'media/pkmnDragonscale_5312026.mp4',
                'Date': newDate(5, 31, 2026),
                'Title': 'Damage Test'
            },
            {
                'Type': 'Video',
                'Src': 'media/pkmnDragonscale.mp4',
                'Date': newDate(5, 23, 2026),
                'Title': 'Spawning Test'
            },
        ],
    },
    {
        'Name': 'Catnip Criminal',
        'ID': 'projects:catnip-criminal',
        'Engine': ['Unity'],
        'Tags': ['2D', 'Hack-n-Slash', 'Platformer', 'schools:mc'],
        'Team': 1,
        'Description': 'I built Catnip Criminal in Unity 2D during a one-week solo sprint. I programmed the two enemy types that appear throughout the game, including their detection ranges and attack behavior.',
        'Links': [
            {
                'Name': 'Itch.io',
                'Href': 'https://chickennuggetprime.itch.io/catnip-criminal'
            },
        ],
        'Project Date': {
            'Start': newDate(6, 23, 2024), // Summer 2024
        },
        'Media': [
            {
                'Type': 'Video',
                'Src': 'https://www.youtube.com/watch?v=rdVT3jwUMQI',
                'Date': newDate(6, 30, 2024),
                'Title': 'Gameplay'
            },
        ],
    },
    {
        'Name': 'Willy Nilly: The Magic Tower',
        'ID': 'projects:willy-nilly',
        'Engine': ['Unity'],
        'Tags': ['3D', 'First-Person', 'Shooter', 'schools:ub'],
        'Team': 1,
        'Description': 'I built Willy Nilly: The Magic Tower as a solo first-person game in Unity 3D. I programmed the projectile firing and built a compact level around a clear objective.',
        'Links': [],
        'Project Date': {
            'Start': newDate(9, null, 2024),
        },
        'Media': [
            {
                'Type': 'Video',
                'Src': 'https://www.youtube.com/watch?v=2E2EF7F0fN8',
                'Date': newDate(10, 20, 2024),
                'Title': 'Gameplay'
            },
        ],
    },
    {
        'Name': 'FreezR-Burn',
        'ID': 'projects:freezr-burn',
        'Engine': ['Unity'],
        'Tags': ['2D', 'Hack-n-Slash', 'Highlight', 'Platformer', 'schools:ub'],
        'Team': 1,
        'Description': 'I built FreezR-Burn as a solo Unity 2D project. I reduced the number of colliders on the terrain tiles to address collision issues I’d run into on Catnip Criminal. I also added pseudo-random enemy spawns and settings that let players customize controls and sound.',
        'Links': [],
        'Project Date': {
            'Start': newDate(3, 23, 2025),
        },
        'Media': [
            {
                'Type': 'Video',
                'Src': 'media/freezRBurn.mp4',
                'Date': newDate(5, 12, 2025),
                'Title': 'Gameplay'
            },
        ],
    },
    {
        'Name': 'Beastkeeper',
        'ID': 'projects:beastkeeper',
        'Engine': ['Unity'],
        'Tags': ['2D', 'Top-Down', 'Simulation', 'schools:ub'],
        'Team': 3,
        'Description': '',
        'Roles': [
            {
                'Title': 'AI Framework',
                'Description': '',
            },
        ],
        'Links': [],
        'Project Date': {
            'Start': newDate(3, 23, 2026),
        },
        'Media': [],
    },
    {
        'Name': 'Urban Engines: Baltimore Drift',
        'ID': 'projects:baltimore-drift',
        'Engine': ['Unity'],
        'Tags': ['2D', 'Side-Scroller', 'schools:ub', 'Community-Focused', 'B-360'],
        'Team': 5,
        'Roles': [
            {
                'Title': 'Physics',
                'Description': '',
            },
        ],
        'Description': 'I was the primary programmer on a five-person team building a Unity game for B-360. The game combines an educational drag-and-drop activity with a side-scrolling bike section. I built the bike controls so the bike carries its momentum after the player releases the directional input.',
        'Links': [],
        'Project Date': {
            'Start': newDate(8, 26, 2025), // Date not recorded yet
        },
        'Media': [
            {
                'Type': 'Image',
                'Src': 'media/Baltimore_Drift/baltDrift.png',
                'Date': newDate(9, 2, 2025),
                'Title': 'Gameplay Shot'
            },
            {
                'Type': 'Video',
                'Src': 'media/Baltimore_Drift/dragNDropTest.mp4',
                'Date': newDate(10, 14, 2025),
                'Title': 'Drag-N-Drop: Test'
            },
            {
                'Type': 'Video',
                'Src': 'media/Baltimore_Drift/dragNDropPopUpCreation.mp4',
                'Date': newDate(10, 18, 2025),
                'Title': 'Drag-N-Drop: Pop-Up Creation'
            },
            {
                'Type': 'Video',
                'Src': 'media/Baltimore_Drift/dragNDropHoverTextCreation.mp4',
                'Date': newDate(10, 18, 2025),
                'Title': 'Drag-N-Drop: Hover Text Creation'
            },
            {
                'Type': 'Video',
                'Src': 'media/Baltimore_Drift/dragNDropHoverTextCreation.mp4',
                'Date': newDate(10, 19, 2025),
                'Title': 'Drag-N-Drop: Hover Text Creation'
            },
            {
                'Type': 'Video',
                'Src': 'media/Baltimore_Drift/dragNDropHoverTextCreation2.mp4',
                'Date': newDate(10, 19, 2025),
                'Title': 'Drag-N-Drop: Hover Text Creation'
            },
            {
                'Type': 'Video',
                'Src': 'media/Baltimore_Drift/dragNDropHoverTextCreation3.mp4',
                'Date': newDate(10, 19, 2025),
                'Title': 'Drag-N-Drop: Hover Text Creation'
            },
            {
                'Type': 'Video',
                'Src': 'media/Baltimore_Drift/dragNDropTest2.mp4',
                'Date': newDate(10, 20, 2025),
                'Title': 'Drag-N-Drop: Test'
            },
            {
                'Type': 'Video',
                'Src': 'media/Baltimore_Drift/sideScrollerBackgroundDetailSpawns.mp4',
                'Date': newDate(11, 13, 2025),
                'Title': 'Side Scroller: Detail Spawning'
            },
            {
                'Type': 'Video',
                'Src': 'media/Baltimore_Drift/sideScrollerPhysicsTest.mp4',
                'Date': newDate(11, 14, 2025),
                'Title': 'Side Scroller: Physics'
            },
        ],
    },
    {
        'Name': 'Trap Manager Kit',
        'ID': 'projects:trap-manager',
        'Engine': ['Unity'],
        'Tags': ['2D', 'Mod', 'schools:ub'],
        'Team': 1,
        'Description': '',
        'Links': [],
        'Project Date': {
            'Start': newDate(1, 26, 2026), // Date not recorded yet
        },
        'Media': [
            {
                'Type': 'Video',
                'Src': 'media/trapManagerKit.mp4',
                'Date': newDate(3, 23, 2026),
                //'Title': 'Pathfinding'
            },
            {
                'Type': 'Video',
                'Src': 'media/trapManagerKit2.mp4',
                'Date': newDate(4, 6, 2026),
                //'Title': 'Pathfinding'
            },
            {
                'Type': 'Video',
                'Src': 'media/trapManagerKit3.mp4',
                'Date': newDate(4, 6, 2026),
                //'Title': 'Pathfinding'
            },
        ],
    },
    {
        'Name': 'VR Tower Defense',
        'ID': 'projects:vr-td',
        'Engine': ['Unity'],
        'Tags': ['3D', 'VR', 'Tower Defense', 'Highlight', 'schools:ub'],
        'Team': 3,
        'Roles': [
            {
                'Title': 'Pathfinding',
                'Description': '',
            },
            {
                'Title': 'AI',
                'Description': '',
            },
        ],
        'Description': '',
        'Links': [],
        'Project Date': {
            'Start': newDate(3, 23, 2026), // Date not recorded yet
        },
        'Media': [
            {
                'Type': 'Video',
                'Src': 'media/vrTDPathfinding.mp4',
                'Date': newDate(4, 15, 2026),
                'Title': 'Pathfinding'
            },
            {
                'Type': 'Video',
                'Src': 'media/vrTDTowerAI.mp4',
                'Date': newDate(4, 27, 2026),
                'Title': 'Tower AI'
            },  
        ],
    },
    {
        'Name': 'Lizard Wizard',
        'ID': 'projects:lizard-wizard',
        'Engine': ['Unity'],
        'Tags': ['3D', 'Open-World', 'Highlight', 'schools:ub'],
        'Team': 5,
        'Roles': [
            {
                'Title': 'AI',
                'Description': '',
            },
            {
                'Title': 'NPCs',
                'Description': '',
            },
            {
                'Title': 'Movement Framework',
                'Description': '',
            },
            {
                'Title': 'Combat Framework',
                'Description': '',
            },
        ],
        'Description': '',
        'Links': [
            {
                'Name': 'GDD',
                'Href': 'https://docs.google.com/document/d/1s6QR_HbXV4tBAO5685LZ66636tc3K_ccj1tXZ2U09Bs/edit?usp=sharing',
            },
            {
                'Name': 'Production Blog',
                'Href': 'https://primenuggets.github.io/Production-Blog/',
            },
        ],
        'Project Date': {
            'Start': newDate(9, 14, 2026), //Sept 14 2026
        },
        'Media': [
            {
                'Type': 'Image',
                'Src': 'https://primenuggets.github.io/Production-Blog/assets/images/Screenshot%202026-09-21%20144015.png',
                'Date': newDate(9, 21, 2026),
                'Title': 'Development Tools'
            },
            {
                'Type': 'Video',
                'Src': 'https://primenuggets.github.io/Production-Blog/assets/videos/movementTest.mp4',
                'Date': newDate(9, 24, 2026),
                'Title': 'Movement & Physics'
            },
            {
                'Type': 'Video',
                'Src': 'https://youtu.be/ShBGISrtPiY?si=rERqR5OSzJWlaLsu',
                'Date': newDate(9, 30, 2026),
                'Title': 'Jumping'
            },
            {
                'Type': 'Video',
                'Src': 'https://youtu.be/y07K5RvkQso?si=SsjZKqDbj3jR7pTV',
                'Date': newDate(10, 5, 2026),
                'Title': 'AI Framework'
            },
            {
                'Type': 'Video',
                'Src': 'https://youtu.be/meYjBujYbts?si=hi-PzPYglWuo_Ccd',
                'Date': newDate(10, 7, 2026),
                'Title': 'Milestone 1 & Alpha Release'
            },
            {
                'Type': 'Video',
                'Src': 'https://youtu.be/new-HfyLV5U?si=EqJhU1-vJeEmbskP',
                'Date': newDate(10, 12, 2026),
                'Title': 'Dialogue'
            },
            {
                'Type': 'Video',
                'Src': 'https://youtu.be/xtlAqa_cWM8?si=ImM8p3lFXm5FTSrL',
                'Date': newDate(10, 20, 2026),
                'Title': 'Slope Snapping'
            },
            {
                'Type': 'Video',
                'Src': 'https://youtu.be/k4HiCm3gNOI?si=eVHa4XpdfN6j6ozY',
                'Date': newDate(10, 26, 2026),
                'Title': 'Quest System'
            },
            {
                'Type': 'Video',
                'Src': 'https://www.youtube.com/watch?v=dfmnj4ZVjeA',
                'Date': newDate(11, 4, 2026),
                'Title': 'Attacking'
            },
            {
                'Type': 'Video',
                'Src': 'https://www.youtube.com/watch?v=3NGpMTuCodA',
                'Date': newDate(11, 8, 2026),
                'Title': 'Beetle NPC'
            },
            {
                'Type': 'Video',
                'Src': 'https://www.youtube.com/watch?v=2UyMn4bvy-I',
                'Date': newDate(11, 8, 2026),
                'Title': 'Landing Checks'
            },
            {
                'Type': 'Video',
                'Src': 'https://www.youtube.com/watch?v=nwRrXqnwQZI',
                'Date': newDate(11, 16, 2026),
                'Title': 'Spell Projectiles'
            },
            {
                'Type': 'Video',
                'Src': 'https://www.youtube.com/watch?v=ehnX5nU06wk',
                'Date': newDate(11, 23, 2026),
                'Title': 'Enemy Aggro & Palette Blinking'
            },
        ],
    },
]