import { ScenarioDetail } from "@/components/ScenarioDetail";
export default async function SharedScenario({ params }: { params: Promise<{ id: string }> }) {
  return <ScenarioDetail id={(await params).id}/>;
}
