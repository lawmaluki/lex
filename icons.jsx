// Icon set — single source of truth, line style, 1.5 stroke
// All icons accept `size` and `color` props.

const Icon = ({ children, size = 20, color = "currentColor", fill = "none", stroke = 1.6, ...rest }) => (
  <svg
    width={size} height={size} viewBox="0 0 24 24"
    fill={fill} stroke={color} strokeWidth={stroke}
    strokeLinecap="round" strokeLinejoin="round"
    {...rest}
  >{children}</svg>
);

const IconHome = (p) => (<Icon {...p}><path d="M3.5 10.5 12 4l8.5 6.5V20a1 1 0 0 1-1 1h-4v-6h-7v6h-4a1 1 0 0 1-1-1z"/></Icon>);
const IconBriefcase = (p) => (<Icon {...p}><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></Icon>);
const IconSparkle = (p) => (<Icon {...p}><path d="M12 3l1.7 4.6L18 9.3l-4.3 1.7L12 15.6l-1.7-4.6L6 9.3l4.3-1.7z"/><path d="M19 15l.7 1.8L21.5 17.5l-1.8.7L19 20l-.7-1.8L16.5 17.5l1.8-.7z"/></Icon>);
const IconDoc = (p) => (<Icon {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></Icon>);
const IconChart = (p) => (<Icon {...p}><path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 15l3-4 3 3 5-7"/></Icon>);
const IconBell = (p) => (<Icon {...p}><path d="M6 8a6 6 0 0 1 12 0c0 4 1.5 5.5 2 6.5H4c.5-1 2-2.5 2-6.5z"/><path d="M10 19a2 2 0 0 0 4 0"/></Icon>);
const IconSearch = (p) => (<Icon {...p}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></Icon>);
const IconPlus = (p) => (<Icon {...p}><path d="M12 5v14M5 12h14"/></Icon>);
const IconArrowUp = (p) => (<Icon {...p}><path d="M12 19V5"/><path d="m6 11 6-6 6 6"/></Icon>);
const IconArrowRight = (p) => (<Icon {...p}><path d="M5 12h14"/><path d="m13 5 7 7-7 7"/></Icon>);
const IconArrowUpRight = (p) => (<Icon {...p}><path d="M7 17 17 7"/><path d="M8 7h9v9"/></Icon>);
const IconCalendar = (p) => (<Icon {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M8 3v4M16 3v4"/></Icon>);
const IconClock = (p) => (<Icon {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></Icon>);
const IconScale = (p) => (<Icon {...p}><path d="M12 3v18"/><path d="M5 21h14"/><path d="m6 9-3 6h6z"/><path d="m18 9-3 6h6z"/><path d="M6 9 3 7M18 9l3-2"/></Icon>);
const IconAlert = (p) => (<Icon {...p}><path d="M12 3 2 21h20z"/><path d="M12 10v5"/><circle cx="12" cy="18" r="0.6" fill="currentColor"/></Icon>);
const IconShield = (p) => (<Icon {...p}><path d="M12 3 4 6v6c0 4.5 3.5 8 8 9 4.5-1 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/></Icon>);
const IconMic = (p) => (<Icon {...p}><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/></Icon>);
const IconSend = (p) => (<Icon {...p}><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/></Icon>);
const IconAttach = (p) => (<Icon {...p}><path d="M21 12.5 12 21a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3l8-8"/></Icon>);
const IconBook = (p) => (<Icon {...p}><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5A2.5 2.5 0 0 1 6.5 19H20"/></Icon>);
const IconFolder = (p) => (<Icon {...p}><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></Icon>);
const IconEdit = (p) => (<Icon {...p}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></Icon>);
const IconSlider = (p) => (<Icon {...p}><path d="M4 6h10M18 6h2"/><path d="M4 18h2M10 18h10"/><path d="M4 12h6M14 12h6"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="18" r="2"/><circle cx="12" cy="12" r="2"/></Icon>);
const IconFile = (p) => (<Icon {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></Icon>);
const IconGavel = (p) => (<Icon {...p}><path d="m14 4 6 6"/><path d="m11 7 6 6-3 3-6-6z"/><path d="m9 13-6 6 2 2 6-6"/><path d="M9 19h6"/></Icon>);
const IconBuilding = (p) => (<Icon {...p}><path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16"/><path d="M15 9h3a2 2 0 0 1 2 2v10"/><path d="M8 7h3M8 11h3M8 15h3M17 13h0M17 17h0"/></Icon>);
const IconCheck = (p) => (<Icon {...p}><path d="m5 12 5 5L20 7"/></Icon>);
const IconX = (p) => (<Icon {...p}><path d="M6 6 18 18"/><path d="M18 6 6 18"/></Icon>);
const IconChevron = (p) => (<Icon {...p}><path d="m9 6 6 6-6 6"/></Icon>);
const IconBack = (p) => (<Icon {...p}><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></Icon>);
const IconUpload = (p) => (<Icon {...p}><path d="M12 4v12"/><path d="m6 10 6-6 6 6"/><path d="M4 20h16"/></Icon>);
const IconLayers = (p) => (<Icon {...p}><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/></Icon>);
const IconQuote = (p) => (<Icon {...p}><path d="M7 7H5a2 2 0 0 0-2 2v6h6V9H5"/><path d="M19 7h-2a2 2 0 0 0-2 2v6h6V9h-4"/></Icon>);
const IconSparkleSm = (p) => (<Icon {...p}><path d="M12 3v6M12 15v6M3 12h6M15 12h6M5.6 5.6l4.2 4.2M14.2 14.2l4.2 4.2M5.6 18.4l4.2-4.2M14.2 9.8l4.2-4.2"/></Icon>);

Object.assign(window, {
  Icon,
  IconHome, IconBriefcase, IconSparkle, IconDoc, IconChart, IconBell,
  IconSearch, IconPlus, IconArrowUp, IconArrowRight, IconArrowUpRight,
  IconCalendar, IconClock, IconScale, IconAlert, IconShield,
  IconMic, IconSend, IconAttach, IconBook, IconFolder, IconEdit, IconSlider,
  IconFile, IconGavel, IconBuilding, IconCheck, IconX, IconChevron, IconBack,
  IconUpload, IconLayers, IconQuote, IconSparkleSm,
});
