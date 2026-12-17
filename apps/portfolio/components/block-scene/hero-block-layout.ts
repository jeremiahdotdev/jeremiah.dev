export const referenceSize = { width: 1500, height: 768 };
export const atlas = { columns: 2, rows: 5, cellWidth: 400, cellHeight: 260 };

// Positions are fractions of the hero; dimensions follow the reference composition.
export const blocks = [
  { cell: 0, x: .24, y: .20, width: 300, height: 125, colorToken: "--palette-orange" },
  { cell: 1, x: .75, y: .22, width: 110, height: 110, colorToken: "--palette-blue" },
  { cell: 2, x: .09, y: .55, mobileY: .34, width: 335, height: 120, colorToken: "--palette-forest" },
  { cell: 3, x: .86, y: .53, mobileY: .66, width: 195, height: 185, colorToken: "--palette-gold" },
  { cell: 4, x: .26, y: .82, width: 330, height: 94, colorToken: "--palette-clay" },
  { cell: 5, x: .70, y: .83, width: 98, height: 98, colorToken: "--palette-olive" },
  { cell: 6, x: .51, y: .12, width: 64, height: 94, colorToken: "--palette-sand" },
  { cell: 7, x: .92, y: .18, width: 82, height: 56, colorToken: "--palette-umber" },
  { cell: 8, x: .08, y: .79, width: 65, height: 80, colorToken: "--palette-slate" },
  { cell: 9, x: .50, y: .74, width: 115, height: 58, colorToken: "--palette-ochre" },
];
