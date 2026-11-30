import {
  Analytics01Icon, ArrowDown01Icon, ArrowRight01Icon, BookOpen01Icon, Cancel01Icon,
  ClipboardIcon, Clock01Icon, Flowchart01Icon, GameController01Icon, Globe02Icon,
  GraduationScrollIcon, Home01Icon, LeftToRightListBulletIcon, LinkSquare02Icon,
  Menu01Icon, PrinterIcon, SchoolIcon, Search01Icon, SidebarLeft01Icon,
} from "@hugeicons/core-free-icons";

const icons = {
  riset: Analytics01Icon,
  game: GameController01Icon,
  rancangan: Flowchart01Icon,
  praktik: SchoolIcon,
  kurikulum: GraduationScrollIcon,
  sumber: Globe02Icon,
  lapangan: ClipboardIcon,
  arrow: ArrowRight01Icon,
  book: BookOpen01Icon,
  close: Cancel01Icon,
  external: LinkSquare02Icon,
  fold: ArrowDown01Icon,
  history: Clock01Icon,
  home: Home01Icon,
  menu: Menu01Icon,
  outline: LeftToRightListBulletIcon,
  print: PrinterIcon,
  search: Search01Icon,
  sidebar: SidebarLeft01Icon,
};
const attributeName = name => name.replace(/[A-Z]/g, letter => "-" + letter.toLowerCase());
const escape = value => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;")
  .replaceAll("<", "&lt;").replaceAll(">", "&gt;");

for (const [name, parts] of Object.entries(icons)) {
  const elements = parts.map(([tag, attributes]) => {
    const props = Object.entries(attributes)
      .filter(([key]) => key !== "key")
      .map(([key, value]) => ` ${attributeName(key)}="${escape(value)}"`).join("");
    return `<${tag}${props}></${tag}>`;
  }).join("");
  icons[name] = `<svg class="ui-icon" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">${elements}</svg>`;
}
process.stdout.write(JSON.stringify(icons));
