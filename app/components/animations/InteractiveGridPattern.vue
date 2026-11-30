<template>
  <svg
    :width="gridWidth"
    :height="gridHeight"
    :class="svgClass"
    aria-hidden="true"
    @mousemove="handleMouseMove"
    @mouseleave="handleMouseLeave"
  >
    <defs>
      <pattern
        :id="patternId"
        :width="width"
        :height="height"
        patternUnits="userSpaceOnUse"
      >
        <path
          :d="`M ${width} 0.5 H 0.5 V ${height}`"
          fill="none"
          class="stroke-gray-400/30"
        />
      </pattern>
    </defs>
    <rect :width="gridWidth" :height="gridHeight" :fill="`url(#${patternId})`" />
    <!-- Only the hovered cell and the ones still fading out are rendered -->
    <rect
      v-for="cell in cells"
      :key="cell.id"
      :x="cell.x"
      :y="cell.y"
      :width="width"
      :height="height"
      :class="getRectClass(cell.active)"
    />
  </svg>
</template>

<script lang="ts" setup>
import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "vue";

interface InteractiveGridPatternProps {
  className?: HTMLAttributes["class"];
  squaresClassName?: HTMLAttributes["class"];
  /** Classes for the cell under the cursor. Use this instead of `hover:` variants:
   * the cell is created under the cursor, so CSS :hover isn't reliable on it. */
  activeSquareClassName?: HTMLAttributes["class"];
  width?: number;
  height?: number;
  squares?: [number, number];
}

interface Cell {
  id: number;
  index: number;
  x: number;
  y: number;
  active: boolean;
}

const FADE_OUT_MS = 1000;

const props = withDefaults(defineProps<InteractiveGridPatternProps>(), {
  width: 40,
  height: 40,
  squares: () => [24, 24],
  activeSquareClassName: "fill-gray-300/30",
});

const patternId = `grid-pattern-${useId()}`;

const horizontal = computed(() => props.squares[0]);
const vertical = computed(() => props.squares[1]);

const gridWidth = computed(() => props.width * horizontal.value);
const gridHeight = computed(() => props.height * vertical.value);

const cells = ref<Cell[]>([]);
let nextId = 0;
const timers = new Set<ReturnType<typeof setTimeout>>();

const svgClass = computed(() =>
  cn("absolute inset-0 h-full w-full border border-gray-400/30", props.className),
);

function getRectClass(active: boolean) {
  return cn(
    "stroke-gray-400/30 transition-all duration-100 ease-in-out",
    props.squaresClassName,
    active ? props.activeSquareClassName : "fill-transparent duration-1000",
  );
}

function deactivateCurrent() {
  const current = cells.value.find((cell) => cell.active);
  if (!current) return;
  current.active = false;
  const timer = setTimeout(() => {
    cells.value = cells.value.filter((cell) => cell.id !== current.id);
    timers.delete(timer);
  }, FADE_OUT_MS);
  timers.add(timer);
}

function handleMouseMove(event: MouseEvent) {
  const bounds = (event.currentTarget as SVGSVGElement).getBoundingClientRect();
  const col = Math.floor((event.clientX - bounds.left) / props.width);
  const row = Math.floor((event.clientY - bounds.top) / props.height);
  const outside = col < 0 || row < 0 || col >= horizontal.value || row >= vertical.value;
  const index = row * horizontal.value + col;

  const current = cells.value.find((cell) => cell.active);
  if (current && !outside && current.index === index) return;

  deactivateCurrent();
  if (outside) return;

  cells.value.push({
    id: nextId++,
    index,
    x: col * props.width,
    y: row * props.height,
    active: true,
  });
}

function handleMouseLeave() {
  deactivateCurrent();
}

onBeforeUnmount(() => {
  timers.forEach(clearTimeout);
  timers.clear();
});
</script>
