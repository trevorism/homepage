import glassBuilding800 from './assets/glass-building-800.jpg'
import glassBuilding1600 from './assets/glass-building-1600.jpg'
import puzzle800 from './assets/puzzle-800.jpg'
import puzzle1600 from './assets/puzzle-1600.jpg'
import dollars640 from './assets/dollars-640.jpg'

export const glassBuilding = {
  src: glassBuilding1600,
  srcset: `${glassBuilding800} 800w, ${glassBuilding1600} 1600w`,
  position: 'center 35%'
}

export const puzzle = {
  src: puzzle1600,
  srcset: `${puzzle800} 800w, ${puzzle1600} 1600w`,
  position: 'center'
}

export const dollars = {
  src: dollars640,
  srcset: `${dollars640} 640w`,
  position: 'center'
}
