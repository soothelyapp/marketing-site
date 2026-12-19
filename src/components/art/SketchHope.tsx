'use client';

import { useSketchDraw } from './useSketchDraw';

type Props = {
  className?: string;
};

/**
 * Original delicate pencil line drawing of a small flower (five petals,
 * two leaves) growing up out of a cracked turtle shell, with a few tiny
 * pebbles resting around it. No text.
 */
export function SketchHope({ className }: Props) {
  const ref = useSketchDraw();
  const cls = className ? `sm-sketch ${className}` : 'sm-sketch';

  return (
    <svg
      ref={ref}
      className={cls}
      viewBox="0 0 360 380"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <filter
          id="pencil-hope"
          filterUnits="userSpaceOnUse"
          x="-20"
          y="-20"
          width="400"
          height="420"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence type="fractalNoise" baseFrequency="0.048" numOctaves="2" seed="31" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>

      <g
        filter="url(#pencil-hope)"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Single soft peach accent filling the flower petals */}
        <path
          className="sm-sketch-accent"
          d="M 184 96 C 170 76, 168 48, 184 42 C 200 38, 206 66, 188 94
             C 208 78, 232 76, 236 92 C 239 108, 212 114, 188 100
             C 206 118, 208 144, 192 146 C 177 148, 174 122, 184 102
             C 164 118, 140 120, 136 106 C 132 90, 158 84, 182 96
             C 160 86, 146 64, 158 52 C 170 40, 182 68, 184 96 Z"
        />

        {/* Flower petals (5 organic hand-drawn overlapping petals) */}
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.35}
          vectorEffect="non-scaling-stroke"
          d="M 184 90 C 171 72, 168 47, 184 41 C 199 36, 206 63, 189 90"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.35}
          vectorEffect="non-scaling-stroke"
          d="M 191 92 C 209 76, 233 74, 237 91 C 240 107, 214 114, 192 100"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.35}
          vectorEffect="non-scaling-stroke"
          d="M 191 102 C 206 120, 206 144, 191 146 C 176 148, 174 124, 184 104"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.35}
          vectorEffect="non-scaling-stroke"
          d="M 180 101 C 162 117, 138 119, 134 103 C 130 88, 156 82, 179 95"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.35}
          vectorEffect="non-scaling-stroke"
          d="M 180 91 C 160 80, 146 61, 158 49 C 168 39, 178 60, 182 88"
        />
        {/* Petal center & tiny pencil veins */}
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.3}
          vectorEffect="non-scaling-stroke"
          d="M 184 89 C 190 88, 195 93, 194 99 C 193 105, 187 108, 181 106 C 176 104, 174 97, 177 92 C 179 90, 181 89, 184 89"
        />
        <path
          className="sm-sketch-line sm-sketch-line--hatch"
          pathLength={1}
          strokeWidth={0.9}
          opacity={0.62}
          vectorEffect="non-scaling-stroke"
          d="M 185 78 L 185 57 M 201 94 L 220 92 M 189 112 L 190 130 M 169 101 L 151 103 M 174 83 L 164 68"
        />

        {/* Gently curved flower stem growing straight out of the shell crack */}
        <path
          className="sm-sketch-line"
          pathLength={1}
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
          d="M 184 107 C 180 134, 175 162, 178 190 C 179 204, 178 214, 177 224"
        />

        {/* Two soft leaves branching from the stem */}
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.35}
          vectorEffect="non-scaling-stroke"
          d="M 176 176 C 158 173, 140 162, 128 144 C 148 141, 166 152, 176 176 Z"
        />
        <path
          className="sm-sketch-line sm-sketch-line--hatch"
          pathLength={1}
          strokeWidth={0.95}
          opacity={0.65}
          vectorEffect="non-scaling-stroke"
          d="M 173 173 C 158 164, 146 156, 134 148 M 156 162 L 158 152 M 148 158 L 143 160"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.35}
          vectorEffect="non-scaling-stroke"
          d="M 178 158 C 198 155, 217 146, 232 128 C 210 124, 190 135, 178 158 Z"
        />
        <path
          className="sm-sketch-line sm-sketch-line--hatch"
          pathLength={1}
          strokeWidth={0.95}
          opacity={0.65}
          vectorEffect="non-scaling-stroke"
          d="M 181 155 C 197 146, 211 139, 224 132 M 198 145 L 196 135 M 208 140 L 214 142"
        />

        {/* Cracked turtle shell — domed carapace with flared marginal rim */}
        {/* Left half of dome rim up to the crack opening */}
        <path
          className="sm-sketch-line"
          pathLength={1}
          strokeWidth={1.55}
          vectorEffect="non-scaling-stroke"
          d="M 78 292 C 74 260, 92 222, 128 206 C 142 200, 156 198, 166 200 L 171 214 L 163 226 L 172 242 L 166 256"
        />
        {/* Right half of dome rising from crack opening to right rim */}
        <path
          className="sm-sketch-line"
          pathLength={1}
          strokeWidth={1.55}
          vectorEffect="non-scaling-stroke"
          d="M 186 226 L 192 214 L 188 199 C 204 198, 220 202, 234 210 C 268 229, 286 263, 282 292"
        />
        {/* Right inner edge of the opening crack */}
        <path
          className="sm-sketch-line"
          pathLength={1}
          strokeWidth={1.35}
          vectorEffect="non-scaling-stroke"
          d="M 186 226 L 181 240 L 188 254 L 183 266"
        />
        {/* Hairline cracks branching across the shell */}
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.15}
          vectorEffect="non-scaling-stroke"
          d="M 163 226 L 146 232 L 136 244 M 192 214 L 210 222 L 222 234 M 172 242 L 158 252"
        />
        {/* Flared bottom rim / underside curve of the resting shell */}
        <path
          className="sm-sketch-line"
          pathLength={1}
          strokeWidth={1.55}
          vectorEffect="non-scaling-stroke"
          d="M 74 294 C 72 303, 98 313, 180 314 C 262 313, 288 303, 286 294 C 282 288, 266 286, 250 289 C 228 293, 206 296, 180 296 C 154 296, 132 293, 110 289 C 94 286, 78 288, 74 294 Z"
        />
        {/* Turtle scute plate seams (organic polygonal bands) */}
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.2}
          vectorEffect="non-scaling-stroke"
          d="M 128 208 C 122 224, 122 242, 128 256 C 110 264, 96 274, 88 289"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.2}
          vectorEffect="non-scaling-stroke"
          d="M 128 256 C 144 264, 160 268, 178 268 C 198 268, 218 263, 234 254"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.2}
          vectorEffect="non-scaling-stroke"
          d="M 232 212 C 238 228, 238 242, 234 254 C 250 262, 264 273, 272 288"
        />
        {/* Rim scute dividers */}
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.1}
          vectorEffect="non-scaling-stroke"
          d="M 116 291 L 112 305 M 148 295 L 147 311 M 180 296 L 180 313 M 212 295 L 213 311 M 244 291 L 248 305"
        />
        {/* Light curved hatching along the shadowed lower-right dome & inner crack */}
        <path
          className="sm-sketch-line sm-sketch-line--hatch"
          pathLength={1}
          strokeWidth={0.9}
          opacity={0.55}
          vectorEffect="non-scaling-stroke"
          d="M 244 228 L 254 234 M 252 242 L 264 248 M 258 256 L 270 262 M 264 270 L 276 276 M 170 222 L 178 220 M 172 232 L 182 229 M 174 246 L 183 243 M 94 276 L 106 272 M 102 262 L 114 258"
        />

        {/* Tiny shell chips & floating dust specks near the crack */}
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.2}
          vectorEffect="non-scaling-stroke"
          d="M 145 190 L 152 186 L 154 194 Z"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.15}
          vectorEffect="non-scaling-stroke"
          d="M 206 187 L 214 184 L 211 193 Z"
        />

        {/* Tiny pebbles nestled around the shell */}
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.3}
          vectorEffect="non-scaling-stroke"
          d="M 52 316 C 50 310, 58 305, 67 307 C 74 309, 75 316, 68 319 C 60 321, 53 320, 52 316 Z"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
          d="M 88 326 C 87 321, 93 318, 99 320 C 103 322, 102 327, 97 328 C 92 329, 88 328, 88 326 Z"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.3}
          vectorEffect="non-scaling-stroke"
          d="M 294 316 C 292 310, 300 306, 309 308 C 316 310, 317 316, 309 319 C 301 321, 295 320, 294 316 Z"
        />
        <path
          className="sm-sketch-line sm-sketch-line--late"
          pathLength={1}
          strokeWidth={1.2}
          vectorEffect="non-scaling-stroke"
          d="M 272 326 C 271 322, 277 320, 282 322 C 285 324, 284 328, 279 329 C 275 329, 272 328, 272 326 Z"
        />

        {/* Quiet broken ground strokes under the shell and pebbles */}
        <path
          className="sm-sketch-line sm-sketch-line--hatch"
          pathLength={1}
          strokeWidth={1.05}
          opacity={0.5}
          vectorEffect="non-scaling-stroke"
          d="M 38 322 C 62 323, 86 324, 108 323 M 136 322 C 166 323, 198 322, 228 323 M 256 322 C 282 323, 306 323, 326 321"
        />
      </g>
    </svg>
  );
}
