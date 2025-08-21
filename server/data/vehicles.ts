import type { Vehicle } from "@shared/schema";

export const vehicleData: Vehicle[] = [
  {
    id: "evolution-carrier-6-plus",
    name: "EVolution® Carrier 6 Plus",
    brand: "EVOLUTION",
    category: "Carrier Series",
    price: 9595,
    description: "Six-passenger carrier with enhanced cargo capacity and utility features for work and recreation.",
    images: ["/attached_assets/EVOLUTIONCARRIER6PLUS_1751893115778_1753135231314.jpg"],
    specifications: {
      topSpeed: "20 mph",
      range: "30-40 miles",
      seatingCapacity: 6,
      batteryType: "Deep Cycle",
      chargingTime: "8-10 hours",
      payload: "1200 lbs"
    },
    features: ["Cargo Ready", "6-Passenger", "Utility Features", "Work Ready"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-carrier-8-plus",
    name: "EVolution® Carrier 8 Plus",
    brand: "EVOLUTION",
    category: "Carrier Series",
    price: 13995,
    description: "Eight-passenger carrier with maximum seating and cargo capacity for large group transportation.",
    images: ["/attached_assets/EVOLUTIONCARRIER8PLUS_1751893115779_1753135231314.jpg"],
    specifications: {
      topSpeed: "20 mph",
      range: "30-40 miles",
      seatingCapacity: 8,
      batteryType: "Deep Cycle",
      chargingTime: "8-10 hours",
      payload: "1400 lbs"
    },
    features: ["8-Passenger", "Maximum Capacity", "Cargo Ready", "Large Group"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-classic-2-plus",
    name: "EVolution® Classic 2 Plus",
    brand: "EVOLUTION",
    category: "Classic Series",
    price: 6695,
    description: "Compact two-passenger classic golf cart with timeless design and reliable performance.",
    images: ["/attached_assets/EVOLUTIONCLASSIC2PLUS_1751893115779_1753135231314.jpg"],
    specifications: {
      topSpeed: "19 mph",
      range: "25-35 miles",
      seatingCapacity: 2,
      batteryType: "Deep Cycle",
      chargingTime: "8-10 hours",
      payload: "400 lbs"
    },
    features: ["Classic Design", "Compact Size", "Traditional Styling", "Entry Level"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-classic-2-pro",
    name: "EVolution® Classic 2 Pro",
    brand: "EVOLUTION",
    category: "Classic Series",
    price: 6995,
    description: "Professional grade two-passenger classic with enhanced features and performance.",
    images: ["/attached_assets/EVOLUTIONCLASSIC2PRO_1751893115779_1753135231314.jpg"],
    specifications: {
      topSpeed: "19 mph",
      range: "30-40 miles",
      seatingCapacity: 2,
      batteryType: "Deep Cycle",
      chargingTime: "8-10 hours",
      payload: "450 lbs"
    },
    features: ["Classic Design", "Professional Grade", "Enhanced Features", "Premium"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-classic-4-plus",
    name: "EVolution® Classic 4 Plus",
    brand: "EVOLUTION",
    category: "Classic Series",
    price: 6995,
    description: "Four-passenger classic golf cart with traditional styling and modern reliability.",
    images: ["/attached_assets/EVOLUTIONCLASSIC4PLUS_1751893115779_1753135231314.jpg"],
    specifications: {
      topSpeed: "19 mph",
      range: "25-35 miles",
      seatingCapacity: 4,
      batteryType: "Deep Cycle",
      chargingTime: "8-10 hours",
      payload: "800 lbs"
    },
    features: ["Classic Design", "4-Passenger", "Traditional Styling", "Family Ready"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-classic-4-pro",
    name: "EVolution® Classic 4 Pro",
    brand: "EVOLUTION",
    category: "Classic Series",
    price: 6995,
    description: "Professional grade four-passenger classic with enhanced features and superior performance.",
    images: ["/attached_assets/EVOLUTIONCLASSIC4PRO_1751893115780_1753135231314.jpg"],
    specifications: {
      topSpeed: "19 mph",
      range: "30-40 miles",
      seatingCapacity: 4,
      batteryType: "Deep Cycle",
      chargingTime: "8-10 hours",
      payload: "850 lbs"
    },
    features: ["Classic Design", "Professional Grade", "4-Passenger", "Enhanced Features"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d3-standard",
    name: "EVolution® D3 Standard",
    brand: "EVOLUTION",
    category: "D3 Series",
    price: 14995,
    description: "Standard D3 electric golf cart with robust performance and modern features.",
    images: ["/attached_assets/EVOLUTIOND3STANDARD_1751893232492_1752720853702_1753146283104.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 4,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "1000 lbs"
    },
    features: ["Standard Configuration", "Robust Performance", "Modern Features", "Reliable"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d3-lifted",
    name: "EVolution® D3 Lifted",
    brand: "EVOLUTION",
    category: "D3 Series",
    price: 17995,
    description: "Lifted D3 electric golf cart with enhanced ground clearance and all-terrain capability.",
    images: ["/attached_assets/EVOLUTIOND3LIFTED_1751893232492_1752720853701_1753146283104.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 4,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "1000 lbs"
    },
    features: ["Lifted Suspension", "All-Terrain", "Enhanced Clearance", "Off-Road Ready"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-2-plus-2",
    name: "EVolution® D5 Maverick 2+2",
    brand: "EVOLUTION",
    category: "Maverick Series",
    price: 7995,
    description: "Compact 2+2 passenger Maverick with versatile seating configuration and reliable performance.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK2+2_1751893115780_1753135231312.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 4,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "800 lbs"
    },
    features: ["2+2 Configuration", "Versatile Seating", "Compact Design", "Efficient"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-2-plus-2-plus",
    name: "EVolution® D5 Maverick 2+2 Plus",
    brand: "EVOLUTION",
    category: "Maverick Series",
    price: 8995,
    description: "Enhanced 2+2 passenger Maverick with premium features and superior comfort.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK2+2PLUS_1751893115780_1753135231312.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 4,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "800 lbs"
    },
    features: ["2+2 Plus Configuration", "Premium Features", "Enhanced Comfort", "Superior Quality"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-4",
    name: "EVolution® D5 Maverick 4",
    brand: "EVOLUTION",
    category: "Maverick Series",
    price: 8995,
    description: "Four-passenger Maverick with standard features and dependable performance.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK4_1751893115780_1753135231312.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 4,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "800 lbs"
    },
    features: ["4-Passenger", "Standard Features", "Dependable", "Family Ready"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-4-plus",
    name: "EVolution® D5 Maverick 4 Plus",
    brand: "EVOLUTION",
    category: "Maverick Series",
    price: 9995,
    description: "Premium four-passenger Maverick with advanced features and superior performance.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK4PLUS_1751893115781_1753135231312.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 4,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "800 lbs"
    },
    features: ["Premium Seating", "LED Lighting", "USB Charging", "All-Terrain Tires"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-4-plus-2-plus",
    name: "EVolution® D5 Maverick 4+2 Plus",
    brand: "EVOLUTION",
    category: "Maverick Series",
    price: 11995,
    description: "Six-passenger Maverick with 4+2 configuration and premium amenities.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK4+2PLUS_1751893115780_1753135231312.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 6,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "1200 lbs"
    },
    features: ["4+2 Configuration", "6-Passenger", "Premium Amenities", "Extended Seating"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-6",
    name: "EVolution® D5 Maverick 6",
    brand: "EVOLUTION",
    category: "Maverick Series",
    price: 10995,
    description: "Six-passenger Maverick with spacious seating and reliable performance for larger groups.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK6_1751893115781_1753135350621.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 6,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "1200 lbs"
    },
    features: ["6-Passenger", "Spacious Seating", "Large Group", "Family Ready"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-6-plus",
    name: "EVolution® D5 Maverick 6 Plus",
    brand: "EVOLUTION",
    category: "Maverick Series",
    price: 11995,
    description: "Premium six-passenger Maverick with luxury amenities and extended range capability.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK6PLUS_1751893115781_1753135350622.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 6,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "1200 lbs"
    },
    features: ["Premium Seating", "Luxury Amenities", "6-Passenger", "Extended Range"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-2-plus-2",
    name: "EVolution® D5 Ranger 2+2",
    brand: "EVOLUTION",
    category: "Ranger Series",
    price: 7695,
    description: "Compact 2+2 passenger Ranger with versatile design and utility features.",
    images: ["/attached_assets/EVOLUTIOND5RANGER2+2_1751893115781_1753135350622.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 4,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "800 lbs"
    },
    features: ["2+2 Configuration", "Utility Features", "Versatile Design", "Compact"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-2-plus-2-plus",
    name: "EVolution® D5 Ranger 2+2 Plus",
    brand: "EVOLUTION",
    category: "Ranger Series",
    price: 8695,
    description: "Enhanced 2+2 passenger Ranger with premium features and superior utility.",
    images: ["/attached_assets/EVOLUTIOND5RANGER2+2PLUS_1751893115782_1753135350622.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 4,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "800 lbs"
    },
    features: ["2+2 Plus Configuration", "Premium Features", "Enhanced Utility", "Superior Quality"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-4",
    name: "EVolution® D5 Ranger 4",
    brand: "EVOLUTION",
    category: "Ranger Series",
    price: 8695,
    description: "Four-passenger Ranger with rugged design and utility-focused features.",
    images: ["/attached_assets/EVOLUTIOND5RANGER4_1751893115782_1753135350622.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 4,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "800 lbs"
    },
    features: ["4-Passenger", "Rugged Design", "Utility Focused", "Work Ready"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-4-plus",
    name: "EVolution® D5 Ranger 4 Plus",
    brand: "EVOLUTION",
    category: "Ranger Series",
    price: 9595,
    description: "Premium four-passenger Ranger with enhanced features and superior utility performance.",
    images: ["/attached_assets/EVOLUTIOND5RANGER4PLUS_1751893115782_1753135350622.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 4,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "800 lbs"
    },
    features: ["Premium Features", "Enhanced Utility", "4-Passenger", "Superior Performance"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-4-plus-2-plus",
    name: "EVolution® D5 Ranger 4+2 Plus",
    brand: "EVOLUTION",
    category: "Ranger Series",
    price: 11595,
    description: "Six-passenger Ranger with 4+2 configuration and premium utility features.",
    images: ["/attached_assets/EVOLUTIOND5RANGER4+2PLUS(9)_1751893115782_1753135350622.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 6,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "1200 lbs"
    },
    features: ["4+2 Configuration", "Premium Utility", "6-Passenger", "Extended Seating"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-6",
    name: "EVolution® D5 Ranger 6",
    brand: "EVOLUTION",
    category: "Ranger Series",
    price: 10595,
    description: "Six-passenger Ranger with spacious seating and utility-focused design for work and recreation.",
    images: ["/attached_assets/EVOLUTIOND5RANGER6_1751893159004_1753135350623.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 6,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "1200 lbs"
    },
    features: ["6-Passenger", "Utility Focused", "Spacious Seating", "Work & Recreation"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-6-plus",
    name: "EVolution® D5 Ranger 6 Plus",
    brand: "EVOLUTION",
    category: "Ranger Series",
    price: 11595,
    description: "Premium six-passenger Ranger with luxury amenities and enhanced utility performance.",
    images: ["/attached_assets/EVOLUTIOND5RANGER6PLUS_1751893159004_1753135350619.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 6,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "1200 lbs"
    },
    features: ["Premium Amenities", "Enhanced Utility", "6-Passenger", "Luxury Features"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d6-max-gt4",
    name: "EVolution® D6 Max GT4",
    brand: "EVOLUTION",
    category: "D-MAX Series",
    price: 13595,
    description: "High-performance 4-passenger GT with cutting-edge technology and sporty design.",
    images: ["/attached_assets/EVOLUTIOND6MAXGT4_1751893159004_1753135350620.jpg"],
    specifications: {
      topSpeed: "25+ mph",
      range: "40-55 miles",
      seatingCapacity: 4,
      batteryType: "High Performance Lithium",
      chargingTime: "6-8 hours",
      payload: "900 lbs"
    },
    features: ["Sport Performance", "Premium Interior", "Advanced Suspension", "Digital Dashboard"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d6-max-gt6",
    name: "EVolution® D6 Max GT6",
    brand: "EVOLUTION",
    category: "D-MAX Series",
    price: 15595,
    description: "High-performance 6-passenger GT with cutting-edge technology and luxury features.",
    images: ["/attached_assets/EVOLUTIOND6MAXGT6_1751893159004_1753135350620.jpg"],
    specifications: {
      topSpeed: "25+ mph",
      range: "40-55 miles",
      seatingCapacity: 6,
      batteryType: "High Performance Lithium",
      chargingTime: "6-8 hours",
      payload: "1200 lbs"
    },
    features: ["Sport Performance", "6-Passenger", "Luxury Features", "Advanced Technology"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d6-max-xt4",
    name: "EVolution® D6 Max XT4",
    brand: "EVOLUTION",
    category: "D-MAX Series",
    price: 15595,
    description: "Extreme terrain 4-passenger XT with enhanced off-road capabilities and rugged design.",
    images: ["/attached_assets/EVOLUTIOND6MAXXT4_1751893159005_1753135437836.jpg"],
    specifications: {
      topSpeed: "25+ mph",
      range: "40-55 miles",
      seatingCapacity: 4,
      batteryType: "High Performance Lithium",
      chargingTime: "6-8 hours",
      payload: "900 lbs"
    },
    features: ["Extreme Terrain", "Off-Road Ready", "Rugged Design", "Enhanced Suspension"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d6-max-xt6",
    name: "EVolution® D6 Max XT6",
    brand: "EVOLUTION",
    category: "D-MAX Series",
    price: 17595,
    description: "Extreme terrain 6-passenger XT with maximum off-road capability and premium features.",
    images: ["/attached_assets/EVOLUTIOND6MAXXT6_1751893159005_1753135437836.jpg"],
    specifications: {
      topSpeed: "25+ mph",
      range: "40-55 miles",
      seatingCapacity: 6,
      batteryType: "High Performance Lithium",
      chargingTime: "6-8 hours",
      payload: "1200 lbs"
    },
    features: ["Extreme Terrain", "6-Passenger", "Maximum Capability", "Premium Off-Road"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-forester-4-plus",
    name: "EVolution® Forester 4 Plus",
    brand: "EVOLUTION",
    category: "Forester Series",
    price: 6995,
    description: "Four-passenger Forester with outdoor-focused design and reliable performance.",
    images: ["/attached_assets/EVOLUTIONFORESTER4PLUS_1751893159005_1753135437836.jpg"],
    specifications: {
      topSpeed: "20 mph",
      range: "30-40 miles",
      seatingCapacity: 4,
      batteryType: "Deep Cycle",
      chargingTime: "8-10 hours",
      payload: "800 lbs"
    },
    features: ["Outdoor Focused", "4-Passenger", "Reliable Performance", "Nature Ready"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-forester-6-plus",
    name: "EVolution® Forester 6 Plus",
    brand: "EVOLUTION",
    category: "Forester Series",
    price: 9995,
    description: "Six-passenger Forester with enhanced outdoor capabilities and spacious design.",
    images: ["/attached_assets/EVOLUTIONFORESTER6PLUS_1751893159005_1753135437837.jpg"],
    specifications: {
      topSpeed: "20 mph",
      range: "30-40 miles",
      seatingCapacity: 6,
      batteryType: "Deep Cycle",
      chargingTime: "8-10 hours",
      payload: "1200 lbs"
    },
    features: ["Enhanced Outdoor", "6-Passenger", "Spacious Design", "Adventure Ready"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-turfman-1000",
    name: "EVolution® Turfman 1000",
    brand: "EVOLUTION",
    category: "Turfman Series",
    price: 9995,
    description: "Heavy-duty utility cart with 1000lb capacity for landscaping and maintenance work.",
    images: ["/attached_assets/EVOLUTIONTURFMAN1000_1751893159006_1753135437836.jpg"],
    specifications: {
      topSpeed: "15 mph",
      range: "25-35 miles",
      seatingCapacity: 2,
      batteryType: "Deep Cycle",
      chargingTime: "8-10 hours",
      payload: "1000 lbs"
    },
    features: ["1000lb Capacity", "Heavy Duty", "Utility Work", "Landscaping Ready"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-turfman-200",
    name: "EVolution® Turfman 200",
    brand: "EVOLUTION",
    category: "Turfman Series",
    price: 6795,
    description: "Compact utility cart with 200lb capacity for light maintenance and transportation.",
    images: ["/attached_assets/EVOLUTIONTURFMAN200_1751893159006_1753135437837.jpg"],
    specifications: {
      topSpeed: "15 mph",
      range: "25-35 miles",
      seatingCapacity: 2,
      batteryType: "Deep Cycle",
      chargingTime: "8-10 hours",
      payload: "200 lbs"
    },
    features: ["200lb Capacity", "Compact Design", "Light Maintenance", "Transportation"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-turfman-800",
    name: "EVolution® Turfman 800",
    brand: "EVOLUTION",
    category: "Turfman Series",
    price: 9995,
    description: "Mid-capacity utility cart with 800lb capacity for general maintenance and work applications.",
    images: ["/attached_assets/EVOLUTIONTURFMAN800_1751893159006_1753135437836.jpg"],
    specifications: {
      topSpeed: "15 mph",
      range: "25-35 miles",
      seatingCapacity: 2,
      batteryType: "Deep Cycle",
      chargingTime: "8-10 hours",
      payload: "800 lbs"
    },
    features: ["800lb Capacity", "Mid-Range", "General Maintenance", "Work Applications"],
    inStock: true,
    isNew: true
  },
  {
    id: "denago-ev-city",
    name: "DENAGO® EV CITY",
    brand: "DENAGO",
    category: "Urban Series",
    price: 15000,
    description: "Urban mobility solution with street-legal capabilities and modern design for city transportation.",
    images: ["/attached_assets/DENAGONEVCITY_1751893047472_1753135231313.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "40-50 miles",
      seatingCapacity: 4,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "900 lbs"
    },
    features: ["Street Legal", "DOT Approved", "Modern Design", "City Ready"],
    inStock: true,
    isNew: true
  },
  {
    id: "denago-ev-nomad",
    name: "DENAGO® EV NOMAD",
    brand: "DENAGO",
    category: "Adventure Series",
    price: 8495,
    description: "Adventure-ready electric vehicle with rugged design and all-terrain capabilities.",
    images: ["/attached_assets/DENAGONEVNOMAD_1751893047472_1753135231313.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 4,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "800 lbs"
    },
    features: ["Adventure Ready", "Rugged Design", "All-Terrain", "Off-Road Capable"],
    inStock: true,
    isNew: true
  },
  {
    id: "denago-ev-nomad-xl",
    name: "DENAGO® EV NOMAD XL",
    brand: "DENAGO",
    category: "Adventure Series",
    price: 8495,
    description: "Extended adventure vehicle with enhanced space and all-terrain performance.",
    images: ["/attached_assets/DENAGONEVNOMADXL_1751893047472_1753135231313.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 6,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "1200 lbs"
    },
    features: ["Extended Space", "Adventure Ready", "6-Passenger", "Enhanced Performance"],
    inStock: true,
    isNew: true
  },
  {
    id: "denago-ev-rover-xl",
    name: "DENAGO® EV ROVER XL",
    brand: "DENAGO",
    category: "Rover Series",
    price: 9995,
    description: "Extended rover with premium features and enhanced comfort for longer journeys.",
    images: ["/attached_assets/DENAGONEVROVERXL_1751893047473_1753135231313.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "40-50 miles",
      seatingCapacity: 4,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "900 lbs"
    },
    features: ["Extended Range", "Premium Features", "Enhanced Comfort", "Long Distance"],
    inStock: true,
    isNew: true
  },
  {
    id: "denago-ev-rover-xl6",
    name: "DENAGO® EV ROVER XL6",
    brand: "DENAGO",
    category: "Rover Series",
    price: 11995,
    description: "Six-passenger extended rover with maximum comfort and premium amenities.",
    images: ["/attached_assets/DENAGONEVROVERXL6_1751893047473_1753135231313.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "40-50 miles",
      seatingCapacity: 6,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "1200 lbs"
    },
    features: ["6-Passenger", "Maximum Comfort", "Premium Amenities", "Extended Range"],
    inStock: true,
    isNew: true
  },
  {
    id: "denago-ev-rover-xxl",
    name: "DENAGO® EV ROVER XXL",
    brand: "DENAGO",
    category: "Rover Series",
    price: 11995,
    description: "Extra-large rover with maximum capacity and premium features for large groups.",
    images: ["/attached_assets/DENAGONEVROVERXXL_1751893047473_1753135231313.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "40-50 miles",
      seatingCapacity: 8,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "1400 lbs"
    },
    features: ["Extra Large", "Maximum Capacity", "8-Passenger", "Premium Features"],
    inStock: true,
    isNew: true
  }
];