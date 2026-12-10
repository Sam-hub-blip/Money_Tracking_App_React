import { useEffect, useRef } from "react";
import ChartJS from "chart.js/auto";

function Chart({
  type = "line",
  data,
  options,
  title,
  ariaLabel,
  width = 720,
  height = 300,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const chart = new ChartJS(canvas, { type, data, options });
    return () => chart.destroy();
  }, [type, data, options]);

  return (
    <figure>
      {title ? <figcaption>{title}</figcaption> : null}
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        role="img"
        aria-label={ariaLabel || title || "Graphique"}
      />
    </figure>
  );
}

export default Chart;
