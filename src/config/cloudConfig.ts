export const cloudConfig = {
  utilization: 0.7,
  minInstances: 1,
  scaleUpDelayHours: 1,
  daysPerMonth: 30,
  hoursPerMonth: 720,
  iaas: [
    { name: "Small", hourly: 4, capacity: 100 },
    { name: "Medium", hourly: 8, capacity: 200 },
    { name: "Large", hourly: 16, capacity: 400 },
  ],
  reservedDiscount: 0.4,
  paas: { hourly: 6, capacity: 150 },
  saasPerUser: 150,
  onPrem: { purchase: 240000, amortizationMonths: 36, upkeep: 3000, capacity: 400 },
  storagePerGb: 2,
  transferPerGb: 5,
} as const;

export const templates: Record<string, number[]> = {
  "College ERP": [8,5,4,3,3,8,30,75,140,190,210,180,145,170,195,175,120,75,45,30,24,18,14,10],
  "Food Delivery": [15,10,6,4,4,6,12,30,45,38,35,80,160,145,70,45,50,95,165,210,185,120,65,30],
  "E-commerce": [25,18,12,8,8,12,25,45,75,90,105,120,125,135,140,145,155,175,195,205,180,125,75,40],
  "Normal Office Workload": [3,3,3,3,3,4,8,30,80,120,130,125,85,115,130,125,100,50,18,8,5,4,3,3],
};
