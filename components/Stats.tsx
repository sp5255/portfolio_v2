import { STATS } from "@/lib/data";
import { Counter, StaggerGroup, StaggerItem } from "./motion";

export default function Stats() {
  return (
    <StaggerGroup className="stats" stagger={0.12}>
      {STATS.map((s) => (
        <StaggerItem className="stat" key={s.label}>
          <strong>
            <Counter to={s.value} decimals={s.decimals} />
            <span className="accent">{s.unit}</span>
          </strong>
          <span className="label">{s.label}</span>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
