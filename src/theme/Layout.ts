export enum Spacing {
  Smallest, Small, Medium, Large, Largest, ExtraLarge
}
const Space = {
  [Spacing.Smallest]: 1,
  [Spacing.Small]: 5,
  [Spacing.Medium]: 10,
  [Spacing.Large]: 15,
  [Spacing.Largest]: 20,
  [Spacing.ExtraLarge]: 25
}

export const defaultSpacing = (spaceType: Spacing) => {
  return Space[spaceType];
}
