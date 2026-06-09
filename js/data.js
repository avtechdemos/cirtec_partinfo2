const APP_DATA = {

  today: '2026-06-09',

  materials: [
    { id: 'MAT001', name: 'Wacker Elastosil LR 4000/50 A&B', type: 'LSR', color: 'Clear', uom: 'LB', onHand: 4200, reorderPoint: 2000 },
    { id: 'MAT002', name: 'Wacker Elastosil LR 3003/40 A&B', type: 'LSR', color: 'Translucent', uom: 'LB', onHand: 1800, reorderPoint: 1500 },
    { id: 'MAT003', name: 'NuSil MED-4850', type: 'LSR', color: 'Implant Grade', uom: 'LB', onHand: 620, reorderPoint: 500 },
    { id: 'MAT004', name: 'Momentive LSR2030', type: 'LSR', color: 'White', uom: 'LB', onHand: 310, reorderPoint: 400 }
  ],

  customers: [
    {
      id: 'CUST001',
      name: 'Baxter Productos Medicos',
      shortName: 'Baxter',
      address: '123 Medical Pkwy, Juarez, MX',
      contact: 'Maria Rodriguez',
      email: 'm.rodriguez@baxter.com',
      phone: '+52-656-555-0101',
      otdPct: 96.1,
      ytdRevenue: 1243000,
      notes: [
        { id: 'N001', date: '2026-06-05', user: 'Frank S.', text: 'Customer requested expedite on S37026 line 4. Confirmed we can ship early.', status: '', replies: [] },
        { id: 'N002', date: '2026-06-02', user: 'Rebecca D.', text: 'New forecast received — volumes increasing 15% in Q3. Need to discuss capacity.', status: 'needs-response', replies: [{ date: '2026-06-03', user: 'Chris Y.', text: 'Scheduling meeting with production for Thursday.' }] }
      ],
      files: [
        { name: 'Baxter_2026_Forecast.xlsx', date: '2026-05-15', uploadedBy: 'Rebecca D.', size: '245 KB' },
        { name: 'Quality_Agreement_Rev3.pdf', date: '2026-03-10', uploadedBy: 'Frank S.', size: '1.2 MB' }
      ]
    },
    {
      id: 'CUST002',
      name: 'Medtronic Surgical Innovations',
      shortName: 'Medtronic',
      address: '710 Medtronic Pkwy, Minneapolis, MN',
      contact: 'James Chen',
      email: 'j.chen@medtronic.com',
      phone: '763-555-0202',
      otdPct: 98.3,
      ytdRevenue: 892000,
      notes: [
        { id: 'N003', date: '2026-06-07', user: 'Chris Y.', text: 'Annual price review coming up in July. Need updated cost analysis.', status: 'needs-response', replies: [] }
      ],
      files: [
        { name: 'Medtronic_Spec_Rev12.pdf', date: '2026-04-22', uploadedBy: 'Chris Y.', size: '3.4 MB' }
      ]
    },
    {
      id: 'CUST003',
      name: 'Boston Scientific Corp',
      shortName: 'Boston Sci',
      address: '300 Boston Scientific Way, Marlborough, MA',
      contact: 'Sarah Mitchell',
      email: 's.mitchell@bsci.com',
      phone: '508-555-0303',
      otdPct: 94.7,
      ytdRevenue: 678000,
      notes: [
        { id: 'N004', date: '2026-06-08', user: 'Frank S.', text: 'Part 00082105 scrap rate higher than normal last week. Investigating root cause.', status: 'needs-response', replies: [] },
        { id: 'N005', date: '2026-05-28', user: 'Rebecca D.', text: 'Customer approved new tooling for 00082103. PO expected next week.', status: '', replies: [] }
      ],
      files: []
    },
    {
      id: 'CUST004',
      name: 'Abbott Diagnostics',
      shortName: 'Abbott',
      address: '100 Abbott Park Rd, Abbott Park, IL',
      contact: 'David Park',
      email: 'd.park@abbott.com',
      phone: '224-555-0404',
      otdPct: 99.1,
      ytdRevenue: 534000,
      notes: [],
      files: [
        { name: 'Abbott_Approved_Vendors.pdf', date: '2026-01-15', uploadedBy: 'Frank S.', size: '890 KB' }
      ]
    },
    {
      id: 'CUST005',
      name: 'Stryker Instruments',
      shortName: 'Stryker',
      address: '4100 E Milham Ave, Kalamazoo, MI',
      contact: 'Jennifer Walsh',
      email: 'j.walsh@stryker.com',
      phone: '269-555-0505',
      otdPct: 91.2,
      ytdRevenue: 421000,
      notes: [
        { id: 'N006', date: '2026-06-06', user: 'Frank S.', text: 'Line down risk on 00095502. Mold 6210-1 needs emergency PM. Scheduling for tonight.', status: 'needs-response', replies: [{ date: '2026-06-06', user: 'Chris Y.', text: 'PM completed. Press back up at 11pm. Running overnight to recover.' }] },
        { id: 'N007', date: '2026-06-01', user: 'Rebecca D.', text: 'Stryker wants to dual-source 00095504. Sent quote for increased volume discount.', status: '', replies: [] }
      ],
      files: [
        { name: 'Stryker_RFQ_2026Q3.pdf', date: '2026-06-01', uploadedBy: 'Rebecca D.', size: '567 KB' }
      ]
    }
  ],

  parts: [
    // === BAXTER (CUST001) — 5 parts ===
    {
      id: 'P001', partNumber: '00074801', customerId: 'CUST001', description: 'Clearlink Connector Seal',
      customerPartNo: '201002243', productLine: '900', status: 'Active',
      currentPrice: 0.049, costPerPc: 0.026020, priceChangeDate: '2026-05-14',
      materialId: 'MAT001', materialUsage: 0.001756,
      molds: ['4337-2', '4337-3', '4337-4'],
      fgInventory: 200000, fgLocation: 'SHIP', fgDate: '2026-05-26',
      wipQty: 2519063, wipDate: '2024-09-05',
      customFields: [{ key: 'Weekly Usage', value: '2,000,000 PC' }, { key: 'Lead Time', value: '3 weeks' }],
      notes: [
        { id: 'PN001', date: '2026-06-04', user: 'Frank S.', text: 'Running extra shift Saturday to cover next week demand.', status: '', replies: [] }
      ],
      files: [{ name: 'Clearlink_Drawing_Rev8.pdf', date: '2026-02-10', uploadedBy: 'Chris Y.', size: '2.1 MB' }]
    },
    {
      id: 'P002', partNumber: '00074802', customerId: 'CUST001', description: 'IV Port Gasket',
      customerPartNo: '201002244', productLine: '900', status: 'Active',
      currentPrice: 0.035, costPerPc: 0.018500, priceChangeDate: '2025-11-01',
      materialId: 'MAT001', materialUsage: 0.001220,
      molds: ['4338-1', '4338-2'],
      fgInventory: 450000, fgLocation: 'SHIP', fgDate: '2026-06-02',
      wipQty: 0, wipDate: null,
      customFields: [{ key: 'Weekly Usage', value: '1,500,000 PC' }],
      notes: [],
      files: []
    },
    {
      id: 'P003', partNumber: '00074803', customerId: 'CUST001', description: 'Luer Lock Housing',
      customerPartNo: '201002245', productLine: '900', status: 'Active',
      currentPrice: 0.062, costPerPc: 0.033100, priceChangeDate: '2026-01-15',
      materialId: 'MAT001', materialUsage: 0.002340,
      molds: ['4339-1'],
      fgInventory: 85000, fgLocation: 'SHIP', fgDate: '2026-06-05',
      wipQty: 500000, wipDate: '2026-05-20',
      customFields: [],
      notes: [
        { id: 'PN002', date: '2026-05-30', user: 'Rebecca D.', text: 'Customer wants to increase order frequency from monthly to bi-weekly starting July.', status: 'needs-response', replies: [] }
      ],
      files: []
    },
    {
      id: 'P004', partNumber: '00074804', customerId: 'CUST001', description: 'Drainage Valve Plug',
      customerPartNo: '201002246', productLine: '900', status: 'Active',
      currentPrice: 0.028, costPerPc: 0.014800, priceChangeDate: '2025-08-20',
      materialId: 'MAT002', materialUsage: 0.000980,
      molds: ['4340-1'],
      fgInventory: 620000, fgLocation: 'SHIP', fgDate: '2026-06-01',
      wipQty: 0, wipDate: null,
      customFields: [],
      notes: [],
      files: []
    },
    {
      id: 'P005', partNumber: '00074805', customerId: 'CUST001', description: 'Catheter Tip Cap',
      customerPartNo: '201002247', productLine: '900', status: 'Active',
      currentPrice: 0.018, costPerPc: 0.009200, priceChangeDate: '2025-06-01',
      materialId: 'MAT002', materialUsage: 0.000650,
      molds: ['4341-1', '4341-2'],
      fgInventory: 1200000, fgLocation: 'SHIP', fgDate: '2026-06-03',
      wipQty: 0, wipDate: null,
      customFields: [{ key: 'Min Order Qty', value: '500,000 PC' }],
      notes: [],
      files: []
    },

    // === MEDTRONIC (CUST002) — 5 parts ===
    {
      id: 'P006', partNumber: '00081201', customerId: 'CUST002', description: 'Catheter Balloon Seal',
      customerPartNo: 'MDT-4410-A', productLine: '850', status: 'Active',
      currentPrice: 0.185, costPerPc: 0.098000, priceChangeDate: '2026-03-01',
      materialId: 'MAT003', materialUsage: 0.005200,
      molds: ['5501-1', '5501-2'],
      fgInventory: 42000, fgLocation: 'SHIP', fgDate: '2026-06-04',
      wipQty: 180000, wipDate: '2026-05-28',
      customFields: [{ key: 'Shelf Life', value: '24 months' }, { key: 'Cleanroom Req', value: 'Class 100K' }],
      notes: [],
      files: [{ name: 'MDT4410_IFU_Spec.pdf', date: '2026-03-01', uploadedBy: 'Chris Y.', size: '4.5 MB' }]
    },
    {
      id: 'P007', partNumber: '00081202', customerId: 'CUST002', description: 'Guide Wire Bumper',
      customerPartNo: 'MDT-4411-B', productLine: '850', status: 'Active',
      currentPrice: 0.092, costPerPc: 0.048500, priceChangeDate: '2026-03-01',
      materialId: 'MAT003', materialUsage: 0.003100,
      molds: ['5502-1'],
      fgInventory: 78000, fgLocation: 'SHIP', fgDate: '2026-06-02',
      wipQty: 0, wipDate: null,
      customFields: [],
      notes: [],
      files: []
    },
    {
      id: 'P008', partNumber: '00081203', customerId: 'CUST002', description: 'Introducer Sheath Valve',
      customerPartNo: 'MDT-4412-C', productLine: '850', status: 'Active',
      currentPrice: 0.245, costPerPc: 0.132000, priceChangeDate: '2025-12-01',
      materialId: 'MAT001', materialUsage: 0.006800,
      molds: ['5503-1'],
      fgInventory: 15000, fgLocation: 'SHIP', fgDate: '2026-05-30',
      wipQty: 45000, wipDate: '2026-05-25',
      customFields: [{ key: 'Critical Dimension', value: 'ID 2.1mm +/- 0.05' }],
      notes: [
        { id: 'PN003', date: '2026-06-01', user: 'Chris Y.', text: 'Dimensional audit passed. CPK at 1.82.', status: '', replies: [] }
      ],
      files: []
    },
    {
      id: 'P009', partNumber: '00081204', customerId: 'CUST002', description: 'Pacing Lead Connector',
      customerPartNo: 'MDT-4413-D', productLine: '850', status: 'Active',
      currentPrice: 0.320, costPerPc: 0.172000, priceChangeDate: '2026-01-15',
      materialId: 'MAT003', materialUsage: 0.008400,
      molds: ['5504-1'],
      fgInventory: 8200, fgLocation: 'SHIP', fgDate: '2026-06-06',
      wipQty: 22000, wipDate: '2026-06-01',
      customFields: [{ key: 'Biocompat Test', value: 'ISO 10993 Passed' }],
      notes: [],
      files: []
    },
    {
      id: 'P010', partNumber: '00081205', customerId: 'CUST002', description: 'Hemostasis Valve Body',
      customerPartNo: 'MDT-4414-E', productLine: '850', status: 'Active',
      currentPrice: 0.156, costPerPc: 0.084000, priceChangeDate: '2025-09-01',
      materialId: 'MAT001', materialUsage: 0.004500,
      molds: ['5505-1', '5505-2'],
      fgInventory: 55000, fgLocation: 'SHIP', fgDate: '2026-06-03',
      wipQty: 0, wipDate: null,
      customFields: [],
      notes: [],
      files: []
    },

    // === BOSTON SCIENTIFIC (CUST003) — 5 parts ===
    {
      id: 'P011', partNumber: '00082101', customerId: 'CUST003', description: 'Stent Delivery Seal',
      customerPartNo: 'BSC-7700-A1', productLine: '820', status: 'Active',
      currentPrice: 0.410, costPerPc: 0.225000, priceChangeDate: '2026-02-01',
      materialId: 'MAT003', materialUsage: 0.009200,
      molds: ['6100-1'],
      fgInventory: 5200, fgLocation: 'SHIP', fgDate: '2026-06-05',
      wipQty: 18000, wipDate: '2026-06-01',
      customFields: [{ key: 'Lot Traceability', value: 'Required' }],
      notes: [],
      files: []
    },
    {
      id: 'P012', partNumber: '00082102', customerId: 'CUST003', description: 'Inflation Device Plunger Seal',
      customerPartNo: 'BSC-7701-B2', productLine: '820', status: 'Active',
      currentPrice: 0.078, costPerPc: 0.041000, priceChangeDate: '2025-10-01',
      materialId: 'MAT001', materialUsage: 0.002800,
      molds: ['6101-1', '6101-2'],
      fgInventory: 125000, fgLocation: 'SHIP', fgDate: '2026-06-04',
      wipQty: 0, wipDate: null,
      customFields: [],
      notes: [],
      files: []
    },
    {
      id: 'P013', partNumber: '00082103', customerId: 'CUST003', description: 'Embolic Coil Pusher Tip',
      customerPartNo: 'BSC-7702-C3', productLine: '820', status: 'Active',
      currentPrice: 0.520, costPerPc: 0.285000, priceChangeDate: '2026-04-01',
      materialId: 'MAT004', materialUsage: 0.011500,
      molds: ['6102-1'],
      fgInventory: 3100, fgLocation: 'SHIP', fgDate: '2026-06-02',
      wipQty: 9500, wipDate: '2026-05-28',
      customFields: [{ key: 'Validation Status', value: 'IQ/OQ/PQ Complete' }],
      notes: [],
      files: [{ name: 'BSC7702_Validation_Report.pdf', date: '2026-04-15', uploadedBy: 'Chris Y.', size: '8.2 MB' }]
    },
    {
      id: 'P014', partNumber: '00082104', customerId: 'CUST003', description: 'Atherectomy Drive Shaft Seal',
      customerPartNo: 'BSC-7703-D4', productLine: '820', status: 'Active',
      currentPrice: 0.290, costPerPc: 0.158000, priceChangeDate: '2025-07-15',
      materialId: 'MAT004', materialUsage: 0.007800,
      molds: ['6103-1'],
      fgInventory: 11000, fgLocation: 'SHIP', fgDate: '2026-05-29',
      wipQty: 0, wipDate: null,
      customFields: [],
      notes: [],
      files: []
    },
    {
      id: 'P015', partNumber: '00082105', customerId: 'CUST003', description: 'EP Catheter Electrode Boot',
      customerPartNo: 'BSC-7704-E5', productLine: '820', status: 'Active',
      currentPrice: 0.135, costPerPc: 0.072000, priceChangeDate: '2026-01-01',
      materialId: 'MAT001', materialUsage: 0.003900,
      molds: ['6104-1', '6104-2'],
      fgInventory: 62000, fgLocation: 'SHIP', fgDate: '2026-06-03',
      wipQty: 85000, wipDate: '2026-05-30',
      customFields: [],
      notes: [
        { id: 'PN004', date: '2026-06-08', user: 'Frank S.', text: 'Scrap rate at 1.2% last week vs 0.4% target. Mold 6104-2 cavity 12 suspect. Blocking cavity for investigation.', status: 'needs-response', replies: [] }
      ],
      files: []
    },

    // === ABBOTT (CUST004) — 5 parts ===
    {
      id: 'P016', partNumber: '00088301', customerId: 'CUST004', description: 'Diagnostic Cartridge Gasket',
      customerPartNo: 'ABT-D100', productLine: '780', status: 'Active',
      currentPrice: 0.022, costPerPc: 0.011500, priceChangeDate: '2025-04-01',
      materialId: 'MAT001', materialUsage: 0.000890,
      molds: ['7001-1', '7001-2', '7001-3'],
      fgInventory: 3200000, fgLocation: 'SHIP', fgDate: '2026-06-05',
      wipQty: 0, wipDate: null,
      customFields: [{ key: 'Annual Volume', value: '52,000,000 PC' }],
      notes: [],
      files: []
    },
    {
      id: 'P017', partNumber: '00088302', customerId: 'CUST004', description: 'Sample Well Seal',
      customerPartNo: 'ABT-D101', productLine: '780', status: 'Active',
      currentPrice: 0.015, costPerPc: 0.007800, priceChangeDate: '2025-04-01',
      materialId: 'MAT002', materialUsage: 0.000540,
      molds: ['7002-1', '7002-2'],
      fgInventory: 4500000, fgLocation: 'SHIP', fgDate: '2026-06-04',
      wipQty: 0, wipDate: null,
      customFields: [],
      notes: [],
      files: []
    },
    {
      id: 'P018', partNumber: '00088303', customerId: 'CUST004', description: 'Reagent Port Valve',
      customerPartNo: 'ABT-D102', productLine: '780', status: 'Active',
      currentPrice: 0.042, costPerPc: 0.022100, priceChangeDate: '2025-11-01',
      materialId: 'MAT002', materialUsage: 0.001650,
      molds: ['7003-1'],
      fgInventory: 890000, fgLocation: 'SHIP', fgDate: '2026-06-02',
      wipQty: 450000, wipDate: '2026-05-28',
      customFields: [],
      notes: [],
      files: []
    },
    {
      id: 'P019', partNumber: '00088304', customerId: 'CUST004', description: 'Blood Gas Sensor Cap',
      customerPartNo: 'ABT-D103', productLine: '780', status: 'Active',
      currentPrice: 0.031, costPerPc: 0.016200, priceChangeDate: '2025-08-15',
      materialId: 'MAT001', materialUsage: 0.001100,
      molds: ['7004-1'],
      fgInventory: 1450000, fgLocation: 'SHIP', fgDate: '2026-06-01',
      wipQty: 0, wipDate: null,
      customFields: [],
      notes: [],
      files: []
    },
    {
      id: 'P020', partNumber: '00088305', customerId: 'CUST004', description: 'Microfluidic Channel Seal',
      customerPartNo: 'ABT-D104', productLine: '780', status: 'Active',
      currentPrice: 0.068, costPerPc: 0.036500, priceChangeDate: '2026-02-01',
      materialId: 'MAT004', materialUsage: 0.002200,
      molds: ['7005-1'],
      fgInventory: 340000, fgLocation: 'SHIP', fgDate: '2026-06-03',
      wipQty: 120000, wipDate: '2026-05-25',
      customFields: [],
      notes: [],
      files: []
    },

    // === STRYKER (CUST005) — 5 parts ===
    {
      id: 'P021', partNumber: '00095501', customerId: 'CUST005', description: 'Surgical Handpiece Grip',
      customerPartNo: 'STK-2200-A', productLine: '650', status: 'Active',
      currentPrice: 0.340, costPerPc: 0.185000, priceChangeDate: '2026-01-01',
      materialId: 'MAT002', materialUsage: 0.012500,
      molds: ['6200-1'],
      fgInventory: 18000, fgLocation: 'SHIP', fgDate: '2026-06-05',
      wipQty: 35000, wipDate: '2026-06-02',
      customFields: [{ key: 'Durometer', value: '50 Shore A' }],
      notes: [],
      files: []
    },
    {
      id: 'P022', partNumber: '00095502', customerId: 'CUST005', description: 'Endoscope Insertion Tube Seal',
      customerPartNo: 'STK-2201-B', productLine: '650', status: 'Active',
      currentPrice: 0.195, costPerPc: 0.105000, priceChangeDate: '2025-10-01',
      materialId: 'MAT001', materialUsage: 0.005600,
      molds: ['6210-1'],
      fgInventory: 8500, fgLocation: 'SHIP', fgDate: '2026-06-04',
      wipQty: 28000, wipDate: '2026-06-01',
      customFields: [],
      notes: [
        { id: 'PN005', date: '2026-06-06', user: 'Frank S.', text: 'Mold 6210-1 emergency PM completed. Back in production.', status: '', replies: [] }
      ],
      files: []
    },
    {
      id: 'P023', partNumber: '00095503', customerId: 'CUST005', description: 'Powered Drill Boot',
      customerPartNo: 'STK-2202-C', productLine: '650', status: 'Active',
      currentPrice: 0.480, costPerPc: 0.262000, priceChangeDate: '2026-03-15',
      materialId: 'MAT002', materialUsage: 0.018200,
      molds: ['6220-1'],
      fgInventory: 4200, fgLocation: 'SHIP', fgDate: '2026-06-02',
      wipQty: 12000, wipDate: '2026-05-30',
      customFields: [{ key: 'Color Match', value: 'Pantone 7455C' }],
      notes: [],
      files: [{ name: 'STK2202_Color_Spec.pdf', date: '2026-03-10', uploadedBy: 'Rebecca D.', size: '1.8 MB' }]
    },
    {
      id: 'P024', partNumber: '00095504', customerId: 'CUST005', description: 'Arthroscopic Shaver Seal',
      customerPartNo: 'STK-2203-D', productLine: '650', status: 'Active',
      currentPrice: 0.125, costPerPc: 0.067000, priceChangeDate: '2025-06-01',
      materialId: 'MAT001', materialUsage: 0.003400,
      molds: ['6230-1', '6230-2'],
      fgInventory: 45000, fgLocation: 'SHIP', fgDate: '2026-06-03',
      wipQty: 0, wipDate: null,
      customFields: [],
      notes: [],
      files: []
    },
    {
      id: 'P025', partNumber: '00095505', customerId: 'CUST005', description: 'Navigation Sensor Cover',
      customerPartNo: 'STK-2204-E', productLine: '650', status: 'Active',
      currentPrice: 0.088, costPerPc: 0.046500, priceChangeDate: '2025-12-01',
      materialId: 'MAT001', materialUsage: 0.002500,
      molds: ['6240-1'],
      fgInventory: 92000, fgLocation: 'SHIP', fgDate: '2026-06-01',
      wipQty: 0, wipDate: null,
      customFields: [],
      notes: [],
      files: []
    }
  ],

  molds: [
    // Baxter molds
    { id: '4337-2', partId: 'P001', fullCav: 778, openCav: 778, cyclesPerHr: 16, blockedPct: 0, cleanRemain: 74.4, pmRemain: 74.8 },
    { id: '4337-3', partId: 'P001', fullCav: 778, openCav: 778, cyclesPerHr: 16, blockedPct: 0, cleanRemain: 100.0, pmRemain: 100.0 },
    { id: '4337-4', partId: 'P001', fullCav: 778, openCav: 778, cyclesPerHr: 16, blockedPct: 0, cleanRemain: 80.9, pmRemain: 97.1 },
    { id: '4338-1', partId: 'P002', fullCav: 512, openCav: 510, cyclesPerHr: 18, blockedPct: 0.4, cleanRemain: 62.1, pmRemain: 45.3 },
    { id: '4338-2', partId: 'P002', fullCav: 512, openCav: 512, cyclesPerHr: 18, blockedPct: 0, cleanRemain: 88.5, pmRemain: 92.0 },
    { id: '4339-1', partId: 'P003', fullCav: 256, openCav: 254, cyclesPerHr: 14, blockedPct: 0.8, cleanRemain: 55.2, pmRemain: 38.6 },
    { id: '4340-1', partId: 'P004', fullCav: 640, openCav: 640, cyclesPerHr: 20, blockedPct: 0, cleanRemain: 91.0, pmRemain: 85.4 },
    { id: '4341-1', partId: 'P005', fullCav: 1024, openCav: 1020, cyclesPerHr: 22, blockedPct: 0.4, cleanRemain: 70.1, pmRemain: 68.9 },
    { id: '4341-2', partId: 'P005', fullCav: 1024, openCav: 1024, cyclesPerHr: 22, blockedPct: 0, cleanRemain: 95.0, pmRemain: 100.0 },
    // Medtronic molds
    { id: '5501-1', partId: 'P006', fullCav: 64, openCav: 64, cyclesPerHr: 12, blockedPct: 0, cleanRemain: 82.3, pmRemain: 90.1 },
    { id: '5501-2', partId: 'P006', fullCav: 64, openCav: 62, cyclesPerHr: 12, blockedPct: 3.1, cleanRemain: 44.5, pmRemain: 52.8 },
    { id: '5502-1', partId: 'P007', fullCav: 128, openCav: 128, cyclesPerHr: 14, blockedPct: 0, cleanRemain: 76.8, pmRemain: 81.2 },
    { id: '5503-1', partId: 'P008', fullCav: 32, openCav: 32, cyclesPerHr: 10, blockedPct: 0, cleanRemain: 28.4, pmRemain: 15.2 },
    { id: '5504-1', partId: 'P009', fullCav: 16, openCav: 16, cyclesPerHr: 8, blockedPct: 0, cleanRemain: 65.0, pmRemain: 71.3 },
    { id: '5505-1', partId: 'P010', fullCav: 96, openCav: 96, cyclesPerHr: 14, blockedPct: 0, cleanRemain: 90.2, pmRemain: 88.5 },
    { id: '5505-2', partId: 'P010', fullCav: 96, openCav: 94, cyclesPerHr: 14, blockedPct: 2.1, cleanRemain: 58.3, pmRemain: 42.1 },
    // Boston Sci molds
    { id: '6100-1', partId: 'P011', fullCav: 16, openCav: 16, cyclesPerHr: 8, blockedPct: 0, cleanRemain: 71.5, pmRemain: 66.8 },
    { id: '6101-1', partId: 'P012', fullCav: 256, openCav: 256, cyclesPerHr: 16, blockedPct: 0, cleanRemain: 85.0, pmRemain: 90.0 },
    { id: '6101-2', partId: 'P012', fullCav: 256, openCav: 252, cyclesPerHr: 16, blockedPct: 1.6, cleanRemain: 60.2, pmRemain: 55.8 },
    { id: '6102-1', partId: 'P013', fullCav: 8, openCav: 8, cyclesPerHr: 6, blockedPct: 0, cleanRemain: 92.0, pmRemain: 87.5 },
    { id: '6103-1', partId: 'P014', fullCav: 32, openCav: 32, cyclesPerHr: 10, blockedPct: 0, cleanRemain: 48.9, pmRemain: 35.2 },
    { id: '6104-1', partId: 'P015', fullCav: 128, openCav: 128, cyclesPerHr: 14, blockedPct: 0, cleanRemain: 79.5, pmRemain: 82.1 },
    { id: '6104-2', partId: 'P015', fullCav: 128, openCav: 127, cyclesPerHr: 14, blockedPct: 0.8, cleanRemain: 42.1, pmRemain: 9.5 },
    // Abbott molds
    { id: '7001-1', partId: 'P016', fullCav: 1024, openCav: 1024, cyclesPerHr: 24, blockedPct: 0, cleanRemain: 88.0, pmRemain: 92.5 },
    { id: '7001-2', partId: 'P016', fullCav: 1024, openCav: 1020, cyclesPerHr: 24, blockedPct: 0.4, cleanRemain: 75.3, pmRemain: 80.1 },
    { id: '7001-3', partId: 'P016', fullCav: 1024, openCav: 1024, cyclesPerHr: 24, blockedPct: 0, cleanRemain: 95.0, pmRemain: 98.0 },
    { id: '7002-1', partId: 'P017', fullCav: 1024, openCav: 1024, cyclesPerHr: 24, blockedPct: 0, cleanRemain: 82.1, pmRemain: 76.5 },
    { id: '7002-2', partId: 'P017', fullCav: 1024, openCav: 1018, cyclesPerHr: 24, blockedPct: 0.6, cleanRemain: 68.4, pmRemain: 61.2 },
    { id: '7003-1', partId: 'P018', fullCav: 512, openCav: 512, cyclesPerHr: 20, blockedPct: 0, cleanRemain: 54.8, pmRemain: 48.2 },
    { id: '7004-1', partId: 'P019', fullCav: 768, openCav: 768, cyclesPerHr: 22, blockedPct: 0, cleanRemain: 91.5, pmRemain: 95.0 },
    { id: '7005-1', partId: 'P020', fullCav: 256, openCav: 256, cyclesPerHr: 16, blockedPct: 0, cleanRemain: 73.8, pmRemain: 69.4 },
    // Stryker molds
    { id: '6200-1', partId: 'P021', fullCav: 32, openCav: 32, cyclesPerHr: 10, blockedPct: 0, cleanRemain: 85.2, pmRemain: 78.9 },
    { id: '6210-1', partId: 'P022', fullCav: 64, openCav: 64, cyclesPerHr: 12, blockedPct: 0, cleanRemain: 95.0, pmRemain: 95.0 },
    { id: '6220-1', partId: 'P023', fullCav: 16, openCav: 16, cyclesPerHr: 8, blockedPct: 0, cleanRemain: 62.4, pmRemain: 55.1 },
    { id: '6230-1', partId: 'P024', fullCav: 128, openCav: 128, cyclesPerHr: 14, blockedPct: 0, cleanRemain: 80.0, pmRemain: 84.3 },
    { id: '6230-2', partId: 'P024', fullCav: 128, openCav: 126, cyclesPerHr: 14, blockedPct: 1.6, cleanRemain: 45.5, pmRemain: 38.7 },
    { id: '6240-1', partId: 'P025', fullCav: 192, openCav: 192, cyclesPerHr: 16, blockedPct: 0, cleanRemain: 88.9, pmRemain: 91.0 }
  ],

  openOrders: [
    // Baxter P001
    { id: 'O001', partId: 'P001', order: 'S37026', line: 3, po: '6941633', dueDate: '2026-05-28', orderQty: 2000000, shippedQty: 1000000, openQty: 1000000, pricePerPc: 0.049 },
    { id: 'O002', partId: 'P001', order: 'S37026', line: 4, po: '6941633', dueDate: '2026-06-04', orderQty: 2000000, shippedQty: 0, openQty: 2000000, pricePerPc: 0.049 },
    { id: 'O003', partId: 'P001', order: 'S37026', line: 5, po: '6941633', dueDate: '2026-06-11', orderQty: 2000000, shippedQty: 0, openQty: 2000000, pricePerPc: 0.049 },
    { id: 'O004', partId: 'P001', order: 'S37026', line: 6, po: '6941633', dueDate: '2026-06-18', orderQty: 2000000, shippedQty: 0, openQty: 2000000, pricePerPc: 0.049 },
    { id: 'O005', partId: 'P001', order: 'S37026', line: 7, po: '6941633', dueDate: '2026-06-25', orderQty: 2000000, shippedQty: 0, openQty: 2000000, pricePerPc: 0.049 },
    // Baxter P002
    { id: 'O006', partId: 'P002', order: 'S37100', line: 1, po: '6955100', dueDate: '2026-06-11', orderQty: 1500000, shippedQty: 0, openQty: 1500000, pricePerPc: 0.035 },
    { id: 'O007', partId: 'P002', order: 'S37100', line: 2, po: '6955100', dueDate: '2026-06-25', orderQty: 1500000, shippedQty: 0, openQty: 1500000, pricePerPc: 0.035 },
    { id: 'O008', partId: 'P002', order: 'S37100', line: 3, po: '6955100', dueDate: '2026-07-09', orderQty: 1500000, shippedQty: 0, openQty: 1500000, pricePerPc: 0.035 },
    // Baxter P003
    { id: 'O009', partId: 'P003', order: 'S37150', line: 1, po: '6960200', dueDate: '2026-06-04', orderQty: 500000, shippedQty: 0, openQty: 500000, pricePerPc: 0.062 },
    { id: 'O010', partId: 'P003', order: 'S37150', line: 2, po: '6960200', dueDate: '2026-06-18', orderQty: 500000, shippedQty: 0, openQty: 500000, pricePerPc: 0.062 },
    // Baxter P004
    { id: 'O011', partId: 'P004', order: 'S37200', line: 1, po: '6965300', dueDate: '2026-06-18', orderQty: 2000000, shippedQty: 0, openQty: 2000000, pricePerPc: 0.028 },
    { id: 'O012', partId: 'P004', order: 'S37200', line: 2, po: '6965300', dueDate: '2026-07-02', orderQty: 2000000, shippedQty: 0, openQty: 2000000, pricePerPc: 0.028 },
    // Baxter P005
    { id: 'O013', partId: 'P005', order: 'S37250', line: 1, po: '6970400', dueDate: '2026-06-11', orderQty: 3000000, shippedQty: 500000, openQty: 2500000, pricePerPc: 0.018 },
    { id: 'O014', partId: 'P005', order: 'S37250', line: 2, po: '6970400', dueDate: '2026-07-09', orderQty: 3000000, shippedQty: 0, openQty: 3000000, pricePerPc: 0.018 },
    // Medtronic P006
    { id: 'O015', partId: 'P006', order: 'S38001', line: 1, po: 'MDT-PO-4410', dueDate: '2026-06-11', orderQty: 50000, shippedQty: 0, openQty: 50000, pricePerPc: 0.185 },
    { id: 'O016', partId: 'P006', order: 'S38001', line: 2, po: 'MDT-PO-4410', dueDate: '2026-07-02', orderQty: 50000, shippedQty: 0, openQty: 50000, pricePerPc: 0.185 },
    // Medtronic P007
    { id: 'O017', partId: 'P007', order: 'S38010', line: 1, po: 'MDT-PO-4411', dueDate: '2026-06-18', orderQty: 80000, shippedQty: 0, openQty: 80000, pricePerPc: 0.092 },
    { id: 'O018', partId: 'P007', order: 'S38010', line: 2, po: 'MDT-PO-4411', dueDate: '2026-07-16', orderQty: 80000, shippedQty: 0, openQty: 80000, pricePerPc: 0.092 },
    // Medtronic P008
    { id: 'O019', partId: 'P008', order: 'S38020', line: 1, po: 'MDT-PO-4412', dueDate: '2026-06-04', orderQty: 20000, shippedQty: 5000, openQty: 15000, pricePerPc: 0.245 },
    { id: 'O020', partId: 'P008', order: 'S38020', line: 2, po: 'MDT-PO-4412', dueDate: '2026-06-25', orderQty: 20000, shippedQty: 0, openQty: 20000, pricePerPc: 0.245 },
    { id: 'O021', partId: 'P008', order: 'S38020', line: 3, po: 'MDT-PO-4412', dueDate: '2026-07-16', orderQty: 20000, shippedQty: 0, openQty: 20000, pricePerPc: 0.245 },
    // Medtronic P009
    { id: 'O022', partId: 'P009', order: 'S38030', line: 1, po: 'MDT-PO-4413', dueDate: '2026-06-18', orderQty: 10000, shippedQty: 0, openQty: 10000, pricePerPc: 0.320 },
    { id: 'O023', partId: 'P009', order: 'S38030', line: 2, po: 'MDT-PO-4413', dueDate: '2026-07-23', orderQty: 10000, shippedQty: 0, openQty: 10000, pricePerPc: 0.320 },
    // Medtronic P010
    { id: 'O024', partId: 'P010', order: 'S38040', line: 1, po: 'MDT-PO-4414', dueDate: '2026-06-11', orderQty: 60000, shippedQty: 0, openQty: 60000, pricePerPc: 0.156 },
    { id: 'O025', partId: 'P010', order: 'S38040', line: 2, po: 'MDT-PO-4414', dueDate: '2026-07-09', orderQty: 60000, shippedQty: 0, openQty: 60000, pricePerPc: 0.156 },
    // Boston Sci P011
    { id: 'O026', partId: 'P011', order: 'S38501', line: 1, po: 'BSC-PO-7700', dueDate: '2026-06-18', orderQty: 8000, shippedQty: 0, openQty: 8000, pricePerPc: 0.410 },
    { id: 'O027', partId: 'P011', order: 'S38501', line: 2, po: 'BSC-PO-7700', dueDate: '2026-07-16', orderQty: 8000, shippedQty: 0, openQty: 8000, pricePerPc: 0.410 },
    // Boston Sci P012
    { id: 'O028', partId: 'P012', order: 'S38510', line: 1, po: 'BSC-PO-7701', dueDate: '2026-06-04', orderQty: 150000, shippedQty: 50000, openQty: 100000, pricePerPc: 0.078 },
    { id: 'O029', partId: 'P012', order: 'S38510', line: 2, po: 'BSC-PO-7701', dueDate: '2026-06-25', orderQty: 150000, shippedQty: 0, openQty: 150000, pricePerPc: 0.078 },
    { id: 'O030', partId: 'P012', order: 'S38510', line: 3, po: 'BSC-PO-7701', dueDate: '2026-07-16', orderQty: 150000, shippedQty: 0, openQty: 150000, pricePerPc: 0.078 },
    // Boston Sci P013
    { id: 'O031', partId: 'P013', order: 'S38520', line: 1, po: 'BSC-PO-7702', dueDate: '2026-06-11', orderQty: 5000, shippedQty: 0, openQty: 5000, pricePerPc: 0.520 },
    { id: 'O032', partId: 'P013', order: 'S38520', line: 2, po: 'BSC-PO-7702', dueDate: '2026-07-09', orderQty: 5000, shippedQty: 0, openQty: 5000, pricePerPc: 0.520 },
    // Boston Sci P014
    { id: 'O033', partId: 'P014', order: 'S38530', line: 1, po: 'BSC-PO-7703', dueDate: '2026-05-28', orderQty: 15000, shippedQty: 8000, openQty: 7000, pricePerPc: 0.290 },
    { id: 'O034', partId: 'P014', order: 'S38530', line: 2, po: 'BSC-PO-7703', dueDate: '2026-06-25', orderQty: 15000, shippedQty: 0, openQty: 15000, pricePerPc: 0.290 },
    // Boston Sci P015
    { id: 'O035', partId: 'P015', order: 'S38540', line: 1, po: 'BSC-PO-7704', dueDate: '2026-06-11', orderQty: 80000, shippedQty: 0, openQty: 80000, pricePerPc: 0.135 },
    { id: 'O036', partId: 'P015', order: 'S38540', line: 2, po: 'BSC-PO-7704', dueDate: '2026-07-02', orderQty: 80000, shippedQty: 0, openQty: 80000, pricePerPc: 0.135 },
    // Abbott P016
    { id: 'O037', partId: 'P016', order: 'S39001', line: 1, po: 'ABT-PO-D100', dueDate: '2026-06-11', orderQty: 5000000, shippedQty: 0, openQty: 5000000, pricePerPc: 0.022 },
    { id: 'O038', partId: 'P016', order: 'S39001', line: 2, po: 'ABT-PO-D100', dueDate: '2026-06-25', orderQty: 5000000, shippedQty: 0, openQty: 5000000, pricePerPc: 0.022 },
    { id: 'O039', partId: 'P016', order: 'S39001', line: 3, po: 'ABT-PO-D100', dueDate: '2026-07-09', orderQty: 5000000, shippedQty: 0, openQty: 5000000, pricePerPc: 0.022 },
    // Abbott P017
    { id: 'O040', partId: 'P017', order: 'S39010', line: 1, po: 'ABT-PO-D101', dueDate: '2026-06-18', orderQty: 4000000, shippedQty: 0, openQty: 4000000, pricePerPc: 0.015 },
    { id: 'O041', partId: 'P017', order: 'S39010', line: 2, po: 'ABT-PO-D101', dueDate: '2026-07-02', orderQty: 4000000, shippedQty: 0, openQty: 4000000, pricePerPc: 0.015 },
    // Abbott P018
    { id: 'O042', partId: 'P018', order: 'S39020', line: 1, po: 'ABT-PO-D102', dueDate: '2026-06-04', orderQty: 1000000, shippedQty: 400000, openQty: 600000, pricePerPc: 0.042 },
    { id: 'O043', partId: 'P018', order: 'S39020', line: 2, po: 'ABT-PO-D102', dueDate: '2026-06-25', orderQty: 1000000, shippedQty: 0, openQty: 1000000, pricePerPc: 0.042 },
    // Abbott P019
    { id: 'O044', partId: 'P019', order: 'S39030', line: 1, po: 'ABT-PO-D103', dueDate: '2026-06-18', orderQty: 2000000, shippedQty: 0, openQty: 2000000, pricePerPc: 0.031 },
    { id: 'O045', partId: 'P019', order: 'S39030', line: 2, po: 'ABT-PO-D103', dueDate: '2026-07-09', orderQty: 2000000, shippedQty: 0, openQty: 2000000, pricePerPc: 0.031 },
    // Abbott P020
    { id: 'O046', partId: 'P020', order: 'S39040', line: 1, po: 'ABT-PO-D104', dueDate: '2026-06-11', orderQty: 200000, shippedQty: 0, openQty: 200000, pricePerPc: 0.068 },
    { id: 'O047', partId: 'P020', order: 'S39040', line: 2, po: 'ABT-PO-D104', dueDate: '2026-07-02', orderQty: 200000, shippedQty: 0, openQty: 200000, pricePerPc: 0.068 },
    // Stryker P021
    { id: 'O048', partId: 'P021', order: 'S39501', line: 1, po: 'STK-PO-2200', dueDate: '2026-06-04', orderQty: 15000, shippedQty: 0, openQty: 15000, pricePerPc: 0.340 },
    { id: 'O049', partId: 'P021', order: 'S39501', line: 2, po: 'STK-PO-2200', dueDate: '2026-06-25', orderQty: 15000, shippedQty: 0, openQty: 15000, pricePerPc: 0.340 },
    { id: 'O050', partId: 'P021', order: 'S39501', line: 3, po: 'STK-PO-2200', dueDate: '2026-07-16', orderQty: 15000, shippedQty: 0, openQty: 15000, pricePerPc: 0.340 },
    // Stryker P022
    { id: 'O051', partId: 'P022', order: 'S39510', line: 1, po: 'STK-PO-2201', dueDate: '2026-06-11', orderQty: 25000, shippedQty: 0, openQty: 25000, pricePerPc: 0.195 },
    { id: 'O052', partId: 'P022', order: 'S39510', line: 2, po: 'STK-PO-2201', dueDate: '2026-07-02', orderQty: 25000, shippedQty: 0, openQty: 25000, pricePerPc: 0.195 },
    // Stryker P023
    { id: 'O053', partId: 'P023', order: 'S39520', line: 1, po: 'STK-PO-2202', dueDate: '2026-06-18', orderQty: 8000, shippedQty: 0, openQty: 8000, pricePerPc: 0.480 },
    { id: 'O054', partId: 'P023', order: 'S39520', line: 2, po: 'STK-PO-2202', dueDate: '2026-07-16', orderQty: 8000, shippedQty: 0, openQty: 8000, pricePerPc: 0.480 },
    // Stryker P024
    { id: 'O055', partId: 'P024', order: 'S39530', line: 1, po: 'STK-PO-2203', dueDate: '2026-05-28', orderQty: 40000, shippedQty: 20000, openQty: 20000, pricePerPc: 0.125 },
    { id: 'O056', partId: 'P024', order: 'S39530', line: 2, po: 'STK-PO-2203', dueDate: '2026-06-18', orderQty: 40000, shippedQty: 0, openQty: 40000, pricePerPc: 0.125 },
    { id: 'O057', partId: 'P024', order: 'S39530', line: 3, po: 'STK-PO-2203', dueDate: '2026-07-09', orderQty: 40000, shippedQty: 0, openQty: 40000, pricePerPc: 0.125 },
    // Stryker P025
    { id: 'O058', partId: 'P025', order: 'S39540', line: 1, po: 'STK-PO-2204', dueDate: '2026-06-11', orderQty: 50000, shippedQty: 0, openQty: 50000, pricePerPc: 0.088 },
    { id: 'O059', partId: 'P025', order: 'S39540', line: 2, po: 'STK-PO-2204', dueDate: '2026-07-02', orderQty: 50000, shippedQty: 0, openQty: 50000, pricePerPc: 0.088 }
  ],

  shipments: [
    // Baxter P001
    { partId: 'P001', date: '2026-05-27', shipId: '74868', qty: 1000000, revenue: 49000, cost: 26020 },
    { partId: 'P001', date: '2026-05-21', shipId: '74844', qty: 2000000, revenue: 98000, cost: 52040 },
    { partId: 'P001', date: '2026-05-14', shipId: '74783', qty: 2000000, revenue: 98000, cost: 52040 },
    { partId: 'P001', date: '2026-05-07', shipId: '74693', qty: 2000000, revenue: 98000, cost: 52040 },
    { partId: 'P001', date: '2026-04-30', shipId: '74640', qty: 2000000, revenue: 98000, cost: 52040 },
    { partId: 'P001', date: '2026-04-23', shipId: '74580', qty: 2000000, revenue: 67120, cost: 52040 },
    { partId: 'P001', date: '2026-04-16', shipId: '74520', qty: 2000000, revenue: 67120, cost: 52040 },
    { partId: 'P001', date: '2026-04-09', shipId: '74460', qty: 2000000, revenue: 67120, cost: 52040 },
    // Baxter P002
    { partId: 'P002', date: '2026-06-04', shipId: '74910', qty: 1500000, revenue: 52500, cost: 27750 },
    { partId: 'P002', date: '2026-05-21', shipId: '74850', qty: 1500000, revenue: 52500, cost: 27750 },
    { partId: 'P002', date: '2026-05-07', shipId: '74700', qty: 1500000, revenue: 52500, cost: 27750 },
    { partId: 'P002', date: '2026-04-23', shipId: '74585', qty: 1500000, revenue: 52500, cost: 27750 },
    // Baxter P003
    { partId: 'P003', date: '2026-05-28', shipId: '74870', qty: 500000, revenue: 31000, cost: 16550 },
    { partId: 'P003', date: '2026-05-14', shipId: '74785', qty: 500000, revenue: 31000, cost: 16550 },
    { partId: 'P003', date: '2026-04-30', shipId: '74642', qty: 500000, revenue: 31000, cost: 16550 },
    // Baxter P004
    { partId: 'P004', date: '2026-06-02', shipId: '74900', qty: 2000000, revenue: 56000, cost: 29600 },
    { partId: 'P004', date: '2026-05-19', shipId: '74840', qty: 2000000, revenue: 56000, cost: 29600 },
    { partId: 'P004', date: '2026-05-05', shipId: '74690', qty: 2000000, revenue: 56000, cost: 29600 },
    // Baxter P005
    { partId: 'P005', date: '2026-06-03', shipId: '74905', qty: 3000000, revenue: 54000, cost: 27600 },
    { partId: 'P005', date: '2026-05-20', shipId: '74842', qty: 3000000, revenue: 54000, cost: 27600 },
    { partId: 'P005', date: '2026-05-06', shipId: '74692', qty: 3000000, revenue: 54000, cost: 27600 },
    // Medtronic P006
    { partId: 'P006', date: '2026-05-28', shipId: '74872', qty: 50000, revenue: 9250, cost: 4900 },
    { partId: 'P006', date: '2026-05-14', shipId: '74787', qty: 50000, revenue: 9250, cost: 4900 },
    { partId: 'P006', date: '2026-04-30', shipId: '74644', qty: 50000, revenue: 9250, cost: 4900 },
    // Medtronic P007
    { partId: 'P007', date: '2026-06-04', shipId: '74912', qty: 80000, revenue: 7360, cost: 3880 },
    { partId: 'P007', date: '2026-05-21', shipId: '74852', qty: 80000, revenue: 7360, cost: 3880 },
    // Medtronic P008
    { partId: 'P008', date: '2026-06-02', shipId: '74902', qty: 20000, revenue: 4900, cost: 2640 },
    { partId: 'P008', date: '2026-05-19', shipId: '74838', qty: 20000, revenue: 4900, cost: 2640 },
    // Medtronic P009
    { partId: 'P009', date: '2026-05-28', shipId: '74874', qty: 10000, revenue: 3200, cost: 1720 },
    { partId: 'P009', date: '2026-05-14', shipId: '74789', qty: 10000, revenue: 3200, cost: 1720 },
    // Medtronic P010
    { partId: 'P010', date: '2026-06-04', shipId: '74914', qty: 60000, revenue: 9360, cost: 5040 },
    { partId: 'P010', date: '2026-05-21', shipId: '74854', qty: 60000, revenue: 9360, cost: 5040 },
    // Boston Sci P011
    { partId: 'P011', date: '2026-05-28', shipId: '74876', qty: 8000, revenue: 3280, cost: 1800 },
    { partId: 'P011', date: '2026-05-14', shipId: '74791', qty: 8000, revenue: 3280, cost: 1800 },
    // Boston Sci P012
    { partId: 'P012', date: '2026-06-02', shipId: '74904', qty: 150000, revenue: 11700, cost: 6150 },
    { partId: 'P012', date: '2026-05-19', shipId: '74836', qty: 150000, revenue: 11700, cost: 6150 },
    // Boston Sci P013
    { partId: 'P013', date: '2026-05-28', shipId: '74878', qty: 5000, revenue: 2600, cost: 1425 },
    { partId: 'P013', date: '2026-05-14', shipId: '74793', qty: 5000, revenue: 2600, cost: 1425 },
    // Boston Sci P014
    { partId: 'P014', date: '2026-05-21', shipId: '74856', qty: 15000, revenue: 4350, cost: 2370 },
    { partId: 'P014', date: '2026-05-07', shipId: '74702', qty: 15000, revenue: 4350, cost: 2370 },
    // Boston Sci P015
    { partId: 'P015', date: '2026-06-04', shipId: '74916', qty: 80000, revenue: 10800, cost: 5760 },
    { partId: 'P015', date: '2026-05-21', shipId: '74858', qty: 80000, revenue: 10800, cost: 5760 },
    // Abbott P016
    { partId: 'P016', date: '2026-06-04', shipId: '74918', qty: 5000000, revenue: 110000, cost: 57500 },
    { partId: 'P016', date: '2026-05-21', shipId: '74860', qty: 5000000, revenue: 110000, cost: 57500 },
    { partId: 'P016', date: '2026-05-07', shipId: '74704', qty: 5000000, revenue: 110000, cost: 57500 },
    // Abbott P017
    { partId: 'P017', date: '2026-06-02', shipId: '74906', qty: 4000000, revenue: 60000, cost: 31200 },
    { partId: 'P017', date: '2026-05-19', shipId: '74834', qty: 4000000, revenue: 60000, cost: 31200 },
    // Abbott P018
    { partId: 'P018', date: '2026-05-28', shipId: '74880', qty: 1000000, revenue: 42000, cost: 22100 },
    { partId: 'P018', date: '2026-05-14', shipId: '74795', qty: 1000000, revenue: 42000, cost: 22100 },
    // Abbott P019
    { partId: 'P019', date: '2026-06-04', shipId: '74920', qty: 2000000, revenue: 62000, cost: 32400 },
    { partId: 'P019', date: '2026-05-21', shipId: '74862', qty: 2000000, revenue: 62000, cost: 32400 },
    // Abbott P020
    { partId: 'P020', date: '2026-05-28', shipId: '74882', qty: 200000, revenue: 13600, cost: 7300 },
    { partId: 'P020', date: '2026-05-14', shipId: '74797', qty: 200000, revenue: 13600, cost: 7300 },
    // Stryker P021
    { partId: 'P021', date: '2026-05-28', shipId: '74884', qty: 15000, revenue: 5100, cost: 2775 },
    { partId: 'P021', date: '2026-05-14', shipId: '74799', qty: 15000, revenue: 5100, cost: 2775 },
    // Stryker P022
    { partId: 'P022', date: '2026-06-02', shipId: '74908', qty: 25000, revenue: 4875, cost: 2625 },
    { partId: 'P022', date: '2026-05-19', shipId: '74832', qty: 25000, revenue: 4875, cost: 2625 },
    // Stryker P023
    { partId: 'P023', date: '2026-05-28', shipId: '74886', qty: 8000, revenue: 3840, cost: 2096 },
    { partId: 'P023', date: '2026-05-14', shipId: '74801', qty: 8000, revenue: 3840, cost: 2096 },
    // Stryker P024
    { partId: 'P024', date: '2026-06-04', shipId: '74922', qty: 40000, revenue: 5000, cost: 2680 },
    { partId: 'P024', date: '2026-05-21', shipId: '74864', qty: 40000, revenue: 5000, cost: 2680 },
    // Stryker P025
    { partId: 'P025', date: '2026-05-28', shipId: '74888', qty: 50000, revenue: 4400, cost: 2325 },
    { partId: 'P025', date: '2026-05-14', shipId: '74803', qty: 50000, revenue: 4400, cost: 2325 }
  ],

  bom: [
    // P001
    { partId: 'P001', level: 0, child: '00074801', type: 'FG', desc: 'Clearlink Connector Seal', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P001', level: 1, child: '00074801w', type: 'WIP', desc: 'Clearlink WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P001', level: 2, child: 'MAT001', type: 'Material', desc: 'Wacker Elastosil LR 4000/50 A&B', uom: 'LB', qtyPer: 0.001756 },
    // P002
    { partId: 'P002', level: 0, child: '00074802', type: 'FG', desc: 'IV Port Gasket', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P002', level: 1, child: '00074802w', type: 'WIP', desc: 'IV Port Gasket WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P002', level: 2, child: 'MAT001', type: 'Material', desc: 'Wacker Elastosil LR 4000/50 A&B', uom: 'LB', qtyPer: 0.001220 },
    // P003
    { partId: 'P003', level: 0, child: '00074803', type: 'FG', desc: 'Luer Lock Housing', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P003', level: 1, child: '00074803w', type: 'WIP', desc: 'Luer Lock Housing WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P003', level: 2, child: 'MAT001', type: 'Material', desc: 'Wacker Elastosil LR 4000/50 A&B', uom: 'LB', qtyPer: 0.002340 },
    // P004
    { partId: 'P004', level: 0, child: '00074804', type: 'FG', desc: 'Drainage Valve Plug', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P004', level: 1, child: '00074804w', type: 'WIP', desc: 'Drainage Valve Plug WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P004', level: 2, child: 'MAT002', type: 'Material', desc: 'Wacker Elastosil LR 3003/40 A&B', uom: 'LB', qtyPer: 0.000980 },
    // P005
    { partId: 'P005', level: 0, child: '00074805', type: 'FG', desc: 'Catheter Tip Cap', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P005', level: 1, child: '00074805w', type: 'WIP', desc: 'Catheter Tip Cap WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P005', level: 2, child: 'MAT002', type: 'Material', desc: 'Wacker Elastosil LR 3003/40 A&B', uom: 'LB', qtyPer: 0.000650 },
    // P006-P010 (Medtronic)
    { partId: 'P006', level: 0, child: '00081201', type: 'FG', desc: 'Catheter Balloon Seal', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P006', level: 1, child: '00081201w', type: 'WIP', desc: 'Catheter Balloon Seal WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P006', level: 2, child: 'MAT003', type: 'Material', desc: 'NuSil MED-4850', uom: 'LB', qtyPer: 0.005200 },
    { partId: 'P007', level: 0, child: '00081202', type: 'FG', desc: 'Guide Wire Bumper', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P007', level: 1, child: '00081202w', type: 'WIP', desc: 'Guide Wire Bumper WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P007', level: 2, child: 'MAT003', type: 'Material', desc: 'NuSil MED-4850', uom: 'LB', qtyPer: 0.003100 },
    { partId: 'P008', level: 0, child: '00081203', type: 'FG', desc: 'Introducer Sheath Valve', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P008', level: 1, child: '00081203w', type: 'WIP', desc: 'Introducer Sheath Valve WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P008', level: 2, child: 'MAT001', type: 'Material', desc: 'Wacker Elastosil LR 4000/50 A&B', uom: 'LB', qtyPer: 0.006800 },
    { partId: 'P009', level: 0, child: '00081204', type: 'FG', desc: 'Pacing Lead Connector', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P009', level: 1, child: '00081204w', type: 'WIP', desc: 'Pacing Lead Connector WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P009', level: 2, child: 'MAT003', type: 'Material', desc: 'NuSil MED-4850', uom: 'LB', qtyPer: 0.008400 },
    { partId: 'P010', level: 0, child: '00081205', type: 'FG', desc: 'Hemostasis Valve Body', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P010', level: 1, child: '00081205w', type: 'WIP', desc: 'Hemostasis Valve Body WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P010', level: 2, child: 'MAT001', type: 'Material', desc: 'Wacker Elastosil LR 4000/50 A&B', uom: 'LB', qtyPer: 0.004500 },
    // P011-P015 (Boston Sci)
    { partId: 'P011', level: 0, child: '00082101', type: 'FG', desc: 'Stent Delivery Seal', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P011', level: 1, child: '00082101w', type: 'WIP', desc: 'Stent Delivery Seal WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P011', level: 2, child: 'MAT003', type: 'Material', desc: 'NuSil MED-4850', uom: 'LB', qtyPer: 0.009200 },
    { partId: 'P012', level: 0, child: '00082102', type: 'FG', desc: 'Inflation Device Plunger Seal', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P012', level: 1, child: '00082102w', type: 'WIP', desc: 'Inflation Device Plunger Seal WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P012', level: 2, child: 'MAT001', type: 'Material', desc: 'Wacker Elastosil LR 4000/50 A&B', uom: 'LB', qtyPer: 0.002800 },
    { partId: 'P013', level: 0, child: '00082103', type: 'FG', desc: 'Embolic Coil Pusher Tip', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P013', level: 1, child: '00082103w', type: 'WIP', desc: 'Embolic Coil Pusher Tip WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P013', level: 2, child: 'MAT004', type: 'Material', desc: 'Momentive LSR2030', uom: 'LB', qtyPer: 0.011500 },
    { partId: 'P014', level: 0, child: '00082104', type: 'FG', desc: 'Atherectomy Drive Shaft Seal', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P014', level: 1, child: '00082104w', type: 'WIP', desc: 'Atherectomy Drive Shaft Seal WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P014', level: 2, child: 'MAT004', type: 'Material', desc: 'Momentive LSR2030', uom: 'LB', qtyPer: 0.007800 },
    { partId: 'P015', level: 0, child: '00082105', type: 'FG', desc: 'EP Catheter Electrode Boot', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P015', level: 1, child: '00082105w', type: 'WIP', desc: 'EP Catheter Electrode Boot WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P015', level: 2, child: 'MAT001', type: 'Material', desc: 'Wacker Elastosil LR 4000/50 A&B', uom: 'LB', qtyPer: 0.003900 },
    // P016-P020 (Abbott)
    { partId: 'P016', level: 0, child: '00088301', type: 'FG', desc: 'Diagnostic Cartridge Gasket', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P016', level: 1, child: '00088301w', type: 'WIP', desc: 'Diagnostic Cartridge Gasket WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P016', level: 2, child: 'MAT001', type: 'Material', desc: 'Wacker Elastosil LR 4000/50 A&B', uom: 'LB', qtyPer: 0.000890 },
    { partId: 'P017', level: 0, child: '00088302', type: 'FG', desc: 'Sample Well Seal', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P017', level: 1, child: '00088302w', type: 'WIP', desc: 'Sample Well Seal WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P017', level: 2, child: 'MAT002', type: 'Material', desc: 'Wacker Elastosil LR 3003/40 A&B', uom: 'LB', qtyPer: 0.000540 },
    { partId: 'P018', level: 0, child: '00088303', type: 'FG', desc: 'Reagent Port Valve', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P018', level: 1, child: '00088303w', type: 'WIP', desc: 'Reagent Port Valve WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P018', level: 2, child: 'MAT002', type: 'Material', desc: 'Wacker Elastosil LR 3003/40 A&B', uom: 'LB', qtyPer: 0.001650 },
    { partId: 'P019', level: 0, child: '00088304', type: 'FG', desc: 'Blood Gas Sensor Cap', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P019', level: 1, child: '00088304w', type: 'WIP', desc: 'Blood Gas Sensor Cap WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P019', level: 2, child: 'MAT001', type: 'Material', desc: 'Wacker Elastosil LR 4000/50 A&B', uom: 'LB', qtyPer: 0.001100 },
    { partId: 'P020', level: 0, child: '00088305', type: 'FG', desc: 'Microfluidic Channel Seal', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P020', level: 1, child: '00088305w', type: 'WIP', desc: 'Microfluidic Channel Seal WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P020', level: 2, child: 'MAT004', type: 'Material', desc: 'Momentive LSR2030', uom: 'LB', qtyPer: 0.002200 },
    // P021-P025 (Stryker)
    { partId: 'P021', level: 0, child: '00095501', type: 'FG', desc: 'Surgical Handpiece Grip', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P021', level: 1, child: '00095501w', type: 'WIP', desc: 'Surgical Handpiece Grip WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P021', level: 2, child: 'MAT002', type: 'Material', desc: 'Wacker Elastosil LR 3003/40 A&B', uom: 'LB', qtyPer: 0.012500 },
    { partId: 'P022', level: 0, child: '00095502', type: 'FG', desc: 'Endoscope Insertion Tube Seal', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P022', level: 1, child: '00095502w', type: 'WIP', desc: 'Endoscope Insertion Tube Seal WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P022', level: 2, child: 'MAT001', type: 'Material', desc: 'Wacker Elastosil LR 4000/50 A&B', uom: 'LB', qtyPer: 0.005600 },
    { partId: 'P023', level: 0, child: '00095503', type: 'FG', desc: 'Powered Drill Boot', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P023', level: 1, child: '00095503w', type: 'WIP', desc: 'Powered Drill Boot WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P023', level: 2, child: 'MAT002', type: 'Material', desc: 'Wacker Elastosil LR 3003/40 A&B', uom: 'LB', qtyPer: 0.018200 },
    { partId: 'P024', level: 0, child: '00095504', type: 'FG', desc: 'Arthroscopic Shaver Seal', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P024', level: 1, child: '00095504w', type: 'WIP', desc: 'Arthroscopic Shaver Seal WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P024', level: 2, child: 'MAT001', type: 'Material', desc: 'Wacker Elastosil LR 4000/50 A&B', uom: 'LB', qtyPer: 0.003400 },
    { partId: 'P025', level: 0, child: '00095505', type: 'FG', desc: 'Navigation Sensor Cover', uom: 'PC', qtyPer: 1.0 },
    { partId: 'P025', level: 1, child: '00095505w', type: 'WIP', desc: 'Navigation Sensor Cover WIP', uom: 'EA', qtyPer: 1.0 },
    { partId: 'P025', level: 2, child: 'MAT001', type: 'Material', desc: 'Wacker Elastosil LR 4000/50 A&B', uom: 'LB', qtyPer: 0.002500 }
  ]
};
