import React, { useRef } from 'react';

const EVENTS = [
    {
        id: 1,
        date: 'Aug 2022',
        title: 'Introduced to Coding',
        desc: "My dad introduced me to programming through C++. He's also the reason why I am here and love coding.",
    },
    {
        id: 2,
        date: 'Apr 2023',
        title: 'Exploring Python',
        desc: 'Started enjoying coding by building simple games like Wordle.',
    },
    {
        id: 3,
        date: 'Aug 2023',
        title: 'The Beginning of It All',
        desc: 'Met one of my best friends to start our coding journey together and discovered Pygame.',
    },
    {
        id: 4,
        date: 'Jan 2024',
        title: 'First Major Game',
        desc: 'Built a 2.5D space shooter using Pygame—it was a blast to make.',
    },
    {
        id: 5,
        date: 'Jan 2024',
        title: 'Scratch vs. Python',
        desc: 'Even though Python was fun, I still preferred Scratch for how fast it was to prototype games.',
    },
    {
        id: 6,
        date: 'Feb 2024',
        title: 'Coding Becomes a Hobby',
        desc: 'Created several games, most notably an arcade car-dodging game built in Pygame with music.',
    },
    {
        id: 7,
        date: 'Apr 2024',
        title: 'The Ascent',
        desc: 'Graduated from junior high school and suddenly had way more summer time to code.',
    },
    {
        id: 8,
        date: 'Dec 2024',
        title: 'Discovering OOP',
        desc: 'Built a Flappy Bird clone and realized how powerful object-oriented programming (OOP) is.',
    },
    {
        id: 9,
        date: 'Feb 2025',
        title: 'Coding Partners Reunited',
        desc: 'Reconnected with my junior high school friend and started collaborating on Pygame projects again.',
    },
    {
        id: 10,
        date: 'Aug 2025',
        title: 'The Comeback',
        desc: 'Returned from a break, enrolled in AP CSA with my friend, and started shipping Pygame projects consistently.',
    },
    {
        id: 11,
        date: 'Sep 2025',
        title: 'Founding a CS Club',
        desc: 'Teamed up with friends to start a club aimed at sparking student interest in computer science.',
    },
    {
        id: 12,
        date: 'Jan 2026',
        title: 'Leveling Up',
        desc: 'Created my GitHub account, began my AP Create Task, and sharpened the scope of my projects.',
    },
    {
        id: 13,
        date: 'Jan 2026',
        title: 'Neural Network from Scratch',
        desc: 'Built my first neural network in Python using NumPy and Pygame, trained on MNIST to understand the internals.',
    },
    {
        id: 14,
        date: 'Feb 2026',
        title: 'D211 Hackathon Rep',
        desc: 'Invited to serve as a representative for the D211 Hackathon.',
    },
    {
        id: 15,
        date: 'Feb 2026',
        title: 'First Game Jam',
        desc: 'Entered the Pygame Winter Game Jam and placed 11/50 despite balancing a busy school schedule.',
    },
    {
        id: 16,
        date: 'Feb 2026',
        title: 'Sharpening the Focus',
        desc: 'Zeroed in on performance, systems design, AI math, and building a strong portfolio for college.',
    },
    {
        id: 17,
        date: 'Mar 2026',
        title: 'Kumar Projects V1',
        desc: 'Built the original version of this website as an AP CSA unit project to showcase my work.',
    },
    {
        id: 18,
        date: 'May 2026',
        title: 'Triforge',
        desc: 'Inspired by Pygame, started building a 3D game library: Python for scripting, C# for rendering, and C++ for core math.',
    },
    {
        id: 19,
        date: 'Jun 2026',
        title: 'Convolutional Neural Network',
        desc: 'Coded a CNN from scratch in Python—mixed results on general images, but great accuracy on MNIST.',
    },
    {
        id: 20,
        date: 'Jul 2026',
        title: 'Pathfinder & AP Score',
        desc: 'Completed Pathfinder for the AP Create Task and earned a 5 on the exam.',
    },
    {
        id: 21,
        date: 'Jul 2026',
        title: 'Minecraft Clone',
        desc: 'Achieved a long-time goal by building a Minecraft-style voxel engine in Python with Pygame and PyOpenGL.',
    },
    {
        id: 22,
        date: 'Aug 2026',
        title: 'Student Director',
        desc: 'Appointed student director for the 2027 Hackathon hosted at my school—coordinating reps, budgeting, and sponsors.',
    },
    {
        id: 23,
        date: 'Nov 2026',
        title: 'JDecode',
        desc: 'Built a lightweight Java JSON library to make data saving painless (inspired by a friend’s messy save system).',
    },
    {
        id: 24,
        date: 'Dec 2026',
        title: 'Neural Network in C++',
        desc: 'Engineered a fast C++ neural network math backend with a Python wrapper for easy model creation.',
    },
    {
        id: 25,
        date: 'Dec 2026',
        title: 'Kumar Projects V2',
        desc: 'Rebuilt this portfolio from scratch using Vite and React for a cleaner design and smoother updates.',
    },
];

export default function HorizontalTimeline({ events = EVENTS }) {
    const listRef = useRef(null);

    const scrollByAmount = (offset) => {
        const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        listRef.current?.scrollBy({ left: offset, behavior: reduceMotion ? 'auto' : 'smooth' });
    };

    return (
        <section className="h-timeline-wrapper" aria-label="Coding journey timeline">
            <div className="h-timeline-controls">
                <button type="button" onClick={() => scrollByAmount(-280)} aria-label="Scroll left">
                    ← Prev
                </button>
                <button type="button" onClick={() => scrollByAmount(280)} aria-label="Scroll right">
                    Next →
                </button>
            </div>

            <ul className="h-timeline" ref={listRef}>
                {events.map((item) => (
                    <li key={item.id} className="h-timeline-item">
                        <article className="h-card">
                            <time className="h-date">{item.date}</time>
                            <h3 className="h-title">{item.title}</h3>
                            <p className="h-desc">{item.desc}</p>
                        </article>
                    </li>
                ))}
            </ul>
        </section>
    );
}