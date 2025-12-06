/**
 * Section visibility management
 */

const SECTION_IDS = ['setup-section', 'quiz-section', 'results-section'] as const;

export type SectionId = typeof SECTION_IDS[number];

/**
 * Show a specific section and hide all others
 */
export function showSection(sectionId: SectionId): void {
    SECTION_IDS.forEach(id => {
        const section = document.getElementById(id);
        if (section) {
            section.classList.toggle('hidden', id !== sectionId);
        }
    });
}
