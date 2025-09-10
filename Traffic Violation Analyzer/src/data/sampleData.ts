// Sample traffic violation data generator
export interface ViolationRecord {
  id: string;
  type: string;
  location: string;
  zone: string;
  time: string;
  date: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  fine: number;
  coordinates: { lat: number; lng: number };
}

const violationTypes = [
  { type: 'Speeding', severity: 'High' as const, baseFine: 150 },
  { type: 'Signal Jump', severity: 'Critical' as const, baseFine: 300 },
  { type: 'Wrong Lane', severity: 'Medium' as const, baseFine: 100 },
  { type: 'Illegal Parking', severity: 'Low' as const, baseFine: 50 },
  { type: 'No Seatbelt', severity: 'Medium' as const, baseFine: 75 },
  { type: 'Phone Usage', severity: 'High' as const, baseFine: 200 },
  { type: 'DUI', severity: 'Critical' as const, baseFine: 500 },
  { type: 'No License', severity: 'Critical' as const, baseFine: 400 },
  { type: 'Reckless Driving', severity: 'Critical' as const, baseFine: 350 },
  { type: 'Overspeeding School Zone', severity: 'Critical' as const, baseFine: 400 }
];

const zones = [
  { zone: 'Zone A', area: 'Downtown', coordinates: { lat: 40.7589, lng: -73.9851 } },
  { zone: 'Zone B', area: 'Highway 101', coordinates: { lat: 40.7614, lng: -73.9776 } },
  { zone: 'Zone C', area: 'School District', coordinates: { lat: 40.7505, lng: -73.9934 } },
  { zone: 'Zone D', area: 'Business Center', coordinates: { lat: 40.7549, lng: -73.9840 } },
  { zone: 'Zone E', area: 'Residential Area', coordinates: { lat: 40.7282, lng: -73.9942 } },
  { zone: 'Zone F', area: 'Shopping Mall', coordinates: { lat: 40.7831, lng: -73.9712 } },
  { zone: 'Zone G', area: 'Hospital District', coordinates: { lat: 40.7410, lng: -73.9897 } },
  { zone: 'Zone H', area: 'University Area', coordinates: { lat: 40.7336, lng: -73.9991 } }
];

const timeSlots = [
  '06:00', '06:30', '07:00', '07:30', '08:00', '08:30', '09:00', '09:30',
  '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
  '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'
];

export function generateTrafficViolationData(count: number = 1000): ViolationRecord[] {
  const data: ViolationRecord[] = [];
  const startDate = new Date('2024-01-01');
  const endDate = new Date('2024-12-31');

  for (let i = 0; i < count; i++) {
    const violation = violationTypes[Math.floor(Math.random() * violationTypes.length)];
    const zone = zones[Math.floor(Math.random() * zones.length)];
    const time = timeSlots[Math.floor(Math.random() * timeSlots.length)];
    
    // Generate realistic date with peak periods
    const randomDate = new Date(startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime()));
    const dateStr = randomDate.toISOString().split('T')[0];
    
    // Add some noise to coordinates for realistic spread
    const coordinates = {
      lat: zone.coordinates.lat + (Math.random() - 0.5) * 0.01,
      lng: zone.coordinates.lng + (Math.random() - 0.5) * 0.01
    };

    data.push({
      id: `V${String(i + 1).padStart(4, '0')}`,
      type: violation.type,
      location: `${zone.area} - Street ${Math.floor(Math.random() * 50) + 1}`,
      zone: zone.zone,
      time,
      date: dateStr,
      severity: violation.severity,
      fine: violation.baseFine + Math.floor(Math.random() * 100),
      coordinates
    });
  }

  return data;
}

// Peak hours have higher probability - rush hours
export function generateRealisticData(count: number = 2000): ViolationRecord[] {
  const data: ViolationRecord[] = [];
  const peakHours = ['07:00', '07:30', '08:00', '08:30', '09:00', '17:00', '17:30', '18:00', '18:30'];
  const highRiskZones = ['Zone A', 'Zone B', 'Zone D']; // Downtown, Highway, Business
  
  for (let i = 0; i < count; i++) {
    const isPeakHour = Math.random() < 0.4; // 40% chance of peak hour
    const isHighRiskZone = Math.random() < 0.5; // 50% chance of high-risk zone
    
    let violation = violationTypes[Math.floor(Math.random() * violationTypes.length)];
    let zone = zones[Math.floor(Math.random() * zones.length)];
    let time = timeSlots[Math.floor(Math.random() * timeSlots.length)];
    
    // Bias towards certain patterns
    if (isPeakHour) {
      time = peakHours[Math.floor(Math.random() * peakHours.length)];
      violation = Math.random() < 0.6 ? violationTypes[0] : violation; // More speeding during rush
    }
    
    if (isHighRiskZone) {
      const highRiskZoneNames = zones.filter(z => highRiskZones.includes(z.zone));
      zone = highRiskZoneNames[Math.floor(Math.random() * highRiskZoneNames.length)];
    }
    
    const randomDate = new Date('2024-01-01');
    randomDate.setDate(randomDate.getDate() + Math.floor(Math.random() * 365));
    const dateStr = randomDate.toISOString().split('T')[0];
    
    const coordinates = {
      lat: zone.coordinates.lat + (Math.random() - 0.5) * 0.02,
      lng: zone.coordinates.lng + (Math.random() - 0.5) * 0.02
    };

    data.push({
      id: `V${String(i + 1).padStart(4, '0')}`,
      type: violation.type,
      location: `${zone.area} - Street ${Math.floor(Math.random() * 100) + 1}`,
      zone: zone.zone,
      time,
      date: dateStr,
      severity: violation.severity,
      fine: violation.baseFine + Math.floor(Math.random() * 150),
      coordinates
    });
  }

  return data;
}