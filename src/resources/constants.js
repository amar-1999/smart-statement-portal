


const userTypes = {
  USER1: 'user1',
  USER2: 'user2',
  QC_USER: 'superuser',
};

const responseCodes = {
  success: '200',
};

const amc_trustee = { defaultCountryCode: 'IN' };

const templateLinks = {
  NAV_UPLOAD_TEMPLATE: 'https://drive.google.com/uc?id=1vpZcCb87d7Ws19z0DYc-RVixVJ_zovNA&export=download',
}

const residentialStatus = {
  RESIDENT_INDIAN: 1,
  NON_INDIVIDUAL: 4,
  MINOR_THROUGH_GUARDIAN: 5,
  NRI_MINOR: 6,
  NRI_REPATRIATION: 7,
  NRI_NON_REPATRIATION: 8,
  NRI_THROUGH_NRO: 9,
  NRI_THROUGH_NRE: 10,
  SOLE_PROPRIETORSHIP: 11,
  FOREIGN_NATIONAL_RESIDENT_IN_INDIA: 12,
  HUF: 13,
  OCI_OVERSEAS_CITIZEN_OF_INDIA: 14,
};

const residentialStatusCodes = {
  RESIDENT_INDIAN: 'R',
  NON_INDIVIDUAL: 'NI',
  MINOR_THROUGH_GUARDIAN: 'RI-M',
  NRI_MINOR: 'NRI-M',
  NRI_REPATRIATION: 'NRI-R',
  NRI_NON_REPATRIATION: 'NRI-NR',
  NRI_THROUGH_NRO: 'NRI-NRO',
  NRI_THROUGH_NRE: 'NRI-NRE',
  SOLE_PROPRIETORSHIP: 'SP',
  FOREIGN_NATIONAL_RESIDENT_IN_INDIA: 'FNRI',
  HUF: 'HUF',
  OCI_OVERSEAS_CITIZEN_OF_INDIA: 'OCI',
  INDIVIDUAL: 'I',
  PERSON: 'P',
};

const minimumAmounts = {
  ONE_CRORE: 10000000,
  FIFTY_LAKHS: 5000000,
  TWENTY_FIVE_LAKHS: 2500000,
  TWENTY_LAKHS: 2000000,
  ZERO: 0,
};

const regexPatterns = {
  EMAIL: /^[a-zA-Z0-9._%+-]+@(?!(?:[0-9]+\.)+[a-zA-Z]{2,}$)[a-zA-Z0-9.-]+\.(com|net|org|gov|edu|io|ai|co|xyz|tech|online|shop|us|uk|in|jp|de|fr|ca|au)$/,
  MOBILE: /^[6-9]\d{9}$/,
  PAN: /^[a-zA-Z]{3}[p|P|c|C|h|H|f|F|a|A|t|T|b|B|l|L|j|J|g|G][A-Za-z][\d]{4}[A-Za-z]$/,
  AADHAR: /^[2-9]{1}[0-9]{3}[0-9]{4}[0-9]{4}$/,
  GSTIN: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
  CIN: /^[A-Z]{2}[0-9]{7}$/,
  IFSC: /^[A-Za-z]{4}[A-Za-z0-9]{7}$/,
  SEBI_REG_NO: /^IN\/AIF[0-9]\/\d{2}-\d{2}\/\d{4}$/,
  NUMBER: /^\d+$/,
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/,
  ARN_CODE: /^[A-Z0-9-]*$/,
  NAME: /^[A-Za-z\s]+$/,
  PINCODE: /^[1-9]{1}[0-9]{2}[0-9]{3}$/,
  ADDRESS_LINE: /^[a-zA-Z0-9\s,'-/]*$/,
  CLIENT_ID_NUM: /^[0-9]{8}$/,
  MICR: /^\d{9}$/,
  ISIN: /^[A-Z]{2}[A-Z0-9]{9}[0-9]$/
};

const formats = {
  DATE: 'YYYY-MM-DD',
  TIME: 'HH:mm:ss',
  DATETIME: 'YYYY-MM-DDTHH:mm:ss',
  DATE_FORMAT: 'DD/MM/YYYY',
  DATE_TIME_FORMART: 'DD/MM/YYYY hh:mm A'
};

const userRoles = {
  OPERATOR_CT: 1,
  OPERATOR_NCT: 2,
  SUPERVISOR: 3,
  MANAGER: 4,
  AUDITOR: 5,
  QUALITY_CHECK: 6,
  FRONT_OFFICE_USER_VALIDUS: 7,
  DISTRIBUTOR: 8,
  INVESTOR: 9,
  AMC_USER: 10,
  FRONT_OFFICE_USER_AMC: 11,
  FRONT_OFFICE_USER_BRANCH: 12,
  SSSSS: 13,
  FRONT_END_OFFICER: 14,
  AMC_WEALTH_MANAGER: 15
}


const BOOLEAN_STRINGS = {
  TRUE: true,
  FALSE: false,
  NO: 'N',
  YES: 'Y',
  YES_STRING: 'Yes',
  NO_STRING: 'No'
};

const RELATIONSHIPS = {
  1: 'Son',
  2: 'Father',
  3: 'Mother',
  4: 'Wife',
  5: 'Husband',
  6: 'Court Appointed',
  7: 'Daughter',
  8: 'Others',
  9: 'Spouse',
  10: 'Cousin Sister',
  11: 'Sister',
  12: 'Brother',
  13: 'Granddaughter',
  14: 'Grandson',
};


const CONSTANTS = {
  userTypes,
  residentialStatus,
  residentialStatusCodes,
  minimumAmounts,
  regexPatterns,
  amc_trustee,
  responseCodes,
  templateLinks,
  formats,
  BOOLEAN_STRINGS,
  userRoles,
  RELATIONSHIPS,

};



export default CONSTANTS;
