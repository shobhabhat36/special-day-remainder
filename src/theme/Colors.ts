const Color = {
  lightestTeal: "#DCF2F1",
  lightTeal: "#7FC7D9",
  blue: "#365486",
  babyBlue: "#88CCF1",
  darkBlue: "#0F1035",
  black: "#000000",
  white: "#FFFFFF",
  yellow: "#FFBB5C",
  red: "#C63D2F",
  tomato: "#F55536",
  teaGreen: "#D9F2B4",
  celeste: "#BCF4F5",
  mustard: "#FED766",
}

export enum ColorType {
  Base, Primary, Secondary, Warning, Error
}

const ColorScale = {
  [ColorType.Base]: [ Color.lightestTeal, Color.black, Color.white ],
  [ColorType.Primary]: [ Color.lightTeal, Color.blue, Color.darkBlue, Color.babyBlue ],
  [ColorType.Secondary]: [ Color.teaGreen, Color.mustard, Color.tomato, Color.celeste ],
  [ColorType.Warning]: [ Color.yellow ],
  [ColorType.Error]: [ Color.red ]
}

export const defaultColor = (color: ColorType, index: number) => {
  return ColorScale[color][index];
}
