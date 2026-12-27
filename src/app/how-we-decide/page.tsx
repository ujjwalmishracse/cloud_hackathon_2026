import { cloudConfig as c } from "@/config/cloudConfig";
export default function Methodology() {
  return <>
    <div className="page-heading"><div className="eyebrow">METHODOLOGY</div><h1>How we decide</h1><p>Understand the rules behind recommendations and simulated estimates.</p></div>
    <section className="panel prose"><h2>Service models</h2><ul>
      <li><strong>IaaS</strong> is selected when OS control is required. It offers flexibility and requires VM maintenance.</li>
      <li><strong>SaaS</strong> is selected for a managed subscription preference when OS control is unnecessary. It simplifies operations and limits customization.</li>
      <li><strong>PaaS</strong> is the default for managed application hosting. It reduces OS maintenance with less infrastructure control.</li>
    </ul><h2>Deployment models</h2><ul>
      <li><strong>Private</strong> keeps data on campus when peak demand fits within one 400 req/s server at the target utilization.</li>
      <li><strong>Hybrid</strong> keeps sensitive data local and uses public capacity for peaks above that threshold.</li>
      <li><strong>Community</strong> is selected when organizations share requirements and no campus restriction applies.</li>
      <li><strong>Public</strong> is the default when neither restriction applies.</li>
    </ul><h2>Cost calculation</h2><p>All prices come from the fictional ABES Cloud rate card. The target utilization is {c.utilization*100}%. Compare peak hourly prices across VM tiers with horizontal scaling, choosing the smaller tier on ties. Each hour uses at least one instance.</p>
      <ul><li>On-demand IaaS and PaaS sum hourly instance costs across the day and multiply by {c.daysPerMonth}.</li>
      <li>Reserved IaaS pays for peak capacity for {c.hoursPerMonth} hours with a {c.reservedDiscount*100}% discount.</li>
      <li>SaaS charges {c.saasPerUser} INR per user per month.</li>
      <li>On-premise charges each required server {c.onPrem.purchase} INR amortized over {c.onPrem.amortizationMonths} months plus {c.onPrem.upkeep} INR monthly upkeep.</li>
      <li>Storage and transfer charges are added to every option.</li></ul>
      <h2>Elasticity</h2><p>Scaling starts with one instance. Demand in each hour determines the instance count for the next hour. A breach occurs when traffic exceeds active physical capacity. Unused capacity is divided by total provisioned capacity. Savings compare dynamic and fixed peak instance-hours at the same hourly rate.</p>
    </section>
  </>;
}
