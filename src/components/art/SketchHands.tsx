'use client';

import { useSketchDraw } from './useSketchDraw';

type Props = {
  className?: string;
};

/**
 * Original pencil line illustration of two hands reaching toward each other
 * (one descending from above, one rising from below), fingertips almost
 * touching, with simple confident outlines and light hatching. No text.
 */
export function SketchHands({ className }: Props) {
  const ref = useSketchDraw();
  const cls = className ? `sm-sketch ${className}` : 'sm-sketch';

  return (
    <svg
      ref={ref}
      className={cls}
      viewBox="0 0 420 560"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <filter
          id="pencil-hands"
          filterUnits="userSpaceOnUse"
          x="-20"
          y="-20"
          width="460"
          height="600"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="19" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>

      <g
        filter="url(#pencil-hands)"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Upper arm & hand reaching downward from top-left */}
        <path
          className="sm-sketch-line"
          pathLength={1}
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
          d="M 88 -10 C 102 32, 124 76, 148 118 C 155 130, 154 146, 149 162 C 142 182, 134 198, 126 210 C 122 216, 124 223, 131 224 C 138 224, 146 214, 154 198 C 159 188, 166 184, 168 190"
        />
        <path
          className="sm-sketch-line"
          pathLength={1}
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
          d="M 162 -10 C 176 30, 192 70, 206 106 C 212 121, 224 134, 232 152 C 239 168, 240 188, 236 206 C 232 224, 224 240, 214 256 C 209 264, 202 269, 196 265 C 191 261, 194 251, 199 240 C 205 227, 211 212, 213 198"
        />
        {/* Upper hand: softly curled middle, ring & pinky fingers */}
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.35}
          vectorEffect="non-scaling-stroke"
          d="M 199 238 C 192 248, 184 256, 177 254 C 170 252, 171 242, 178 229 C 185 216, 192 203, 194 192"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.35}
          vectorEffect="non-scaling-stroke"
          d="M 178 229 C 172 238, 164 245, 158 242 C 152 239, 154 230, 162 216 C 169 204, 175 194, 178 184"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.3}
          vectorEffect="non-scaling-stroke"
          d="M 162 216 C 156 226, 148 232, 143 228 C 138 224, 141 215, 148 202 C 155 190, 160 182, 163 176"
        />
        {/* Upper wrist / palm contour & gentle hatching */}
        <path
          className="sm-sketch-line sm-sketch-line--hatch"
          pathLength={1}
          strokeWidth={0.95}
          opacity={0.62}
          vectorEffect="non-scaling-stroke"
          d="M 158 134 C 172 138, 184 146, 194 156 M 186 118 C 194 134, 200 150, 204 166 M 214 142 C 218 156, 222 172, 220 188 M 204 246 C 201 251, 199 255, 197 258"
        />
        <path
          className="sm-sketch-line sm-sketch-line--hatch"
          pathLength={1}
          strokeWidth={0.9}
          opacity={0.5}
          vectorEffect="non-scaling-stroke"
          d="M 108 18 L 122 12 M 118 38 L 132 32 M 128 58 L 142 52 M 138 78 L 152 72 M 148 98 L 161 92 M 156 116 L 168 111"
        />

        {/* Lower arm & hand reaching upward from bottom-right */}
        <path
          className="sm-sketch-line"
          pathLength={1}
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
          d="M 262 570 C 254 526, 244 484, 232 444 C 228 430, 224 416, 214 402 C 200 384, 188 366, 184 348 C 181 334, 184 326, 192 326 C 200 326, 206 336, 210 350"
        />
        <path
          className="sm-sketch-line"
          pathLength={1}
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
          d="M 336 570 C 324 522, 308 476, 290 434 C 282 414, 286 394, 286 376 C 286 356, 280 338, 270 324 C 264 316, 258 318, 256 326 C 254 334, 256 346, 254 358"
        />
        {/* Lower hand: extended index finger reaching closest to upper hand */}
        <path
          className="sm-sketch-line"
          pathLength={1}
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
          d="M 224 374 C 222 350, 216 324, 210 302 C 207 291, 211 284, 218 286 C 225 288, 229 298, 234 314 C 240 332, 245 352, 247 368"
        />
        {/* Lower hand: softly curved middle, ring & pinky fingers */}
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.35}
          vectorEffect="non-scaling-stroke"
          d="M 214 348 C 206 338, 196 332, 189 336 C 183 340, 186 349, 194 359 C 203 370, 212 378, 220 384"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.35}
          vectorEffect="non-scaling-stroke"
          d="M 206 362 C 198 354, 188 350, 182 355 C 176 360, 180 369, 189 378 C 198 387, 207 394, 216 398"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.3}
          vectorEffect="non-scaling-stroke"
          d="M 202 378 C 194 374, 186 373, 182 378 C 178 383, 182 390, 191 398 C 200 406, 209 412, 218 416"
        />
        {/* Lower wrist / palm contours & light hatching */}
        <path
          className="sm-sketch-line sm-sketch-line--hatch"
          pathLength={1}
          strokeWidth={0.95}
          opacity={0.62}
          vectorEffect="non-scaling-stroke"
          d="M 236 424 C 250 422, 266 424, 278 430 M 254 398 C 256 382, 258 368, 258 354 M 234 388 C 242 392, 250 398, 256 406 M 214 294 C 216 298, 218 302, 219 306"
        />
        <path
          className="sm-sketch-line sm-sketch-line--hatch"
          pathLength={1}
          strokeWidth={0.9}
          opacity={0.5}
          vectorEffect="non-scaling-stroke"
          d="M 272 454 L 286 448 M 278 474 L 294 468 M 286 496 L 302 489 M 292 518 L 309 510 M 300 540 L 316 532"
        />
      </g>
    </svg>
  );
}
