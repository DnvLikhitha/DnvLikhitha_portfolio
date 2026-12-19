import { useState } from 'react'
import { ArrowRight, FileUp, Layers, ScanText, Gauge, Landmark, FileChartColumn } from 'lucide-react'

const stageIcons = [FileUp, Layers, ScanText, Gauge, Landmark, FileChartColumn]

export default function Pipeline({ stages }) {
  const [selected, setSelected] = useState(0)
  const stage = stages[selected]
  return (
    <div className="pipeline" role="group" aria-label="Interactive architecture diagram">
      <h4>Explore the architecture</h4>
      <span>Select a stage to see how it works.</span>
      <ol className="pipeline-map">
        {stages.map(({ label }, index) => {
          const Icon = stageIcons[index]
          return (
            <li key={label}>
              <button type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
                <Icon aria-hidden="true" size={24} />
                {label}
              </button>
              {index < stages.length - 1 && <ArrowRight className="connector" aria-hidden="true" />}
            </li>
          )
        })}
      </ol>
      <div className="stage-info" aria-live="polite" aria-atomic="true">
        <strong>{selected + 1} / {stages.length} · {stage.tool}</strong>
        <p>{stage.detail}</p>
      </div>
    </div>
  )
}
