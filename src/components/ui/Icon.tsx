const paths = {
  book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  lab: "M9 3h6m-5 0v7L3 20q0 1 2 1h14q2 0 2-1l-7-10V3M7 15h10",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6",
  moon: "M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z",
  menu: "M4 5h16M4 12h16M4 19h16",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l4 2",
  bars: "M4 20v-4h3v4zM11 20v-9h3v9zM18 20V5h3v15z",
  list: "M4 6h1m4 0h12M4 12h1m4 0h12M4 18h1m4 0h12",
  bulb: "M9 17c0-5-4-4-4-9a7 7 0 0 1 14 0c0 5-4 4-4 9zM10 21h4",
  replay: "M4 5v6h6M4 11a8 8 0 1 1 1 6",
  play: "M7 4v16l13-8z",
  pause: "M6 4h4v16H6zM15 4h4v16h-4z",
  fit: "M4 10h6V4m4 0v6h6m0 4h-6v6m-4 0v-6H4",
  zoom: "M4 10V4h6M14 4h6v6M4 14v6h6M14 20h6v-6",
  file: "M5 3h9l5 5v13H5zM14 3v6h5M9 13h6M9 17h5",
  folder: "M2 5h8l2 3h10v12H2Z",
};
export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      stroke="currentColor"
      fill={name === "folder" ? "var(--folder,currentColor)" : "none"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
    >
      <path d={paths[name]} />
    </svg>
  );
}
