import type { CourseData } from './types';

export function allPrerequisiteIds(course: CourseData): string[] {
  return [
    ...(course.prerequisites ?? []),
    ...(course.prerequisiteOptions ?? []).flat(),
  ];
}

export function hasSatisfiedPrerequisites(
  course: CourseData,
  completedIds: Set<string>,
): boolean {
  const mandatoryComplete = (course.prerequisites ?? []).every((id) => completedIds.has(id));
  const optionsComplete = (course.prerequisiteOptions ?? []).every((group) =>
    group.some((id) => completedIds.has(id)),
  );
  return mandatoryComplete && optionsComplete;
}

export function getUnsatisfiedPrerequisites(
  course: CourseData,
  completedIds: Set<string>,
): { mandatory: string[]; options: string[][] } {
  return {
    mandatory: (course.prerequisites ?? []).filter((id) => !completedIds.has(id)),
    options: (course.prerequisiteOptions ?? []).filter(
      (group) => !group.some((id) => completedIds.has(id)),
    ),
  };
}
