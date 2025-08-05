interface ProgressData {
    workoutsCompleted: number;
    loggedMessageIds: string[];
}

export function getProgress(): ProgressData {
    try {
        const data = localStorage.getItem('fitnessAppProgress');
        if (data) {
            const parsed = JSON.parse(data);
            return {
                workoutsCompleted: typeof parsed.workoutsCompleted === 'number' ? parsed.workoutsCompleted : 0,
                loggedMessageIds: Array.isArray(parsed.loggedMessageIds) ? parsed.loggedMessageIds : []
            };
        }
    } catch (error) {
        console.error("Failed to parse progress from localStorage", error);
    }
    return { workoutsCompleted: 0, loggedMessageIds: [] };
}

export function saveProgress(workoutsCompleted: number, loggedMessageIds: Set<string>): void {
    try {
        const dataToStore = {
            workoutsCompleted,
            loggedMessageIds: Array.from(loggedMessageIds)
        };
        localStorage.setItem('fitnessAppProgress', JSON.stringify(dataToStore));
    } catch (error) {
        console.error("Failed to save progress to localStorage", error);
    }
}
