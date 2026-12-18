export type ReguRole = "ADMIN" | "SWITCHGEAR" | "TRANSMISI" | "INSTALASI" | "TRAFO";

export interface UserAccount {
  username: string;
  password: string;
  name: string;
  role: ReguRole;
  defaultGroup: string;
}

export const REGU_ACCOUNTS: UserAccount[] = [
  {
    username: "switchgear",
    password: "sg2026",
    name: "Regu Switchgear 6,3 kV",
    role: "SWITCHGEAR",
    defaultGroup: "sg_63kv", // sesuaikan dengan id pertama di PDF_GROUPS switchgear jika berbeda
  },
  {
    username: "transmisi",
    password: "tr2026",
    name: "Regu Transmisi (70 kV & 22 kV)",
    role: "TRANSMISI",
    defaultGroup: "trans_plts_t5",
  },
  {
    username: "instalasi",
    password: "in2026",
    name: "Regu Instalasi (380 V & LPJ)",
    role: "INSTALASI",
    defaultGroup: "inst_lpj",
  },
  {
    username: "trafo",
    password: "tf2026",
    name: "Regu Transformator & Gardu Induk",
    role: "TRAFO",
    defaultGroup: "tb_panel_proteksi",
  },
  {
    username: "admin",
    password: "admin2026",
    name: "Admin / Supervisor (Semua Regu)",
    role: "ADMIN",
    defaultGroup: "tb_panel_proteksi",
  },
];

export const AUTH_STORAGE_KEY = "tontrack_user_session";