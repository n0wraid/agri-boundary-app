const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export const fields = [
  { id: 'FIELD-104', name: 'North Wheat Plot', owner: 'A. Petrov', area: 18.42, crop: 'Winter wheat', confidence: 94, status: 'Verified', parcelId: 'RU-44-104', updated: '14 Dec 2026' },
  { id: 'FIELD-105', name: 'East Barley Plot', owner: 'M. Ivanova', area: 12.76, crop: 'Barley', confidence: 87, status: 'Review', parcelId: 'RU-44-105', updated: '13 Dec 2026' },
  { id: 'FIELD-106', name: 'Southern Corn Plot', owner: 'B. Sokolov', area: 24.15, crop: 'Corn', confidence: 79, status: 'Pending', parcelId: 'RU-44-106', updated: '12 Dec 2026' },
  { id: 'FIELD-107', name: 'West Clover Plot', owner: 'E. Kozlova', area: 9.83, crop: 'Clover', confidence: 91, status: 'Verified', parcelId: 'RU-44-107', updated: '11 Dec 2026' },
  { id: 'FIELD-108', name: 'River Meadow', owner: 'I. Smirnov', area: 16.04, crop: 'Mixed grass', confidence: 68, status: 'Review', parcelId: 'RU-44-108', updated: '10 Dec 2026' },
]

export const verifications = [
  { id: 1, fieldId: 'FIELD-105', type: 'Boundary shift', detail: 'Detected 3.2 m change on the eastern edge.', severity: 'medium', time: '24 min ago' },
  { id: 2, fieldId: 'FIELD-106', type: 'Low confidence', detail: 'Cloud cover affected the verification score.', severity: 'high', time: '1 hr ago' },
  { id: 3, fieldId: 'FIELD-108', type: 'Adjacent overlap', detail: 'Potential 0.6 ha overlap with FIELD-107.', severity: 'high', time: '3 hrs ago' },
]

export async function getFields() {
  await wait(700)
  return fields
}

export async function getVerifications() {
  await wait(500)
  return verifications
}
