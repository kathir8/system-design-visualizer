// Joins the notes of a topic with the text of its sample files.
// `files` comes from import.meta.glob('./samples/*', { query: '?raw', import: 'default', eager: true }).
export function loadCode({ start, areas, files }) {
  const withText = (s) => ({ ...s, text: files[`./samples/${s.file}`].replace(/\r/g, '').trimEnd() })
  return {
    start,
    areas: areas.map((area) => ({
      ...area,
      samples: area.samples.map((s) => (s.variants ? { ...s, variants: s.variants.map(withText) } : withText(s))),
    })),
  }
}
