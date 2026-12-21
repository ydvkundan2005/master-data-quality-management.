const ago = (hours) => new Date(Date.now() - hours * 3600000).toISOString();
const due = (hours) => new Date(Date.now() + hours * 3600000).toISOString();

export const SEED_RECORDS = [
  {id:'CUS-1001',domain:'Customer',code:'C-00481',name:'Apex Industrial Systems',email:'procurement@apexindustrial.in',phone:'9876543210',city:'Hyderabad',country:'India',status:'Active',updatedAt:ago(20)},
  {id:'CUS-1002',domain:'Customer',code:'C-00482',name:'BluePeak Technologies',email:'admin@bluepeak.in',phone:'9876501234',city:'Bengaluru',country:'India',status:'Active',updatedAt:ago(58)},
  {id:'CUS-1003',domain:'Customer',code:'C-00483',name:'Crestline Manufacturing',email:'finance.ops@crestline.in',phone:'9123456780',city:'Pune',country:'India',status:'Active',updatedAt:ago(80)},
  {id:'CUS-1004',domain:'Customer',code:'C-00484',name:'Delta Retail Group',email:'contact@deltaretail.in',phone:'9988776655',city:'Chennai',country:'India',status:'Active',updatedAt:ago(120)},
  {id:'CUS-1005',domain:'Customer',code:'C-00485',name:'Evergreen Logistics',email:'ops@evergreenlogistics.in',phone:'9876112233',city:'Visakhapatnam',country:'India',status:'Active',updatedAt:ago(210)},
  {id:'CUS-1006',domain:'Customer',code:'C-00486',name:'Apex Industrial Systems - South',email:'procurement@apexindustrial.in',phone:'9876543210',city:'Hyderabad',country:'India',status:'Active',updatedAt:ago(12)},
  {id:'CUS-1007',domain:'Customer',code:'C-00487',name:'Futura Education Services',email:'hello@futuraedu.in',phone:'9000011111',city:'Kolkata',country:'India',status:'Blocked',updatedAt:ago(400)},
  {id:'CUS-1008',domain:'Customer',code:'C-00488',name:'Greenfield Energy',email:'accounts@greenfieldenergy.in',phone:'9000022222',city:'Ahmedabad',country:'India',status:'Active',updatedAt:ago(36)},
  {id:'CUS-1009',domain:'Customer',code:'C-00489',name:'Harborline Foods',email:'',phone:'9012345678',city:'Kochi',country:'India',status:'Active',updatedAt:ago(18)},
  {id:'CUS-1010',domain:'Customer',code:'C-00490',name:'Ionix Components',email:'sales@ionixcomponents.in',phone:'12345',city:'Noida',country:'India',status:'Active',updatedAt:ago(8)},
  {id:'SUP-2001',domain:'Supplier',code:'S-01021',name:'Northstar Components Pvt Ltd',email:'vendor@northstar.in',phone:'9810012345',city:'Gurugram',country:'India',taxId:'29ABCDE1234F1Z5',status:'Active',updatedAt:ago(42)},
  {id:'SUP-2002',domain:'Supplier',code:'S-01022',name:'Orion Packaging Works',email:'sales@orionpack.in',phone:'9820012345',city:'Mumbai',country:'India',taxId:'27PQRSX5678L1Z2',status:'Active',updatedAt:ago(64)},
  {id:'SUP-2003',domain:'Supplier',code:'S-01023',name:'Pinnacle Office Supplies',email:'orders@pinnacleoffice.in',phone:'9830012345',city:'Kolkata',country:'India',taxId:'19LMNOP9012A1Z8',status:'Active',updatedAt:ago(100)},
  {id:'SUP-2004',domain:'Supplier',code:'S-01024',name:'Quantum Industrial Traders',email:'supply@quantumtraders.in',phone:'9840012345',city:'Pune',country:'India',taxId:'27PQRSX5678L1Z2',status:'Active',updatedAt:ago(15)},
  {id:'SUP-2005',domain:'Supplier',code:'S-01025',name:'Riverbend Chemicals',email:'contact@riverbendchem.in',phone:'9850012345',city:'Vadodara',country:'India',taxId:'24TUVWX3456B1Z3',status:'Active',updatedAt:ago(75)},
  {id:'SUP-2006',domain:'Supplier',code:'S-01026',name:'Summit Engineering Services',email:'',phone:'9860012345',city:'Coimbatore',country:'India',taxId:'33FGHIJ7890K1Z4',status:'Active',updatedAt:ago(16)},
  {id:'SUP-2007',domain:'Supplier',code:'S-01027',name:'Trident Global Exports',email:'info@tridentglobal.in',phone:'9870012345',city:'Visakhapatnam',country:'India',taxId:'37ABCDE1111F1Z9',status:'Retired',updatedAt:ago(500)},
  {id:'SUP-2008',domain:'Supplier',code:'S-01028',name:'Unity Facility Partners',email:'team@unityfacility.in',phone:'9880012345',city:'Jaipur',country:'India',taxId:'08KLMNO2222P1Z6',status:'Active',updatedAt:ago(35)},
  {id:'PRD-3001',domain:'Product',code:'SKU-EL-1001',name:'Industrial Control Relay',category:'Electrical',unit:'Each',price:485,status:'Active',updatedAt:ago(20)},
  {id:'PRD-3002',domain:'Product',code:'SKU-EL-1002',name:'Copper Cable 2.5mm',category:'Electrical',unit:'Meter',price:68,status:'Active',updatedAt:ago(60)},
  {id:'PRD-3003',domain:'Product',code:'SKU-OF-2001',name:'A4 Copier Paper 500 Sheets',category:'Office Supplies',unit:'Pack',price:285,status:'Active',updatedAt:ago(90)},
  {id:'PRD-3004',domain:'Product',code:'SKU-PK-3001',name:'Corrugated Shipping Box',category:'Packaging',unit:'Each',price:32,status:'Active',updatedAt:ago(32)},
  {id:'PRD-3005',domain:'Product',code:'SKU-CH-4001',name:'Industrial Cleaning Solvent',category:'Chemicals',unit:'Litre',price:210,status:'Active',updatedAt:ago(120)},
  {id:'PRD-3006',domain:'Product',code:'SKU-EL-1001',name:'Industrial Control Relay - Legacy',category:'Electrical',unit:'Each',price:450,status:'Active',updatedAt:ago(10)},
  {id:'PRD-3007',domain:'Product',code:'SKU-OF-2002',name:'Desktop File Organizer',category:'Office Supplies',unit:'Each',price:0,status:'Active',updatedAt:ago(6)},
  {id:'PRD-3008',domain:'Product',code:'SKU-PK-3002',name:'Bubble Wrap Roll',category:'Packaging',unit:'Roll',price:180,status:'Blocked',updatedAt:ago(300)}
];

export const SEED_REQUESTS = [
  {id:'REQ-5001',domain:'Customer',action:'Update',recordId:'CUS-1001',payload:{city:'Secunderabad'},reason:'Align the delivery location with the approved customer request.',submittedBy:'Aarav Sharma',createdAt:ago(5),dueAt:due(19),status:'Pending',reviewedBy:'',reviewNote:''},
  {id:'REQ-5002',domain:'Supplier',action:'Create',recordId:'',payload:{code:'S-01029',name:'Vertex Industrial Solutions',email:'vendor@vertexindustrial.in',phone:'9890012345',city:'Hyderabad',country:'India',taxId:'36ABCDE2222G1Z1'},reason:'Onboard a new supplier after document verification.',submittedBy:'Aarav Sharma',createdAt:ago(29),dueAt:ago(5),status:'Pending',reviewedBy:'',reviewNote:''},
  {id:'REQ-5003',domain:'Product',action:'Block',recordId:'PRD-3008',payload:{},reason:'Temporarily block this item pending quality review.',submittedBy:'Meera Das',createdAt:ago(3),dueAt:due(21),status:'Pending',reviewedBy:'',reviewNote:''},
  {id:'REQ-5004',domain:'Customer',action:'Update',recordId:'CUS-1003',payload:{email:'finance.ops@crestline.in'},reason:'Update the contact email from approved communication.',submittedBy:'Aarav Sharma',createdAt:ago(86),dueAt:ago(62),status:'Approved',reviewedBy:'Priya Nair',reviewNote:'Validated against the supporting request.'},
  {id:'REQ-5005',domain:'Product',action:'Create',recordId:'',payload:{code:'SKU-IT-6001',name:'Barcode Scanner',category:'IT Equipment',unit:'Each',price:3250},reason:'Add a new standard catalogue item.',submittedBy:'Meera Das',createdAt:ago(120),dueAt:ago(96),status:'Rejected',reviewedBy:'Priya Nair',reviewNote:'Attach an approved catalogue specification.'}
];

export const SEED_AUDIT = [
  {id:'AUD-9001',timestamp:ago(2),actor:'Priya Nair',domain:'Workflow',action:'Request approved',reference:'REQ-5004',detail:'Customer CUS-1003 contact email update approved.'},
  {id:'AUD-9002',timestamp:ago(5),actor:'Aarav Sharma',domain:'Workflow',action:'Request submitted',reference:'REQ-5001',detail:'Update request submitted for CUS-1001.'},
  {id:'AUD-9003',timestamp:ago(29),actor:'Aarav Sharma',domain:'Workflow',action:'Request submitted',reference:'REQ-5002',detail:'New supplier creation request submitted.'},
  {id:'AUD-9004',timestamp:ago(86),actor:'Priya Nair',domain:'Customer',action:'Master record updated',reference:'CUS-1003',detail:'Contact email confirmed after approval.'},
  {id:'AUD-9005',timestamp:ago(120),actor:'Priya Nair',domain:'Workflow',action:'Request rejected',reference:'REQ-5005',detail:'Approval returned for supporting catalogue evidence.'}
];
