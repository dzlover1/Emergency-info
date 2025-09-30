export interface UserData {
  name: string;
  phone: string;
  bloodType: BloodType;
  address: string;
  emergencyContact: string;
}

export enum BloodType {
  APositive = 'A+',
  ANegative = 'A-',
  BPositive = 'B+',
  BNegative = 'B-',
  ABPositive = 'AB+',
  ABNegative = 'AB-',
  OPositive = 'O+',
  ONegative = 'O-',
}
