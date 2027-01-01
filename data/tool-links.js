// Which topics link to which calculator.
export const TOOL_LINKS = {
  burnsFluid: ['burns'],
  adrenaline: ['anaphylaxis', 'sepsis'],
  dobutamine: ['shock-cardiogenic-neurogenic', 'acute-heart-failure'],
  gtn: ['acute-heart-failure', 'chest-pain-acs', 'hypertensive-emergency'],
  tbDose: ['tuberculosis'],
  flucytosine: ['cryptococcosis'],
  pcp: ['pneumocystis'],
  map: ['sepsis', 'hypertensive-emergency'],
  crcl: ['acute-kidney-injury', 'ckd'],
  waterDeficit: ['hypernatraemia'],
  anionGap: ['toxic-alcohols', 'diabetic-ketoacidosis'],
  osmolality: ['toxic-alcohols'],
  corrNa: ['diabetic-ketoacidosis', 'hyponatraemia'],
  corrCa: ['hypercalcaemia', 'hypocalcaemia'],
  ivIron: ['anaemia-iron'],
  enoxaparin: ['vte-treatment', 'pulmonary-embolism'],
  sofa: ['sepsis', 'icu-sepsis'],
  camIcu: ['icu-delirium'],
  gdmInsulin: ['gestational-diabetes'],
  mtxEctopic: ['ectopic-pregnancy'],
  laMax: ['local-anaesthetic-toxicity'],
  lipidRescue: ['local-anaesthetic-toxicity', 'anaesthetic-crises'],
  dantrolene: ['anaesthetic-crises'],
  apfel: ['ponv'],
  cinRisk: ['contrast-media'],
  morphineTitrate: ['cancer-pain'],
  cefazolin: ['surgical-prophylaxis'],
  nac: ['paracetamol-overdose'],
  atropineOp: ['organophosphate-pesticide'],
  ethanolAntidote: ['toxic-alcohols'],
  abcd2: ['tia'],
  alteplase: ['stroke'],
  gcs: ['stroke', 'status-epilepticus'],
  benzoEquiv: ['substance-withdrawal'],
};

// Child calculators, linked from paediatric hospital topics.
export const KID_TOOL_LINKS = {
  kidEmergency: ['paed-cardiac-arrest', 'paed-chart-survey', 'paed-chart-arrest', 'paed-triage'],
  kidAnaphylaxis: ['paed-anaphylaxis'],
  kidAsthma: ['paed-asthma-acute', 'paed-chart-asthma-acute-under6', 'paed-chart-asthma-acute-6to11'],
  kidRehydration: ['paed-diarrhoea-shock'],
  kidPef: ['paed-annex-asthma-monitoring', 'paed-asthma-6to11', 'paed-chart-asthma-chronic'],
  kidPefVariability: ['paed-annex-asthma-monitoring'],
  kidBurns: ['paed-burns'],
  kidMaintenance: ['paed-burns'],
  kidShock: ['paed-shock'],
};

// Child calculators, linked from primary care topics.
export const PHC_TOOL_LINKS = {
  phcArrest: ['phc-cardiac-arrest-child', 'phc-bradycardia', 'phc-tachydysrhythmia'],
  phcShock: ['phc-shock'],
  phcAnaphylaxis: ['phc-anaphylaxis'],
  phcSeizure: ['phc-status-epilepticus'],
  phcBurns: ['phc-burns'],
};

// Calculators offered at the end of a guided flow, by ending. Only where that ending itself gives the dose or the sum,
// so a calculator never appears where its medicine is not advised.
export const FLOW_TOOLS = {
  h_shock: ['dobutamine'],
  h_cpap: ['gtn'],
  t_ccf: ['gtn'],
  pe_warf: ['enoxaparin'],
  p_wait: ['nac'],
  p_treat: ['nac'],
  p_late: ['nac'],
  o_op: ['atropineOp'],
  st_early: ['alteplase'],
  d_not: ['osmolality'],
};
