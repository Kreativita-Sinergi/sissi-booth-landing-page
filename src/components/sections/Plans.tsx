import { plans } from "@/constants/content";
import { Section } from "../shared/Section";
import { PlanTable } from "./PlanTable";

/** Jenis paket + tabel perbandingan fitur ala ourbooth/fotoo. Harga: "Tanya harga" (belum ditentukan). */
export function Plans() {
  return (
    <Section id="paket" tone="paper" kicker={plans.kicker} title={plans.title} body={plans.subtitle}>
      <PlanTable />
    </Section>
  );
}
