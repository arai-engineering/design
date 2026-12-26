const paths = {
  next: '<path d="M3 12h17m-7-7 7 7-7 7"/>',
  prev: '<path d="M21 12H4m7-7-7 7 7 7"/>',
  book: '<path d="M12 6C9 4 6 4 2 4v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2Zm0 0v15"/>',
  layers: '<path d="m2 7 10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5"/>',
  expand: '<path d="M9 4H4v5m11-5h5v5M9 20H4v-5m11 5h5v-5"/>',
  close: '<path d="m5 5 14 14m0-14L5 19"/>',
  mono: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor"/>',
  colour: '<g stroke="none"><circle cx="12" cy="8" r="7" fill="#d94220"/><circle cx="7.5" cy="15.5" r="7" fill="#137366"/><circle cx="16.5" cy="15.5" r="7" fill="#eca424"/></g>',
  star: '<path fill="currentColor" stroke="none" d="m12 0 2.3 7 6.2-3.5-3.5 6.2 7 2.3-7 2.3 3.5 6.2-6.2-3.5-2.3 7-2.3-7-6.2 3.5L7 14.3 0 12l7-2.3-3.5-6.2L9.7 7z"/>',
  external: '<path d="M5 19 19 5M6 5h13v13"/>',
  corner: '<path d="M2 22V2h20M2 13l11-11" stroke-width="1"/><path d="m9 12 3-3 3 3-3 3z" fill="currentColor"/>'
};

export function icon(name: keyof typeof paths) {
  return `<svg class="icon ${name}" aria-hidden="true" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}
