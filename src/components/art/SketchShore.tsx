'use client';

import { useSketchDraw } from './useSketchDraw';

type Props = {
  className?: string;
};

/**
 * Original wide pencil-style coastal horizon: low sun with short rays,
 * calm water strokes, soft hills on both sides, small clouds, tiny birds,
 * and reeds tucked into the foreground corners. No people, no text.
 */
export function SketchShore({ className }: Props) {
  const ref = useSketchDraw();
  const cls = className ? `sm-sketch ${className}` : 'sm-sketch';

  return (
    <svg
      ref={ref}
      className={cls}
      viewBox="0 0 1440 420"
      fill="none"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <filter
          id="pencil-shore"
          filterUnits="userSpaceOnUse"
          x="-20"
          y="-20"
          width="1480"
          height="460"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>

      <g
        filter="url(#pencil-shore)"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Single soft peach accent behind the sun disc */}
        <path
          className="sm-sketch-accent"
          d="M 792 300 C 791 258, 825 224, 868 225 C 910 226, 943 259, 942 300 Z"
        />

        {/* Low sun outline (slightly irregular hand-drawn arc) + faint second pencil pass */}
        <path
          className="sm-sketch-line"
          pathLength={1}
          strokeWidth={1.45}
          vectorEffect="non-scaling-stroke"
          d="M 790 299 C 792 260, 821 226, 865 224 C 908 222, 941 254, 943 298"
        />
        <path
          className="sm-sketch-line sm-sketch-line--hatch"
          pathLength={1}
          strokeWidth={0.95}
          opacity={0.55}
          vectorEffect="non-scaling-stroke"
          d="M 796 297 C 800 264, 827 232, 867 230 C 904 228, 935 256, 938 296"
        />

        {/* Short hand-drawn sun rays */}
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
          d="M 762 271 L 739 262"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
          d="M 779 233 L 760 214"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
          d="M 819 205 L 810 181"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
          d="M 869 197 L 871 168"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
          d="M 917 207 L 929 183"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
          d="M 954 236 L 976 218"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
          d="M 971 273 L 997 264"
        />

        {/* Soft hills — left side */}
        <path
          className="sm-sketch-line"
          pathLength={1}
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
          d="M -18 258 C 48 232, 108 196, 174 198 C 234 200, 276 244, 342 256 C 402 267, 476 286, 562 299"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
          d="M -12 284 C 74 268, 168 258, 266 270 C 336 279, 412 293, 498 300"
        />
        <path
          className="sm-sketch-line sm-sketch-line--hatch"
          pathLength={1}
          strokeWidth={0.95}
          opacity={0.5}
          vectorEffect="non-scaling-stroke"
          d="M 118 214 C 148 222, 176 238, 206 250 M 156 206 C 188 214, 218 232, 248 248 M 204 226 C 232 236, 262 248, 294 259"
        />

        {/* Soft hills — right side */}
        <path
          className="sm-sketch-line"
          pathLength={1}
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
          d="M 946 299 C 1018 286, 1072 254, 1136 238 C 1186 226, 1218 234, 1258 212 C 1304 186, 1368 184, 1458 224"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
          d="M 1034 298 C 1118 282, 1196 266, 1286 262 C 1348 259, 1404 268, 1456 278"
        />
        <path
          className="sm-sketch-line sm-sketch-line--hatch"
          pathLength={1}
          strokeWidth={0.95}
          opacity={0.5}
          vectorEffect="non-scaling-stroke"
          d="M 1272 222 C 1244 238, 1212 252, 1178 263 M 1318 206 C 1288 226, 1256 244, 1222 256 M 1356 202 C 1334 218, 1310 232, 1286 243"
        />

        {/* Distant horizon line across the water gap */}
        <path
          className="sm-sketch-line"
          pathLength={1}
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
          d="M 38 302 C 260 299, 520 301, 790 300 M 942 300 C 1110 301, 1270 300, 1420 302"
        />

        {/* Calm water: 4 loose horizontal pencil strokes */}
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.3}
          vectorEffect="non-scaling-stroke"
          d="M 150 326 C 280 322, 430 330, 560 325"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
          d="M 650 336 C 780 331, 920 339, 1085 333"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.3}
          vectorEffect="non-scaling-stroke"
          d="M 285 358 C 440 353, 595 362, 742 356"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.2}
          vectorEffect="non-scaling-stroke"
          d="M 885 372 C 1015 367, 1140 375, 1260 370"
        />

        {/* Soft sun shimmer reflections on the water */}
        <path
          className="sm-sketch-line sm-sketch-line--hatch"
          pathLength={1}
          strokeWidth={1.1}
          opacity={0.72}
          vectorEffect="non-scaling-stroke"
          d="M 818 316 C 852 314, 886 318, 916 315 M 832 346 C 860 344, 884 348, 906 346 M 846 382 C 864 381, 880 383, 894 382"
        />

        {/* Three small hand-drawn clouds */}
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.3}
          vectorEffect="non-scaling-stroke"
          d="M 218 118 C 204 118, 198 106, 211 99 C 218 95, 226 98, 229 94 C 236 81, 256 76, 272 86 C 279 81, 294 82, 300 92 C 314 91, 326 101, 321 112 C 318 118, 306 119, 294 119 C 266 120, 240 119, 218 118 Z"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.2}
          vectorEffect="non-scaling-stroke"
          d="M 412 156 C 402 156, 399 147, 408 143 C 414 134, 429 131, 438 139 C 446 135, 459 138, 461 147 C 469 148, 470 156, 460 157 C 443 158, 427 157, 412 156 Z"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.3}
          vectorEffect="non-scaling-stroke"
          d="M 1084 128 C 1072 128, 1068 116, 1079 111 C 1084 108, 1091 109, 1095 104 C 1102 91, 1124 89, 1138 99 C 1146 95, 1158 98, 1162 107 C 1176 106, 1184 118, 1175 126 C 1169 130, 1150 129, 1132 129 C 1113 129, 1096 129, 1084 128 Z"
        />

        {/* Four tiny V-shaped gliding birds */}
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.3}
          vectorEffect="non-scaling-stroke"
          d="M 526 92 C 534 86, 540 89, 543 97 C 547 89, 555 86, 563 91"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.2}
          vectorEffect="non-scaling-stroke"
          d="M 578 116 C 584 112, 588 114, 591 119 C 594 113, 599 111, 605 114"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.3}
          vectorEffect="non-scaling-stroke"
          d="M 946 72 C 954 66, 961 70, 965 78 C 970 69, 978 65, 988 70"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.2}
          vectorEffect="non-scaling-stroke"
          d="M 1004 102 C 1010 98, 1015 100, 1018 106 C 1022 100, 1028 98, 1034 101"
        />

        {/* Foreground reeds & grass blades — bottom left corner */}
        <path
          className="sm-sketch-line"
          pathLength={1}
          strokeWidth={1.45}
          vectorEffect="non-scaling-stroke"
          d="M 78 416 C 72 372, 62 324, 48 274"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
          d="M 63 348 C 46 340, 34 328, 28 312 M 60 330 C 72 316, 86 308, 96 304 M 54 300 C 40 294, 30 284, 24 274"
        />
        <path
          className="sm-sketch-line"
          pathLength={1}
          strokeWidth={1.4}
          vectorEffect="non-scaling-stroke"
          d="M 102 418 C 108 378, 118 342, 134 302"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.2}
          vectorEffect="non-scaling-stroke"
          d="M 112 366 C 126 356, 138 350, 148 348 M 120 336 C 108 326, 98 318, 90 314"
        />
        <path
          className="sm-sketch-line"
          pathLength={1}
          strokeWidth={1.3}
          vectorEffect="non-scaling-stroke"
          d="M 164 418 C 158 394, 152 372, 146 352 M 170 418 C 176 392, 186 368, 198 348 M 176 418 C 188 398, 200 384, 212 372"
        />

        {/* Foreground reeds & grass blades — bottom right corner */}
        <path
          className="sm-sketch-line"
          pathLength={1}
          strokeWidth={1.45}
          vectorEffect="non-scaling-stroke"
          d="M 1354 416 C 1362 370, 1372 322, 1388 268"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
          d="M 1368 344 C 1386 334, 1398 322, 1406 306 M 1372 324 C 1358 312, 1344 304, 1332 300 M 1380 296 C 1394 288, 1404 278, 1412 268"
        />
        <path
          className="sm-sketch-line"
          pathLength={1}
          strokeWidth={1.4}
          vectorEffect="non-scaling-stroke"
          d="M 1318 418 C 1312 378, 1300 342, 1284 308"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.2}
          vectorEffect="non-scaling-stroke"
          d="M 1308 368 C 1294 358, 1282 352, 1272 350 M 1298 338 C 1310 328, 1320 320, 1328 316"
        />
        <path
          className="sm-sketch-line"
          pathLength={1}
          strokeWidth={1.3}
          vectorEffect="non-scaling-stroke"
          d="M 1262 418 C 1254 396, 1244 378, 1232 362 M 1256 418 C 1262 394, 1268 374, 1272 356 M 1248 418 C 1236 402, 1222 390, 1210 382"
        />
      </g>
    </svg>
  );
}
