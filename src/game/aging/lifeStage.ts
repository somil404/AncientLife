import { FirstTabMode, LifeStageId } from '@/types/game';

export interface LifeStageInfo {
  id: LifeStageId;
  label: string;
  ageRange: string;
  firstTabMode: FirstTabMode;
  firstTabLabel: string;
  summary: string;
}

export function getLifeStage(age: number): LifeStageInfo {
  if (age <= 5) {
    return {
      id: 'early_childhood',
      label: 'Early Childhood',
      ageRange: 'Age 0–5',
      firstTabMode: 'infant',
      firstTabLabel: 'Infant',
      summary: 'Years of cradle songs, family warmth, and early temperament.',
    };
  }
  if (age <= 11) {
    return {
      id: 'primary_education',
      label: 'Primary Education',
      ageRange: 'Age 6–11',
      firstTabMode: 'school',
      firstTabLabel: 'School',
      summary: 'Learning letters, sums, etiquette, and childhood friendships.',
    };
  }
  if (age <= 17) {
    return {
      id: 'adolescence',
      label: 'Adolescence',
      ageRange: 'Age 12–17',
      firstTabMode: 'school',
      firstTabLabel: 'School',
      summary: 'Higher academies, apprenticeships, rivalries, and coming of age.',
    };
  }
  if (age <= 25) {
    return {
      id: 'young_adulthood',
      label: 'Young Adulthood',
      ageRange: 'Age 18–25',
      firstTabMode: 'career',
      firstTabLabel: 'Career',
      summary: 'Examinations, first vocations, marriage prospects, and ambition.',
    };
  }
  if (age <= 45) {
    return {
      id: 'adulthood',
      label: 'Adulthood',
      ageRange: 'Age 26–45',
      firstTabMode: 'career',
      firstTabLabel: 'Career',
      summary: 'Building household wealth, raising children, and rising in rank.',
    };
  }
  if (age <= 65) {
    return {
      id: 'middle_age',
      label: 'Middle Age',
      ageRange: 'Age 46–65',
      firstTabMode: 'career',
      firstTabLabel: 'Career',
      summary: 'Senior posts, estate stewardship, and guiding the next generation.',
    };
  }
  return {
    id: 'old_age',
    label: 'Old Age',
    ageRange: 'Age 66+',
    firstTabMode: 'career',
    firstTabLabel: 'Career',
    summary: 'Elder years of reflection, grandchildren, and lasting legacy.',
  };
}
