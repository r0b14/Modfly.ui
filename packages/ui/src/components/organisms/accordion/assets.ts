export type CourseVariant = "pce";

/** Cores do layout de cada curso. O PCE é desenhado em CSS a partir de assets/pce/preview.png. */
export interface CourseAccordionTheme {
  primary: string;
  surface: string;
  onPrimary: string;
}

export const courseAccordionThemes: Record<CourseVariant, CourseAccordionTheme> = {
  pce: { primary: "#670098", surface: "#F6ECBD", onPrimary: "#F3EBBE" },
};
