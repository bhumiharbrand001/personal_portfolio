/**
 * Rotating Text Effect
 * Translating React standard Framer Motion staggered character reveal to Vanilla JS
 */

document.addEventListener('DOMContentLoaded', () => {

    // Configuration
    const texts = ["Aman Kumar", "A Developer", "A Designer", "A Creator"];
    const rotationInterval = 3000;
    const staggerDuration = 40; // ms between each character
    const splitBy = 'characters'; // 'characters' or 'words'

    // Select the element we want to apply this to
    const targetElement = document.querySelector('.hero-title-rotate');
    if (!targetElement) return;

    // Preparation
    targetElement.innerHTML = '';
    targetElement.classList.add('text-rotate');

    // Add screen-reader only text
    const srText = document.createElement('span');
    srText.className = 'text-rotate-sr-only';
    targetElement.appendChild(srText);

    // Container for the visible rotating text
    const motionContainer = document.createElement('span');
    motionContainer.className = 'text-rotate';
    motionContainer.setAttribute('aria-hidden', 'true');
    targetElement.appendChild(motionContainer);

    let currentIndex = 0;

    function splitIntoCharacters(text) {
        if (typeof Intl !== 'undefined' && Intl.Segmenter) {
            const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' });
            return Array.from(segmenter.segment(text), segment => segment.segment);
        }
        return Array.from(text);
    }

    function renderText(index, isFirstRender = false) {
        const text = texts[index];
        srText.textContent = text;

        let words = [];
        if (splitBy === 'characters') {
            const rawWords = text.split(' ');
            words = rawWords.map((word, i) => ({
                characters: splitIntoCharacters(word),
                needsSpace: i !== rawWords.length - 1
            }));
        } else if (splitBy === 'words') {
            words = text.split(' ').map((word, i, arr) => ({
                characters: [word],
                needsSpace: i !== arr.length - 1
            }));
        }

        // Gather old spans if exiting
        const oldWords = Array.from(motionContainer.querySelectorAll('.text-rotate-word'));
        let totalOldChars = 0;
        const oldCharsArray = [];

        oldWords.forEach(wordSpan => {
            const chars = Array.from(wordSpan.querySelectorAll('.text-rotate-element'));
            oldCharsArray.push(...chars);
            totalOldChars += chars.length;
        });

        // 1. Exit Animation for old text
        if (!isFirstRender && oldCharsArray.length > 0) {
            oldCharsArray.forEach((charSpan, charIndex) => {
                // Remove entering class, add exiting class with stagger
                charSpan.classList.remove('is-entering');

                // Keep the delay synced
                setTimeout(() => {
                    charSpan.classList.add('is-exiting');
                }, charIndex * staggerDuration);
            });

            // Wait for all exits to finish roughly before building new
            // Stagger total + animation duration (400ms from CSS) + buffer
            const exitTime = (totalOldChars * staggerDuration) + 400;
            setTimeout(() => {
                buildAndEnterNewText(words);
            }, exitTime - 200); // Slight overlap

        } else {
            // First render, just build and enter
            buildAndEnterNewText(words);
        }
    }

    function buildAndEnterNewText(words) {
        motionContainer.innerHTML = '';
        const newCharsArray = [];
        let globalCharIndex = 0;

        // Build DOM
        words.forEach(wordObj => {
            const wordSpan = document.createElement('span');
            wordSpan.className = 'text-rotate-word';

            wordObj.characters.forEach(char => {
                const charSpan = document.createElement('span');
                charSpan.className = 'text-rotate-element';
                charSpan.textContent = char;
                wordSpan.appendChild(charSpan);
                newCharsArray.push(charSpan);
                globalCharIndex++;
            });

            if (wordObj.needsSpace) {
                const spaceSpan = document.createElement('span');
                spaceSpan.className = 'text-rotate-space';
                spaceSpan.textContent = ' ';
                wordSpan.appendChild(spaceSpan);
            }

            motionContainer.appendChild(wordSpan);
        });

        // Trigger reflow to ensure initial state (translating down Y 100%) is set before adding entering class
        void motionContainer.offsetWidth;

        // 2. Enter Animation for new text
        newCharsArray.forEach((charSpan, charIndex) => {
            setTimeout(() => {
                charSpan.classList.add('is-entering');
            }, charIndex * staggerDuration);
        });
    }

    // Start cycle
    renderText(currentIndex, true);

    setInterval(() => {
        currentIndex = (currentIndex + 1) % texts.length;
        renderText(currentIndex);
    }, rotationInterval);

});
