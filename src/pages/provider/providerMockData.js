export const INITIAL_PROVIDER_PROFILE = {
  fullName: "Alexandria Demo Provider",
  email: "provider@example.com",
  phone: "01000000000",
  specialty: "AC Maintenance",
};

export const INITIAL_JOB_REQUESTS = [
  {
    id: "REQ-2026-104",
    customerName: "Laila Mohamed",
    customerPhone: "01012345678",
    service: "AC Maintenance & Gas Refill",
    date: "2026-12-01T11:00:00",
    location: "Smouha, Alexandria",
    price: 450,
    status: "Pending",
    notes: "The air conditioner is not cooling the living room.",
  },
  {
    id: "REQ-2026-103",
    customerName: "Omar Nabil",
    customerPhone: "01023456789",
    service: "Water Heater Inspection",
    date: "2026-12-02T14:30:00",
    location: "Sidi Gaber, Alexandria",
    price: 350,
    status: "Pending",
    notes: "Please inspect the heater; the water is not getting hot.",
  },
  {
    id: "REQ-2026-102",
    customerName: "Mariam Adel",
    customerPhone: "01034567890",
    service: "AC Deep Cleaning",
    date: "2026-11-24T10:00:00",
    location: "Gleem, Alexandria",
    price: 300,
    status: "Confirmed",
    notes: "The indoor unit needs a full cleaning.",
  },
  {
    id: "REQ-2026-101",
    customerName: "Karim Samir",
    customerPhone: "01045678901",
    service: "Cooling System Repair",
    date: "2026-11-18T12:00:00",
    location: "Miami, Alexandria",
    price: 500,
    status: "Completed",
    notes: "The unit was making an unusual noise.",
  },
];

export const INITIAL_PROVIDER_SERVICES = [
  {
    id: "SVC-001",
    title: "AC Maintenance & Gas Refill",
    category: "AC Maintenance",
    description: "Cooling checks, diagnostics, and gas refills for home AC units.",
    price: 450,
    active: true,
  },
  {
    id: "SVC-002",
    title: "AC Deep Cleaning",
    category: "AC Maintenance",
    description: "Cleaning for indoor and outdoor units to improve airflow.",
    price: 300,
    active: true,
  },
  {
    id: "SVC-003",
    title: "Water Heater Inspection",
    category: "Appliance Repair",
    description: "Inspection and basic maintenance for residential water heaters.",
    price: 350,
    active: false,
  },
];

export const INITIAL_EARNINGS_BY_MONTH = [
  { month: "Jun", amount: 1250 },
  { month: "Jul", amount: 1680 },
  { month: "Aug", amount: 1420 },
  { month: "Sep", amount: 2150 },
  { month: "Oct", amount: 1870 },
  { month: "Nov", amount: 2600 },
];

export const INITIAL_TRANSACTIONS = [
  {
    id: "TRX-2026-204",
    customerName: "Karim Samir",
    service: "Cooling System Repair",
    date: "2026-11-18",
    amount: 500,
  },
  {
    id: "TRX-2026-203",
    customerName: "Mariam Adel",
    service: "AC Deep Cleaning",
    date: "2026-11-12",
    amount: 300,
  },
  {
    id: "TRX-2026-202",
    customerName: "Nour Hany",
    service: "AC Maintenance",
    date: "2026-10-28",
    amount: 450,
  },
  {
    id: "TRX-2026-201",
    customerName: "Youssef Tarek",
    service: "Gas Refill",
    date: "2026-10-17",
    amount: 400,
  },
];

export const JOB_STATUS_TRANSITIONS = {
  Pending: {
    accept: "Confirmed",
    decline: "Declined",
  },
  Confirmed: {
    complete: "Completed",
  },
};

export function transitionJobRequest(requests, requestId, action) {
  const request = requests.find((item) => item.id === requestId);
  const nextStatus = request
    ? JOB_STATUS_TRANSITIONS[request.status]?.[action]
    : undefined;

  if (!nextStatus) {
    return requests;
  }

  return requests.map((item) =>
    item.id === requestId ? { ...item, status: nextStatus } : item,
  );
}

export function formatProviderCurrency(amount) {
  return `${Number(amount).toLocaleString("en-EG")} EGP`;
}

export function formatProviderDate(value, options = {}) {
  return new Intl.DateTimeFormat("en-EG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...options,
  }).format(new Date(value));
}

export function formatProviderSpecialty(value) {
  const labels = {
    ac: "AC Maintenance",
    appliance: "Appliance Repair",
    carpentry: "Carpentry",
    cleaning: "Home Cleaning",
    electricity: "Electrical",
    gardening: "Gardening",
    moving: "Moving & Packing",
    painting: "Painting",
    plumbing: "Plumbing",
  };

  return labels[value?.toLowerCase()] || value || "Not set";
}
