'use client';

import { useId, type ReactNode } from 'react';
import type { Post } from '@/content/blog/types';
import { useSketchDraw } from '@/components/art/useSketchDraw';

export type BlogCoverSize = 'lg' | 'md' | 'sm';

type BlogCoverProps = {
  category: Post['category'];
  size?: BlogCoverSize;
  className?: string;
};

const VIEWBOX_BY_SIZE: Record<BlogCoverSize, string> = {
  lg: '0 0 640 360',
  md: '80 0 480 360',
  sm: '140 0 360 360',
};

const CATEGORY_SLUG: Record<Post['category'], string> = {
  Stress: 'stress',
  Breathing: 'breathing',
  Anxiety: 'anxiety',
  'Sleep and rest': 'sleep',
  'Everyday calm': 'calm',
  Loneliness: 'loneliness',
};

function ShoreScene({ clipId }: { clipId: string }) {
  return (
    <>
      <g clipPath={`url(#${clipId})`}>
        {/* Soft peach accent rising sun */}
        <path
          className="sm-sketch-accent"
          data-sketch-part="sun-fill"
          d="M 272 216 C 272 184, 294 162, 322 162 C 350 162, 372 184, 372 216 Z"
        />
        {/* Sun outline + second faint pencil pass */}
        <path
          className="sm-sketch-line"
          data-sketch-part="sun"
          strokeWidth={1.65}
          d="M 270 215 C 271 184, 293 160, 322 160 C 351 160, 373 184, 374 215"
        />
        <path
          className="sm-sketch-line sm-sketch-line--hatch"
          data-sketch-part="sun"
          strokeWidth={1.1}
          opacity={0.5}
          d="M 276 214 C 279 188, 298 167, 322 167 C 346 167, 365 188, 368 214"
        />
        {/* Short hand-drawn rays */}
        <path className="sm-sketch-line sm-sketch-line--late" data-sketch-part="sun-ray" strokeWidth={1.35} d="M 254 192 L 238 184" />
        <path className="sm-sketch-line sm-sketch-line--late" data-sketch-part="sun-ray" strokeWidth={1.35} d="M 270 162 L 257 147" />
        <path className="sm-sketch-line sm-sketch-line--late" data-sketch-part="sun-ray" strokeWidth={1.35} d="M 296 144 L 290 126" />
        <path className="sm-sketch-line sm-sketch-line--late" data-sketch-part="sun-ray" strokeWidth={1.35} d="M 322 138 L 322 119" />
        <path className="sm-sketch-line sm-sketch-line--late" data-sketch-part="sun-ray" strokeWidth={1.35} d="M 348 145 L 355 127" />
        <path className="sm-sketch-line sm-sketch-line--late" data-sketch-part="sun-ray" strokeWidth={1.35} d="M 374 163 L 388 148" />
        <path className="sm-sketch-line sm-sketch-line--late" data-sketch-part="sun-ray" strokeWidth={1.35} d="M 390 192 L 407 184" />
      </g>

      {/* Soft coastal hills — left */}
      <path
        className="sm-sketch-line"
        strokeWidth={1.65}
        d="M -12 182 C 36 166, 78 142, 126 146 C 174 150, 206 184, 248 202 C 266 210, 282 214, 294 216"
      />
      <path
        className="sm-sketch-line sm-sketch-line--late"
        strokeWidth={1.3}
        opacity={0.78}
        d="M -12 204 C 48 194, 114 188, 174 198 C 210 204, 236 211, 258 216"
      />
      <path
        className="sm-sketch-line sm-sketch-line--hatch"
        strokeWidth={1.05}
        opacity={0.48}
        d="M 96 158 C 118 164, 140 174, 162 184 M 126 154 C 150 162, 174 176, 198 189"
      />

      {/* Soft coastal hills — right */}
      <path
        className="sm-sketch-line"
        strokeWidth={1.65}
        d="M 358 216 C 392 208, 424 186, 466 174 C 504 163, 536 166, 572 152 C 602 140, 628 146, 652 162"
      />
      <path
        className="sm-sketch-line sm-sketch-line--late"
        strokeWidth={1.3}
        opacity={0.78}
        d="M 412 216 C 468 204, 528 192, 594 192 C 618 192, 636 196, 652 200"
      />
      <path
        className="sm-sketch-line sm-sketch-line--hatch"
        strokeWidth={1.05}
        opacity={0.48}
        d="M 550 166 C 532 178, 512 188, 492 196 M 578 158 C 558 172, 538 184, 518 194"
      />

      {/* Horizon across water */}
      <path
        className="sm-sketch-line"
        strokeWidth={1.45}
        d="M 10 216 C 120 215, 210 216, 270 216 M 374 216 C 446 216, 540 215, 634 216"
      />

      {/* Calm water strokes + sun shimmer */}
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.4} d="M 58 242 C 134 238, 202 246, 266 241" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.35} d="M 380 248 C 444 244, 516 251, 586 246" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.4} d="M 164 274 C 234 269, 312 278, 384 272" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.3} d="M 218 304 C 276 300, 354 307, 424 302" />
      <path
        className="sm-sketch-line sm-sketch-line--hatch"
        data-sketch-part="sun-ray"
        strokeWidth={1.25}
        opacity={0.72}
        d="M 288 232 C 308 230, 336 233, 356 231 M 298 256 C 314 254, 332 257, 346 255 M 308 286 C 318 285, 328 287, 338 286"
      />

      {/* Small hand-drawn clouds */}
      <path
        className="sm-sketch-line sm-sketch-line--late"
        strokeWidth={1.35}
        d="M 188 106 C 178 106, 174 98, 183 93 C 188 90, 194 92, 196 89 C 202 79, 218 76, 230 84 C 236 80, 246 81, 250 88 C 260 88, 268 95, 264 102 C 261 107, 252 107, 242 107 Z"
      />
      <path
        className="sm-sketch-line sm-sketch-line--late"
        strokeWidth={1.3}
        d="M 412 96 C 404 96, 401 89, 409 85 C 414 78, 426 76, 434 82 C 440 79, 450 81, 452 88 C 459 89, 459 96, 451 97 Z"
      />

      {/* Tiny gliding birds */}
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.3} d="M 282 88 C 288 83, 293 85, 295 91 C 298 85, 304 83, 310 87" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.2} d="M 358 110 C 362 106, 366 108, 368 112 C 370 107, 374 106, 379 109" />

      {/* Quiet reeds tucked in lower foreground edges */}
      <path className="sm-sketch-line" strokeWidth={1.5} d="M 184 358 C 180 326, 174 294, 166 264" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.25} d="M 176 312 C 165 306, 158 298, 154 286 M 174 296 C 184 288, 192 282, 198 280" />
      <path className="sm-sketch-line" strokeWidth={1.5} d="M 456 358 C 462 324, 468 292, 476 262" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.25} d="M 464 308 C 474 300, 482 292, 488 282 M 466 292 C 456 284, 448 278, 442 276" />
    </>
  );
}

function BreathingScene() {
  return (
    <>
      {/* Single soft peach accent on the small sun */}
      <circle className="sm-sketch-accent" cx="320" cy="108" r="29" />

      {/* Small calm sun outline + soft second pass */}
      <path
        className="sm-sketch-line"
        strokeWidth={1.6}
        d="M 320 79 C 337 79, 349 91, 349 108 C 349 125, 336 137, 320 137 C 303 137, 291 124, 291 108 C 291 92, 304 79, 320 79 Z"
      />
      <path
        className="sm-sketch-line sm-sketch-line--hatch"
        strokeWidth={1.05}
        opacity={0.45}
        d="M 320 84 C 333 84, 344 95, 344 108 C 344 121, 333 132, 320 132"
      />
      {/* Five short gentle rays above the sun */}
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.3} d="M 278 96 L 263 90" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.3} d="M 292 74 L 281 61" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.3} d="M 320 64 L 320 48" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.3} d="M 348 74 L 359 61" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.3} d="M 362 96 L 377 90" />

      {/* Three gentle rising wave lines — slow inhale, pause, exhale */}
      <path
        className="sm-sketch-line"
        strokeWidth={1.7}
        d="M 18 206 C 110 206, 178 202, 232 184 C 276 169, 300 160, 320 160 C 342 160, 366 170, 410 185 C 464 203, 530 206, 622 206"
      />
      <path
        className="sm-sketch-line sm-sketch-line--hatch"
        strokeWidth={1.05}
        opacity={0.48}
        d="M 218 197 C 264 182, 294 170, 320 170 C 346 170, 376 182, 422 197"
      />

      <path
        className="sm-sketch-line"
        strokeWidth={1.7}
        d="M 34 252 C 122 252, 186 246, 240 226 C 282 210, 302 204, 320 204 C 338 204, 358 210, 400 226 C 454 246, 518 252, 606 252"
      />
      <path
        className="sm-sketch-line sm-sketch-line--hatch"
        strokeWidth={1.05}
        opacity={0.46}
        d="M 232 238 C 274 224, 298 215, 320 215 C 342 215, 366 224, 408 238"
      />

      <path
        className="sm-sketch-line"
        strokeWidth={1.65}
        d="M 64 298 C 142 298, 200 292, 248 272 C 284 257, 302 250, 320 250 C 338 250, 356 257, 392 272 C 440 292, 498 298, 576 298"
      />
      <path
        className="sm-sketch-line sm-sketch-line--hatch"
        strokeWidth={1.05}
        opacity={0.42}
        d="M 248 283 C 282 269, 300 262, 320 262 C 340 262, 358 269, 392 283"
      />

      {/* Quiet floating air wisps flanking the breath */}
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.25} opacity={0.68} d="M 116 154 C 138 150, 158 154, 174 148" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.25} opacity={0.68} d="M 468 148 C 488 143, 506 148, 526 143" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.2} opacity={0.55} d="M 218 320 C 242 318, 268 321, 290 319 M 350 320 C 378 318, 404 321, 424 319" />
    </>
  );
}

function LighthouseScene() {
  return (
    <>
      {/* Single soft peach accent lantern glow */}
      <circle className="sm-sketch-accent" cx="320" cy="100" r="14" />

      {/* Dome & finial */}
      <path className="sm-sketch-line" strokeWidth={1.55} d="M 304 86 C 306 72, 334 72, 336 86" />
      <path className="sm-sketch-line" strokeWidth={1.45} d="M 320 74 L 320 64 M 316 64 L 324 64" />

      {/* Lantern room & glazing bars */}
      <path className="sm-sketch-line" strokeWidth={1.55} d="M 304 86 L 336 86 L 335 114 L 305 114 Z" />
      <path className="sm-sketch-line sm-sketch-line--hatch" strokeWidth={1.05} d="M 314 87 L 314 113 M 326 87 L 326 113" />

      {/* Gallery deck & railing */}
      <path className="sm-sketch-line" strokeWidth={1.55} d="M 294 115 L 346 115 L 344 122 L 296 122 Z" />
      <path className="sm-sketch-line sm-sketch-line--hatch" strokeWidth={1.05} d="M 298 115 L 298 106 L 342 106 L 342 115 M 307 106 L 307 115 M 333 106 L 333 115" />

      {/* Tapered tower */}
      <path className="sm-sketch-line" strokeWidth={1.65} d="M 300 123 C 296 178, 290 232, 284 276" />
      <path className="sm-sketch-line" strokeWidth={1.65} d="M 340 123 C 344 178, 350 232, 356 276" />

      {/* Curved horizontal stripes + hatching */}
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.35} d="M 298 158 C 312 164, 328 164, 342 158" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.35} d="M 295 182 C 311 188, 329 188, 345 182" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.35} d="M 290 222 C 309 229, 331 229, 350 222" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.35} d="M 287 246 C 308 253, 332 253, 353 246" />
      <path
        className="sm-sketch-line sm-sketch-line--hatch"
        strokeWidth={1.0}
        opacity={0.55}
        d="M 303 164 L 300 180 M 313 167 L 311 183 M 337 164 L 340 180 M 328 167 L 329 183 M 297 228 L 294 244 M 307 231 L 305 247 M 343 228 L 346 244 M 334 231 L 335 247"
      />

      {/* Tiny window & arched door */}
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.35} d="M 315 200 C 315 193, 325 193, 325 200 L 325 210 L 315 210 Z" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.4} d="M 311 276 L 311 258 C 311 250, 329 250, 329 258 L 329 276" />

      {/* Coastal rocks */}
      <path
        className="sm-sketch-line"
        strokeWidth={1.6}
        d="M 226 288 C 242 272, 266 268, 286 276 C 304 266, 332 266, 352 276 C 372 268, 398 272, 416 288"
      />
      <path
        className="sm-sketch-line sm-sketch-line--hatch"
        strokeWidth={1.05}
        opacity={0.55}
        d="M 252 285 L 260 278 M 318 278 L 326 272 M 382 285 L 392 278"
      />

      {/* Calm water strokes */}
      <path className="sm-sketch-line" strokeWidth={1.45} d="M 28 292 C 122 286, 224 298, 320 292 C 416 286, 518 298, 612 292" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.35} d="M 104 314 C 194 309, 282 318, 368 313 C 434 309, 492 316, 540 313" />
      <path className="sm-sketch-line sm-sketch-line--hatch" strokeWidth={1.15} opacity={0.56} d="M 232 332 C 284 329, 344 334, 404 331" />

      {/* Subtle distant gulls */}
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.25} d="M 222 86 C 228 81, 232 83, 234 88 C 237 83, 242 81, 247 85" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.2} d="M 416 142 C 421 138, 425 140, 427 144 C 429 140, 434 138, 438 141" />
    </>
  );
}

function SleepLampScene() {
  return (
    <>
      {/* Single soft peach accent glow pooling softly under the lamp shade */}
      <path
        className="sm-sketch-accent"
        d="M 218 164 L 278 164 L 306 254 C 266 266, 230 266, 190 254 Z"
      />

      {/* Hanging lamp cord from ceiling */}
      <path className="sm-sketch-line" strokeWidth={1.5} d="M 248 0 L 248 112" />
      {/* Small canopy cap */}
      <path className="sm-sketch-line" strokeWidth={1.45} d="M 239 112 L 257 112 L 260 120 L 236 120 Z" />
      {/* Flared pendant shade */}
      <path
        className="sm-sketch-line"
        strokeWidth={1.65}
        d="M 236 120 C 218 128, 206 144, 202 162 C 226 168, 270 168, 294 162 C 290 144, 278 128, 260 120"
      />
      {/* Shade underside rim & warm bulb peek */}
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.35} d="M 202 162 C 226 157, 270 157, 294 162" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.4} d="M 239 164 C 239 173, 257 173, 257 164" />
      {/* Light diagonal hatching inside the shade */}
      <path
        className="sm-sketch-line sm-sketch-line--hatch"
        strokeWidth={1.0}
        opacity={0.5}
        d="M 226 130 L 216 156 M 242 128 L 236 156 M 262 128 L 268 156 M 274 134 L 284 156"
      />

      {/* Crescent moon tucked quietly on the right */}
      <path
        className="sm-sketch-line"
        strokeWidth={1.65}
        d="M 412 90 C 392 84, 370 96, 366 118 C 362 140, 377 160, 398 164 C 414 167, 428 160, 436 149 C 418 154, 399 144, 396 125 C 393 108, 400 96, 412 90 Z"
      />
      <path
        className="sm-sketch-line sm-sketch-line--hatch"
        strokeWidth={1.0}
        opacity={0.45}
        d="M 382 108 C 378 122, 381 138, 390 148 M 374 116 C 371 128, 373 140, 380 148"
      />

      {/* Crisp four-point hand-drawn stars */}
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.3} d="M 332 76 L 332 90 M 325 83 L 339 83" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.25} d="M 448 80 L 448 92 M 442 86 L 454 86" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.2} d="M 346 178 L 346 188 M 341 183 L 351 183" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.2} d="M 186 92 L 186 102 M 181 97 L 191 97" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.2} d="M 118 134 L 118 144 M 113 139 L 123 139" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.2} d="M 522 118 L 522 128 M 517 123 L 527 123" />

      {/* Quiet night horizon + soft resting cloud wisp below */}
      <path
        className="sm-sketch-line sm-sketch-line--late"
        strokeWidth={1.35}
        d="M 44 286 C 148 278, 256 286, 360 280 C 454 274, 532 282, 598 286"
      />
      <path
        className="sm-sketch-line sm-sketch-line--hatch"
        strokeWidth={1.1}
        opacity={0.5}
        d="M 188 308 C 232 305, 276 309, 322 306 M 368 304 C 402 301, 434 305, 466 303"
      />
      <path
        className="sm-sketch-line sm-sketch-line--late"
        strokeWidth={1.25}
        opacity={0.68}
        d="M 358 228 C 348 228, 345 220, 353 216 C 358 208, 372 206, 380 212 C 387 209, 398 211, 401 219 C 408 220, 408 228, 399 229 Z"
      />
    </>
  );
}

function CalmBotanicalScene() {
  return (
    <>
      {/* Single soft peach accent on the five petals */}
      <path
        className="sm-sketch-accent"
        d="M 320 144 C 306 126, 304 100, 320 94 C 336 88, 342 116, 324 142
           C 344 126, 368 124, 372 140 C 375 156, 348 162, 324 148
           C 342 166, 344 190, 328 192 C 313 194, 310 170, 320 150
           C 300 166, 276 168, 272 154 C 268 138, 294 132, 318 144
           C 296 134, 282 112, 294 100 C 306 88, 318 116, 320 144 Z"
      />

      {/* Five hand-drawn overlapping petals */}
      <path className="sm-sketch-line" strokeWidth={1.55} d="M 320 138 C 307 120, 304 95, 320 89 C 335 84, 342 111, 325 138" />
      <path className="sm-sketch-line" strokeWidth={1.55} d="M 327 140 C 345 124, 369 122, 373 139 C 376 155, 350 162, 328 148" />
      <path className="sm-sketch-line" strokeWidth={1.55} d="M 327 150 C 342 168, 342 192, 327 194 C 312 196, 310 172, 320 152" />
      <path className="sm-sketch-line" strokeWidth={1.55} d="M 316 149 C 298 165, 274 167, 270 151 C 266 136, 292 130, 315 143" />
      <path className="sm-sketch-line" strokeWidth={1.55} d="M 316 139 C 296 128, 282 109, 294 97 C 304 87, 314 108, 318 136" />

      {/* Flower center + subtle petal veins */}
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.4} d="M 320 137 C 326 136, 331 141, 330 147 C 329 153, 323 156, 317 154 C 312 152, 310 145, 313 140 C 315 138, 317 137, 320 137" />
      <path
        className="sm-sketch-line sm-sketch-line--hatch"
        strokeWidth={1.0}
        opacity={0.58}
        d="M 321 126 L 321 105 M 337 142 L 356 140 M 325 160 L 326 178 M 305 149 L 287 151 M 310 131 L 300 116"
      />

      {/* Curved slender stem */}
      <path className="sm-sketch-line" strokeWidth={1.65} d="M 320 156 C 316 196, 314 244, 320 296" />

      {/* Two gentle leaves */}
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.5} d="M 316 248 C 294 244, 274 232, 260 212 C 282 208, 304 220, 316 248 Z" />
      <path className="sm-sketch-line sm-sketch-line--hatch" strokeWidth={1.0} opacity={0.55} d="M 312 244 C 296 234, 282 226, 268 218" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.5} d="M 318 228 C 340 224, 360 214, 376 194 C 352 190, 330 202, 318 228 Z" />
      <path className="sm-sketch-line sm-sketch-line--hatch" strokeWidth={1.0} opacity={0.55} d="M 322 224 C 338 214, 352 206, 366 198" />

      {/* Quiet broken ground line + pebbles */}
      <path className="sm-sketch-line sm-sketch-line--hatch" strokeWidth={1.25} opacity={0.6} d="M 96 298 C 164 296, 232 300, 300 298 M 338 298 C 412 296, 482 300, 548 298" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.35} d="M 272 296 C 270 290, 278 286, 286 288 C 292 290, 293 296, 286 298 C 279 300, 273 299, 272 296 Z" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.3} d="M 358 297 C 356 292, 363 288, 370 290 C 375 292, 375 297, 369 299 C 363 300, 358 299, 358 297 Z" />
    </>
  );
}

function BoatsScene({ clipId }: { clipId: string }) {
  return (
    <>
      {/* Soft peach low sun resting warmly between the two boats */}
      <g clipPath={`url(#${clipId})`}>
        <circle className="sm-sketch-accent" cx="320" cy="196" r="36" />
        <path
          className="sm-sketch-line"
          data-sketch-part="sun"
          strokeWidth={1.5}
          d="M 284 214 C 284 184, 300 164, 320 164 C 340 164, 356 184, 356 214"
        />
      </g>

      {/* Distant horizon line */}
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.35} d="M 24 216 C 170 214, 470 214, 616 216" />

      {/* Left small boat */}
      <path
        className="sm-sketch-line"
        strokeWidth={1.65}
        d="M 196 226 C 216 228, 260 227, 298 223 C 292 239, 276 248, 250 248 C 224 248, 206 240, 196 226 Z"
      />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.25} d="M 226 228 L 228 236 M 266 226 L 266 235" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.3} d="M 246 226 L 246 186 L 274 216 L 246 216" />

      {/* Right small boat */}
      <path
        className="sm-sketch-line"
        strokeWidth={1.65}
        d="M 342 223 C 380 227, 424 228, 444 226 C 434 240, 416 248, 390 248 C 364 248, 348 239, 342 223 Z"
      />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.25} d="M 374 226 L 374 235 M 414 228 L 412 236" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.3} d="M 394 226 L 394 190 L 368 217 L 394 217" />

      {/* Gentle water lines & quiet hull reflections */}
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.35} d="M 80 264 C 166 260, 260 268, 346 263 C 428 259, 504 266, 566 262" />
      <path className="sm-sketch-line sm-sketch-line--late" strokeWidth={1.3} d="M 152 292 C 238 287, 328 296, 424 290 C 460 288, 492 291, 514 290" />
      <path
        className="sm-sketch-line sm-sketch-line--hatch"
        strokeWidth={1.05}
        opacity={0.5}
        d="M 218 256 C 242 255, 268 257, 286 256 M 356 256 C 380 255, 404 257, 426 256 M 298 278 C 314 277, 328 278, 344 277"
      />

      {/* Two soft clouds */}
      <path
        className="sm-sketch-line sm-sketch-line--late"
        strokeWidth={1.3}
        d="M 206 108 C 198 108, 195 100, 203 96 C 208 89, 222 87, 230 93 C 236 90, 246 92, 248 99 C 255 100, 255 108, 247 109 Z"
      />
      <path
        className="sm-sketch-line sm-sketch-line--late"
        strokeWidth={1.25}
        d="M 410 116 C 402 116, 400 109, 407 105 C 412 98, 424 97, 432 103 C 438 100, 446 102, 448 109 C 454 110, 454 116, 446 117 Z"
      />
    </>
  );
}

function CoverSvgContent({
  category,
  filterId,
  clipId,
  beamGradR,
  beamGradL,
}: {
  category: Post['category'];
  filterId: string;
  clipId: string;
  beamGradR: string;
  beamGradL: string;
}): ReactNode {
  let scene: ReactNode;
  switch (category) {
    case 'Stress':
      scene = <ShoreScene clipId={clipId} />;
      break;
    case 'Breathing':
      scene = <BreathingScene />;
      break;
    case 'Anxiety':
      scene = <LighthouseScene />;
      break;
    case 'Sleep and rest':
      scene = <SleepLampScene />;
      break;
    case 'Everyday calm':
      scene = <CalmBotanicalScene />;
      break;
    case 'Loneliness':
      scene = <BoatsScene clipId={clipId} />;
      break;
  }

  return (
    <>
      <defs>
        <filter
          id={filterId}
          filterUnits="userSpaceOnUse"
          x="-40"
          y="-40"
          width="720"
          height="440"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="14" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.15" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        {(category === 'Stress' || category === 'Loneliness') && (
          <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
            <rect x="-40" y="-40" width="720" height="256" />
          </clipPath>
        )}
        {category === 'Anxiety' && (
          <>
            <linearGradient id={beamGradR} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="var(--sm-beam, #FEA77A)" stopOpacity="0.34" />
              <stop offset="1" stopColor="var(--sm-beam, #FEA77A)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={beamGradL} x1="1" y1="0" x2="0" y2="0">
              <stop offset="0" stopColor="var(--sm-beam, #FEA77A)" stopOpacity="0.34" />
              <stop offset="1" stopColor="var(--sm-beam, #FEA77A)" stopOpacity="0" />
            </linearGradient>
          </>
        )}
      </defs>
      {category === 'Anxiety' && (
        <g>
          <path d="M 320 100 L 630 52 L 630 148 Z" fill={`url(#${beamGradR})`} />
          <path d="M 320 100 L 10 52 L 10 148 Z" fill={`url(#${beamGradL})`} />
        </g>
      )}
      <g
        filter={`url(#${filterId})`}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {scene}
      </g>
    </>
  );
}

function CoverSvgDrawn({ category, viewBox }: { category: Post['category']; viewBox: string }) {
  const uid = useId().replace(/:/g, '');
  const ref = useSketchDraw({
    start: 'top 88%',
    leftToRight: category === 'Stress',
  });

  return (
    <svg
      ref={ref}
      className="sm-sketch blog-cover-svg"
      viewBox={viewBox}
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <CoverSvgContent
        category={category}
        filterId={`bc-f-${uid}`}
        clipId={`bc-c-${uid}`}
        beamGradR={`bc-br-${uid}`}
        beamGradL={`bc-bl-${uid}`}
      />
    </svg>
  );
}

function CoverSvgStatic({ category, viewBox }: { category: Post['category']; viewBox: string }) {
  const uid = useId().replace(/:/g, '');

  return (
    <svg
      className="sm-sketch blog-cover-svg"
      data-draw="done"
      viewBox={viewBox}
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <CoverSvgContent
        category={category}
        filterId={`bc-f-${uid}`}
        clipId={`bc-c-${uid}`}
        beamGradR={`bc-br-${uid}`}
        beamGradL={`bc-bl-${uid}`}
      />
    </svg>
  );
}

export function BlogCover({ category, size = 'md', className }: BlogCoverProps) {
  const slug = CATEGORY_SLUG[category];
  const viewBox = VIEWBOX_BY_SIZE[size];
  const cls = [
    'blog-cover',
    `blog-cover--${size}`,
    `blog-cover--${slug}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={cls} data-category={slug} aria-hidden="true">
      {size === 'lg' ? (
        <CoverSvgDrawn category={category} viewBox={viewBox} />
      ) : (
        <CoverSvgStatic category={category} viewBox={viewBox} />
      )}
    </div>
  );
}
