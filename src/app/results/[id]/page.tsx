import { ScenarioDetail } from "@/components/ScenarioDetail";
export default async function Results({ params }: { params: Promise<{ id: string }> }) {
  return <ScenarioDetail id={(await params).id}/>;
}
