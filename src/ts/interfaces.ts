interface Ticket {
  id: string;
  price: number;
  companyId: string;
  segments: string[];
}

type CityCodes =
  | "MOW"
  | "HKT"
  | "HKG"
  | "JNB"
  | "PTB"
  | "ARH"
  | "TRN"
  | "KRS"
  | "SRT"
  | "LOS"
  | "EKV"
  | "EKT";

interface Segment {
  id: string;
  origin: CityCodes;
  destination: CityCodes;
  dateStart: string;
  dateEnd: string;
  stops: CityCodes[];
  duration: number;
}

interface Company {
  id: string;
  name: string;
  logo: string;
}
