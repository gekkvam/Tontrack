"use client";

import React, { useEffect, useState, useCallback, useRef, useMemo } from "react";
import { supabase } from "../lib/supabase";
import { PDF_GROUPS, SheetConfig } from "../data/checklistData";
import { REGU_ACCOUNTS, AUTH_STORAGE_KEY, UserAccount } from "../lib/auth";

/* ============================================================================
- DATA PERSIS 6 FILE PDF INSPEKSI BULANAN TRAFO & HVSG 70 KV (NOVEMBER 2026)
- Langsung dimasukkan di sini agar tidak perlu file tambahan / tidak error import
- ========================================================================== */
const TRAFO_BULANAN_INLINE: Record<string, any> = {
  // 1. CHECK LIST PANEL PROTEKSI TRAFO & HVSG 70 KV
  tb_panel_proteksi: {
    id: "tb_panel_proteksi",
    regu: "TRAFO_BULANAN",
    type: "STANDARD",
    menuTitle: "Panel Proteksi Trafo & HVSG 70 kV",
    breadcrumb: "Dashboard / Trafo & Gardu Induk (Bulanan) / Panel Proteksi Trafo & HVSG 70 kV",
    sheets: {
      panel_proteksi_1: {
        id: "panel_proteksi_1",
        label: "Check List Panel Proteksi Trafo & HVSG 70 KV",
        title: "CHECK LIST PANEL PROTEKSI TRAFO & HVSG 70 KV",
        subtitle: "",
        section: "Trafo 70 KV & Switch Gear 6,3 KV",
        periode: "1 X 1 Month",
        dayDate: "30/11/2026",
        supervisor: "",
        supervisorRole: "Trafo 70 KV & Switch Gear 6,3 KV Jr Officer",
        inspector: "",
        inspectorRole: "Tech Of Trafo 70 KV & Switch Gear 6,3 KV",
        condCount: 8,
        noCounter: true,
        conditions: [
          "1. Check kebersihan dalam dan luar panel",
          "2. Check fungsi penunjukan parameter",
          "3. Check kebersihan aksesories dan fungsi dalam panel",
          "4. Check fungsi lampu indikator alarm",
          "5. Check fungsi relay proteksi",
          "6. Check heater dan fungsi",
          "7. Check Heater dan fungsi",
          "8. Check fungsi Horn (Bunyi Alarm)",
        ],
        units: [
          { no: "1", unit: "340 HVSGQ1 MS", desc: "PANEL MSCR TONASA 2/3" },
          { no: "2", unit: "RELAY HVSG Q1 MS", desc: "PANEL MSCR TONASA 2/3" },
          { no: "3", unit: "AVR TRAFO 2", desc: "PANEL MSCR TONASA 2/3" },
          { no: "4", unit: "240 HVSGQ0 MS", desc: "PANEL MSCR TONASA 2/3" },
          { no: "5", unit: "340 HVSG7 MS", desc: "PANEL MSCR TONASA 2/3" },
          { no: "6", unit: "RELAY HVSG 7", desc: "PANEL MSCR TONASA 2/3" },
          { no: "7", unit: "SYNCRONE CHECK (T2/3)", desc: "PANEL MSCR TONASA 2/3" },
          { no: "8", unit: "440 HVSG9 MS", desc: "PANEL MSCR TONASA 2/3" },
          { no: "9", unit: "440 HVSG10 MS", desc: "PANEL MSCR TONASA 2/3" },
          { no: "10", unit: "440 HVSG1 MS", desc: "PANEL MSCR TONASA 4" },
          { no: "11", unit: "440 HVSG2 MS", desc: "PANEL MSCR TONASA 4" },
          { no: "12", unit: "RELAY HVSG3 MS", desc: "PANEL MSCR TONASA 4" },
          { no: "13", unit: "RELAY HVSG4 MS", desc: "PANEL MSCR TONASA 4" },
          { no: "14", unit: "RELAY HVSG5 MS", desc: "PANEL MSCR TONASA 4" },
          { no: "15", unit: "440HVSG6B MS", desc: "PANEL MSCR TONASA 4" },
          { no: "16", unit: "440HVSG3", desc: "PANEL MSCR TONASA 4" },
          { no: "17", unit: "440HVSG4", desc: "PANEL MSCR TONASA 4" },
          { no: "18", unit: "440HVSG6A MS", desc: "PANEL MSCR TONASA 4" },
          { no: "19", unit: "440HVSG5 MS", desc: "PANEL MSCR TONASA 4" },
          { no: "20", unit: "440HVSG8 MS", desc: "PANEL MSCR TONASA 4" },
          { no: "21", unit: "LINE PROTECTION TONASA 3/4", desc: "PANEL MSCR TONASA 4" },
          { no: "22", unit: "580HV03LINE 3", desc: "PANEL MSCR TONASA 5" },
          { no: "23", unit: "580TRAFO3", desc: "PANEL MSCR TONASA 5" },
          { no: "24", unit: "580HV07BUSCOUPLER", desc: "PANEL MSCR TONASA 5" },
          { no: "25", unit: "580HV01LINE 1", desc: "PANEL MSCR TONASA 5" },
          { no: "26", unit: "580HV01LINE 2", desc: "PANEL MSCR TONASA 5" },
          { no: "27", unit: "580TRAFO02", desc: "PANEL MSCR TONASA 5" },
          { no: "28", unit: "580TRAFO03", desc: "PANEL MSCR TONASA 5" },
          { no: "29", unit: "SYNCRONE CHECK (T5)", desc: "PANEL MSCR TONASA 5" },
          { no: "30", unit: "LINE PROTECTION 70 KV", desc: "PANEL MSCR TONASA 5" },
        ],
      },
    },
  },

  // 2. INSPEKSI BULANAN LIGHTNING ARRESTER 70 KV
  tb_lightning_arrester: {
    id: "tb_lightning_arrester",
    regu: "TRAFO_BULANAN",
    type: "LIGHTNING_ARRESTER",
    menuTitle: "Lightning Arrester 70 kV",
    breadcrumb: "Dashboard / Trafo & Gardu Induk (Bulanan) / Lightning Arrester 70 kV",
    sheets: {
      la_70kv_1: {
        id: "la_70kv_1",
        label: "Inspeksi Bulanan Lightning Arrester 70 kV",
        title: "INSPEKSI BULANAN LIGHTNING ARRESTER 70 KV",
        subtitle: "LIGHTNING ARRESTER 70 KV",
        section: "Trafo 70 KV & Switch Gear 6,3 KV",
        periode: "1 X 1 Month",
        dayDate: "November 2026",
        tools: "Taspen, Grounding meter, Pulpen, kertas Checklist",
        supervisor: "",
        supervisorRole: "Trafo 70 KV & Switch Gear 6,3 KV Jr Officer",
        inspector: "",
        inspectorRole: "Tech Of Trafo 70 KV & Switch Gear 6,3 KV",
        trafoRows: [
          { no: "1", item: "Line 3 HVSG 9 TO TONASA 4" },
          { no: "2", item: "Line 1 TONASA 4" },
          { no: "3", item: "Line 2 TONASA 4" },
          { no: "4", item: "TRAFO 1 TONASA 4" },
          { no: "5", item: "TRAFO 2 TONASA 4" },
          { no: "6", item: "TRAFO 3 TONASA 4" },
          { no: "7", item: "WALLBUSHING LINE 1 TONASA 5" },
          { no: "8", item: "WALLBUSHING LINE 2 TONASA 5" },
          { no: "9", item: "WALLBUSHING LINE 3 TONASA 5" },
          { no: "10", item: "TRAFO 1 TONASA 5" },
          { no: "11", item: "TRAFO 2 TONASA 5" },
          { no: "12", item: "TRAFO 3 TONASA 5" },
        ],
      },
    },
  },

  // 3. INSPEKSI BULANAN HVSG TONASA 4
  tb_hvsg_t4: {
    id: "tb_hvsg_t4",
    regu: "TRAFO_BULANAN",
    type: "HVSG_MONTHLY",
    menuTitle: "Inspeksi Bulanan HVSG Tonasa 4",
    breadcrumb: "Dashboard / Trafo & Gardu Induk (Bulanan) / HVSG Tonasa 4",
    sheets: {
      hvsg_t4_1: {
        id: "hvsg_t4_1",
        label: "Inspeksi Bulanan HVSG Tonasa 4",
        title: "INSPEKSI BULANAN HVSG TONASA 4",
        subtitle: "INSPEKSI BULANAN HVSG TONASA 4",
        section: "Trafo 70 KV & Switch Gear 6,3 KV",
        periode: "1 X 1 Month",
        dayDate: "November 2026",
        tools: "Taspen, Grounding meter, Pulpen, kertas Checklist",
        supervisor: "",
        supervisorRole: "Trafo 70 KV & Switch Gear 6,3 KV Jr Officer",
        inspector: "",
        inspectorRole: "Tech Of Trafo 70 KV & Switch Gear 6,3 KV",
        trafoCols: [
          { name: "HVSG 1", area: "Tonasa 4" },
          { name: "HVSG 2", area: "Tonasa 4" },
          { name: "HVSG 3", area: "Tonasa 4" },
          { name: "HVSG 4", area: "Tonasa 4" },
          { name: "HVSG 5", area: "Tonasa 4" },
          { name: "HVSG 6A", area: "Tonasa 4" },
          { name: "HVSG 6B", area: "Tonasa 4" },
          { name: "HVSG 8", area: "Tonasa 4" },
        ],
        trafoRows: [
          { no: "1", key: "hvsg_1", mainGroup: "HVSG", subGroup: "PANEL", item: "Pencatatan Counter" },
          { no: "2", key: "hvsg_2", mainGroup: "HVSG", subGroup: "PANEL", item: "Pencatatan Tekanan SF 6" },
          { no: "3", key: "hvsg_3", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan Heater" },
          { no: "4", key: "hvsg_4", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan Posisi Indikator ON-OFF" },
          { no: "5", key: "hvsg_5", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan seal pintu lemari mekanik" },
          { no: "6", key: "hvsg_6", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan Kondisi pintu lemari mekanik" },
          { no: "7", key: "hvsg_7", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan Lubang kabel" },
          { no: "8", key: "hvsg_8", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan terminal wiring" },
          { no: "9", key: "hvsg_9", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan Kebersihan & bau-bauan Panel" },
          { no: "10", key: "hvsg_10", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan Kabel control" },
          { no: "11", key: "hvsg_11", mainGroup: "HVSG", subGroup: "Isolator", item: "Pemeriksaan Fisik isolator" },
          { no: "12", key: "hvsg_12", mainGroup: "HVSG", subGroup: "Isolator", item: "Pemeriksaan daerah bertegangan terhadap benda asing" },
          { no: "13", key: "hvsg_13", mainGroup: "HVSG", subGroup: "Isolator", item: "Pemeriksaan kebersihan isolator" },
          { no: "14", key: "hvsg_14a", mainGroup: "HVSG", subGroup: "grounding", item: "Pemeriksaan Grounding pemisah tanah" },
          { no: "14", key: "hvsg_14b", mainGroup: "HVSG", subGroup: "grounding", item: "Hasil pengukuran grounding" },
          { no: "1", key: "ds_1", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan Heater" },
          { no: "2", key: "ds_2", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan bau-bauan" },
          { no: "3", key: "ds_3", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan kondisi pintu" },
          { no: "4", key: "ds_4", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan seal kondisi pintu" },
          { no: "5", key: "ds_5", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan kondisi lubang" },
          { no: "6", key: "ds_6", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan Kondisi terminal wiring" },
          { no: "7", key: "ds_7", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan kelengkapan engkol" },
          { no: "8", key: "ds_8", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan kebersihan panel" },
          { no: "9", key: "ds_9", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan grounding Panel" },
          { no: "10", key: "ds_10", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan Kabel control" },
          { no: "11", key: "ds_11", mainGroup: "DS", subGroup: "Isolator", item: "Pemeriksaan Kebersihan isolator" },
          { no: "13", key: "ds_13", mainGroup: "DS", subGroup: "Isolator", item: "Pemeriksaan fisik isolator" },
          { no: "14", key: "ds_14a", mainGroup: "DS", subGroup: "grounding", item: "Pemeriksaan Grounding pemisah tanah" },
          { no: "14", key: "ds_14b", mainGroup: "DS", subGroup: "grounding", item: "Hasil pengukuran grounding" },
        ],
      },
    },
  },

  // 4. INSPEKSI BULANAN HVSG TONASA 5
  tb_hvsg_t5: {
    id: "tb_hvsg_t5",
    regu: "TRAFO_BULANAN",
    type: "HVSG_MONTHLY",
    menuTitle: "Inspeksi Bulanan HVSG Tonasa 5",
    breadcrumb: "Dashboard / Trafo & Gardu Induk (Bulanan) / HVSG Tonasa 5",
    sheets: {
      hvsg_t5_1: {
        id: "hvsg_t5_1",
        label: "Inspeksi Bulanan HVSG Tonasa 5",
        title: "INSPEKSI BULANAN HVSG TONASA 5",
        subtitle: "INSPEKSI BULANAN HVSG TONASA 5",
        section: "Trafo 70 KV & Switch Gear 6,3 KV",
        periode: "1 X 1 Month",
        dayDate: "November 2026",
        apd: "Catlepack,sepatu safety,helm,kacamata,kaos tangan",
        tools: "Taspen, Grounding meter, Pulpen, kertas Checklist",
        supervisor: "",
        supervisorRole: "Trafo 70 KV & Switch Gear 6,3 KV Jr Officer",
        inspector: "",
        inspectorRole: "Tech Of Trafo 70 KV & Switch Gear 6,3 KV",
        trafoCols: [
          { name: "HV 01", area: "Tonasa 5" },
          { name: "HV 02", area: "Tonasa 5" },
          { name: "HV 03", area: "Tonasa 5" },
          { name: "HV 04", area: "Tonasa 5" },
          { name: "HV 05", area: "Tonasa 5" },
          { name: "HV 06", area: "Tonasa 5" },
          { name: "HV 07", area: "Tonasa 5" },
        ],
        trafoRows: [
          { no: "1", key: "hvsg_1", mainGroup: "HVSG", subGroup: "PANEL", item: "Pencatatan Counter" },
          { no: "2", key: "hvsg_2", mainGroup: "HVSG", subGroup: "PANEL", item: "Pencatatan Tekanan SF 6" },
          { no: "3", key: "hvsg_3", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan Heater" },
          { no: "4", key: "hvsg_4", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan Posisi Indikator ON-OFF" },
          { no: "5", key: "hvsg_5", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan seal pintu lemari mekanik" },
          { no: "6", key: "hvsg_6", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan Kondisi pintu lemari mekanik" },
          { no: "7", key: "hvsg_7", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan Lubang kabel" },
          { no: "8", key: "hvsg_8", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan terminal wiring" },
          { no: "9", key: "hvsg_9", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan Kebersihan & bau-bauan Panel" },
          { no: "10", key: "hvsg_10", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan Kabel control" },
          { no: "11", key: "hvsg_11", mainGroup: "HVSG", subGroup: "Isolator", item: "Pemeriksaan Fisik isolator" },
          { no: "12", key: "hvsg_12", mainGroup: "HVSG", subGroup: "Isolator", item: "Pemeriksaan daerah bertegangan terhadap benda asing" },
          { no: "13", key: "hvsg_13", mainGroup: "HVSG", subGroup: "Isolator", item: "Pemeriksaan kebersihan isolator" },
          { no: "14", key: "hvsg_14a", mainGroup: "HVSG", subGroup: "grounding", item: "Pemeriksaan Grounding pemisah tanah" },
          { no: "14", key: "hvsg_14b", mainGroup: "HVSG", subGroup: "grounding", item: "Hasil pengukuran grounding" },
          { no: "1", key: "ds_1", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan Heater" },
          { no: "2", key: "ds_2", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan bau-bauan" },
          { no: "3", key: "ds_3", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan kondisi pintu" },
          { no: "4", key: "ds_4", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan seal kondisi pintu" },
          { no: "5", key: "ds_5", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan kondisi lubang" },
          { no: "6", key: "ds_6", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan Kondisi terminal wiring" },
          { no: "7", key: "ds_7", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan kelengkapan engkol" },
          { no: "8", key: "ds_8", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan kebersihan panel" },
          { no: "9", key: "ds_9", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan grounding Panel" },
          { no: "10", key: "ds_10", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan Kabel control" },
          { no: "11", key: "ds_11", mainGroup: "DS", subGroup: "Isolator", item: "Pemeriksaan Kebersihan isolator" },
          { no: "13", key: "ds_13", mainGroup: "DS", subGroup: "Isolator", item: "Pemeriksaan fisik isolator" },
          { no: "14", key: "ds_14a", mainGroup: "DS", subGroup: "grounding", item: "Pemeriksaan Grounding pemisah tanah" },
          { no: "14", key: "ds_14b", mainGroup: "DS", subGroup: "grounding", item: "Hasil pengukuran grounding" },
        ],
      },
    },
  },

  // 5. INSPEKSI BULANAN HVSG TONASA 2/3
  tb_hvsg_t23: {
    id: "tb_hvsg_t23",
    regu: "TRAFO_BULANAN",
    type: "HVSG_MONTHLY",
    menuTitle: "Inspeksi Bulanan HVSG Tonasa 2/3",
    breadcrumb: "Dashboard / Trafo & Gardu Induk (Bulanan) / HVSG Tonasa 2/3",
    sheets: {
      hvsg_t23_1: {
        id: "hvsg_t23_1",
        label: "Inspeksi Bulanan HVSG Tonasa 2/3",
        title: "INSPEKSI BULANAN HVSG TONASA 2/3",
        subtitle: "INSPEKSI BULANAN HVSG TONASA 2/3",
        section: "Trafo 70 KV & Switch Gear 6,3 KV",
        periode: "1 X 1 Month",
        dayDate: "November 2026",
        apd: "Catlepack,sepatu safety,helm,kacamata,kaos tangan",
        tools: "Taspen, Grounding meter, Pulpen, kertas Checklist",
        supervisor: "",
        supervisorRole: "Trafo 70 KV & Switch Gear 6,3 KV Jr Officer",
        inspector: "",
        inspectorRole: "Tech Of Trafo 70 KV & Switch Gear 6,3 KV",
        trafoCols: [
          { name: "HVSG 7", area: "Tonasa 2/3" },
          { name: "HVSG 9", area: "Tonasa 2/3" },
          { name: "HVSG 10", area: "Tonasa 2/3" },
        ],
        trafoRows: [
          { no: "1", key: "hvsg_1", mainGroup: "HVSG", subGroup: "PANEL", item: "Pencatatan Counter" },
          { no: "2", key: "hvsg_2", mainGroup: "HVSG", subGroup: "PANEL", item: "Pencatatan Tekanan SF 6" },
          { no: "3", key: "hvsg_3", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan Heater" },
          { no: "4", key: "hvsg_4", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan Posisi Indikator ON-OFF" },
          { no: "5", key: "hvsg_5", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan seal pintu lemari mekanik" },
          { no: "6", key: "hvsg_6", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan Kondisi pintu lemari mekanik" },
          { no: "7", key: "hvsg_7", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan Lubang kabel" },
          { no: "8", key: "hvsg_8", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan terminal wiring" },
          { no: "9", key: "hvsg_9", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan Kebersihan & bau-bauan Panel" },
          { no: "10", key: "hvsg_10", mainGroup: "HVSG", subGroup: "PANEL", item: "Pemeriksaan Kabel control" },
          { no: "11", key: "hvsg_11", mainGroup: "HVSG", subGroup: "Isolator", item: "Pemeriksaan Fisik isolator" },
          { no: "12", key: "hvsg_12", mainGroup: "HVSG", subGroup: "Isolator", item: "Pemeriksaan daerah bertegangan terhadap benda asing" },
          { no: "13", key: "hvsg_13", mainGroup: "HVSG", subGroup: "Isolator", item: "Pemeriksaan kebersihan isolator" },
          { no: "14", key: "hvsg_14a", mainGroup: "HVSG", subGroup: "grounding", item: "Pemeriksaan Grounding pemisah tanah" },
          { no: "14", key: "hvsg_14b", mainGroup: "HVSG", subGroup: "grounding", item: "Hasil pengukuran grounding" },
          { no: "1", key: "ds_1", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan Heater" },
          { no: "2", key: "ds_2", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan bau-bauan" },
          { no: "3", key: "ds_3", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan kondisi pintu" },
          { no: "4", key: "ds_4", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan seal kondisi pintu" },
          { no: "5", key: "ds_5", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan kondisi lubang" },
          { no: "6", key: "ds_6", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan Kondisi terminal wiring" },
          { no: "7", key: "ds_7", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan kelengkapan engkol" },
          { no: "8", key: "ds_8", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan kebersihan panel" },
          { no: "9", key: "ds_9", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan grounding Panel" },
          { no: "10", key: "ds_10", mainGroup: "DS", subGroup: "PANEL", item: "Pemeriksaan Kabel control" },
          { no: "11", key: "ds_11", mainGroup: "DS", subGroup: "Isolator", item: "Pemeriksaan Kebersihan isolator" },
          { no: "13", key: "ds_13", mainGroup: "DS", subGroup: "Isolator", item: "Pemeriksaan fisik isolator" },
          { no: "14", key: "ds_14a", mainGroup: "DS", subGroup: "grounding", item: "Pemeriksaan Grounding pemisah tanah" },
          { no: "14", key: "ds_14b", mainGroup: "DS", subGroup: "grounding", item: "Hasil pengukuran grounding" },
        ],
      },
    },
  },

  // 6. INSPEKSI BULANAN TRAFO DAYA
  tb_trafo_daya: {
    id: "tb_trafo_daya",
    regu: "TRAFO_BULANAN",
    type: "HVSG_MONTHLY",
    menuTitle: "Inspeksi Bulanan Trafo Daya",
    breadcrumb: "Dashboard / Trafo & Gardu Induk (Bulanan) / Trafo Daya",
    sheets: {
      trafo_daya_1: {
        id: "trafo_daya_1",
        label: "Inspeksi Bulanan Trafo Daya",
        title: "CHECK LIST INSPEKSI BULANAN TRAFO DAYA",
        subtitle: "INSPEKSI BULANAN TRAFO DAYA",
        section: "Trafo 70 KV & Switch Gear 6,3 KV",
        periode: "1 X 1 Month",
        dayDate: "November 2026",
        supervisor: "",
        supervisorRole: "Trafo 70 KV & Switch Gear 6,3 KV Jr Officer",
        inspector: "",
        inspectorRole: "Tech Of Trafo 70 KV & Switch Gear 6,3 KV",
        trafoCols: [
          { name: "T1 (T4)", area: "Tonasa 4" },
          { name: "T2 (T4)", area: "Tonasa 4" },
          { name: "T3 (T4)", area: "Tonasa 4" },
          { name: "T1 (T5)", area: "Tonasa 5" },
          { name: "T2 (T5)", area: "Tonasa 5" },
          { name: "T3 (T5)", area: "Tonasa 5" },
        ],
        trafoRows: [
          { no: "1", key: "1", group: "Bushing", item: "Kondisi Fisik Isolator Bushing" },
          { no: "2", key: "2", group: "Konservator", item: "Level minyak konservator OLTC(Min/Max)" },
          { no: "2", key: "3", group: "Konservator", item: "Level minyak konservator Main tank (Min/Max)" },
          { no: "2", key: "4", group: "Konservator", item: "Kebocoran OLTC" },
          { no: "2", key: "5", group: "Konservator", item: "Kebocoran Main Tank" },
          { no: "3", key: "6", group: "Panel OLTC", item: "Pencatatan Counter OLTC" },
          { no: "3", key: "7", group: "Panel OLTC", item: "Kondisi terminasi kabel" },
          { no: "3", key: "8", group: "Panel OLTC", item: "Kondisi karet seal pintu" },
          { no: "3", key: "9", group: "Panel OLTC", item: "Kondisi grounding   (≤70°C)" },
          { no: "3", key: "10", group: "Panel OLTC", item: "Keberadaan engkol" },
          { no: "3", key: "11", group: "Panel OLTC", item: "kebersihan panel" },
          { no: "4", key: "12", group: "kipas", item: "Kondisi kontaktor motor kipas" },
          { no: "4", key: "13", group: "kipas", item: "Kondisi motor kipas" },
          { no: "4", key: "14", group: "kipas", item: "Kebersihan motor kipas" },
          { no: "5", key: "15", group: "Main Tank", item: "Kondisi body main tank" },
          { no: "6", key: "16", group: "Grounding", item: "Kondisi Grounding Trafo" },
          { no: "6", key: "17", group: "Grounding", item: "Kondisi Grounding NGR" },
          { no: "6", key: "18", group: "Grounding", item: "Hasil pengukuran Grounding" },
          { no: "7", key: "19", group: "Mekanis", item: "Kondisi roda gigi penggerak" },
          { no: "7", key: "20", group: "Mekanis", item: "Kondisi rell bawah Trafo" },
        ],
      },
    },
  },
};

/* ============================================================================
- DATA INSPEKSI MINGGUAN GARDU INDUK (HVSG, TRAFO DAYA & TRAFO DISTRIBUSI)
- Disesuaikan persis dengan 5 file PDF Inspeksi Mingguan November 2026
- ========================================================================== */
const TRAFO_MINGGUAN_INLINE: Record<string, any> = {
  tm_hvsg_t4: {
    id: "tm_hvsg_t4",
    regu: "TRAFO_MINGGUAN",
    type: "HVSG_MONTHLY",
    menuTitle: "Inspeksi Mingguan HVSG Tonasa 4",
    breadcrumb: "Dashboard / Trafo & Gardu Induk (Mingguan) / HVSG Tonasa 4",
    sheets: {
      hvsg_t4_w: {
        id: "hvsg_t4_w",
        label: "Inspeksi Mingguan HVSG Tonasa 4",
        title: "CHECK LIST",
        subtitle: "INSPEKSI MINGGUAN HVSG TONASA 4",
        section: "Trafo 70 KV & Switch Gear 6,3 KV",
        periode: "1 X 1 Week",
        dayDate: "4 Nov. 2026",
        apd: "Catlepack, sepatu safety, helm, kacamata, kaos tangan",
        tools: "Taspen, Grounding meter, Pulpen, kertas Checklist",
        supervisor: "Yunus Palandongan",
        supervisorRole: "Trafo 70 KV & Switch Gear 6,3 KV Jr Officer",
        inspector: "",
        inspectorRole: "Tech Of Trafo 70 KV & Switch Gear 6,3 KV",
        trafoCols: [
          { name: "HVSG 1", area: "Tonasa 4" },
          { name: "HVSG 2", area: "Tonasa 4" },
          { name: "HVSG 3", area: "Tonasa 4" },
          { name: "HVSG 4", area: "Tonasa 4" },
          { name: "HVSG 5", area: "Tonasa 4" },
          { name: "HVSG 6A", area: "Tonasa 4" },
          { name: "HVSG 6B", area: "Tonasa 4" },
          { name: "HVSG 8", area: "Tonasa 4" },
        ],
        trafoRows: [
          {
            no: "1",
            key: "hvsg_1",
            mainGroup: "HVSG",
            subGroup: "GAS SF 6",
            item: "Pemeriksaan tekanan SF 6 (≤ 6 Bar)",
          },
          {
            no: "1",
            key: "hvsg_2",
            mainGroup: "HVSG",
            subGroup: "GAS SF 6",
            item: "Pemeriksaan tekanan SF 6 VT (max/min)",
          },
          {
            no: "1",
            key: "hvsg_3",
            mainGroup: "HVSG",
            subGroup: "Sistem penggerak pegas",
            item: "Indikator pegas (Charging)",
          },
          {
            no: "1",
            key: "hvsg_4",
            mainGroup: "HVSG",
            subGroup: "Ruangan",
            item: "Exaust Fan (ON-OFF)",
          },
          {
            no: "2",
            key: "ds_1",
            mainGroup: "DS",
            subGroup: "Panel",
            item: "Pemeriksaan kondisi MCB (tidak trip)",
          },
        ],
      },
    },
  },
  tm_hvsg_t5: {
    id: "tm_hvsg_t5",
    regu: "TRAFO_MINGGUAN",
    type: "HVSG_MONTHLY",
    menuTitle: "Inspeksi Mingguan HVSG Tonasa 5",
    breadcrumb: "Dashboard / Trafo & Gardu Induk (Mingguan) / HVSG Tonasa 5",
    sheets: {
      hvsg_t5_w: {
        id: "hvsg_t5_w",
        label: "Inspeksi Mingguan HVSG Tonasa 5",
        title: "CHECK LIST",
        subtitle: "INSPEKSI MINGGUAN HVSG TONASA 5",
        section: "Trafo 70 KV & Switch Gear 6,3 KV",
        periode: "1 X 1 Week",
        dayDate: "November 2026",
        apd: "Catlepack, sepatu safety, helm, kacamata, kaos tangan",
        tools: "Taspen, Grounding meter, Pulpen, kertas Checklist",
        supervisor: "Yunus Palandongan",
        supervisorRole: "Trafo 70 KV & Switch Gear 6,3 KV Jr Officer",
        inspector: "",
        inspectorRole: "Tech Of Trafo 70 KV & Switch Gear 6,3 KV",
        trafoCols: [
          { name: "HV 01", area: "Tonasa 5" },
          { name: "HV 02", area: "Tonasa 5" },
          { name: "HV 03", area: "Tonasa 5" },
          { name: "HV 04", area: "Tonasa 5" },
          { name: "HV 05", area: "Tonasa 5" },
          { name: "HV 06", area: "Tonasa 5" },
          { name: "HV 07", area: "Tonasa 5" },
        ],
        trafoRows: [
          {
            no: "1",
            key: "hvsg_1",
            mainGroup: "HVSG",
            subGroup: "GAS SF 6",
            item: "Pemeriksaan tekanan SF 6 (≤ 6 Bar)",
          },
          {
            no: "1",
            key: "hvsg_2",
            mainGroup: "HVSG",
            subGroup: "GAS SF 6",
            item: "Pemeriksaan tekanan SF 6 VT (max/min)",
          },
          {
            no: "1",
            key: "hvsg_3",
            mainGroup: "HVSG",
            subGroup: "Sistem penggerak pegas",
            item: "Indikator pegas (Charging)",
          },
          {
            no: "1",
            key: "hvsg_4",
            mainGroup: "HVSG",
            subGroup: "Ruangan",
            item: "Exaust Fan (ON-OFF)",
          },
          {
            no: "2",
            key: "ds_1",
            mainGroup: "DS",
            subGroup: "Panel",
            item: "Pemeriksaan kondisi MCB (tidak trip)",
          },
        ],
      },
    },
  },
  tm_hvsg_t23: {
    id: "tm_hvsg_t23",
    regu: "TRAFO_MINGGUAN",
    type: "HVSG_MONTHLY",
    menuTitle: "Inspeksi Mingguan HVSG Tonasa 2/3",
    breadcrumb: "Dashboard / Trafo & Gardu Induk (Mingguan) / HVSG Tonasa 2/3",
    sheets: {
      hvsg_t23_w: {
        id: "hvsg_t23_w",
        label: "Inspeksi Mingguan HVSG Tonasa 2/3",
        title: "CHECK LIST",
        subtitle: "INSPEKSI MINGGUAN HVSG TONASA 2/3",
        section: "Trafo 70 KV & Switch Gear 6,3 KV",
        periode: "1 X 1 Week",
        dayDate: "November 2026",
        apd: "Catlepack, sepatu safety, helm, kacamata, kaos tangan",
        tools: "Taspen, Grounding meter, Pulpen, kertas Checklist",
        supervisor: "Yunus Palandongan",
        supervisorRole: "Trafo 70 KV & Switch Gear 6,3 KV Jr Officer",
        inspector: "",
        inspectorRole: "Tech Of Trafo 70 KV & Switch Gear 6,3 KV",
        trafoCols: [
          { name: "Q0", area: "Tonasa 2/3" },
          { name: "Q1", area: "Tonasa 2/3" },
          { name: "HVSG 7", area: "Tonasa 2/3" },
          { name: "HVSG 9", area: "Tonasa 2/3" },
          { name: "HVSG 10", area: "Tonasa 2/3" },
        ],
        trafoRows: [
          {
            no: "1",
            key: "hvsg_1",
            mainGroup: "HVSG",
            subGroup: "GAS SF 6",
            item: "Pemeriksaan tekanan SF 6 (≤ 6 Bar)",
          },
          {
            no: "1",
            key: "hvsg_2",
            mainGroup: "HVSG",
            subGroup: "GAS SF 6",
            item: "Pemeriksaan tekanan SF 6 VT (max/min)",
          },
          {
            no: "1",
            key: "hvsg_3",
            mainGroup: "HVSG",
            subGroup: "Sistem penggerak pegas",
            item: "Indikator pegas (Charging)",
          },
          {
            no: "1",
            key: "hvsg_4",
            mainGroup: "HVSG",
            subGroup: "Ruangan",
            item: "Level tekanan kompressor (250-350 bar)",
          },
          {
            no: "2",
            key: "ds_1",
            mainGroup: "DS",
            subGroup: "Panel",
            item: "Pemeriksaan kondisi MCB (tidak trip)",
          },
        ],
      },
    },
  },
  tm_trafo_daya: {
    id: "tm_trafo_daya",
    regu: "TRAFO_MINGGUAN",
    type: "HVSG_MONTHLY",
    menuTitle: "Inspeksi Mingguan Trafo Daya",
    breadcrumb: "Dashboard / Trafo & Gardu Induk (Mingguan) / Trafo Daya",
    sheets: {
      trafo_daya_w: {
        id: "trafo_daya_w",
        label: "Inspeksi Mingguan Trafo Daya",
        title: "CHECK LIST",
        subtitle: "INSPEKSI MINGGUAN TRAFO DAYA",
        section: "Trafo 70 KV & Switch Gear 6,3 KV",
        periode: "1 X 1 Week",
        dayDate: "November 2026",
        apd: "Catlepack, sepatu safety, helm, kacamata, kaos tangan",
        tools: "Taspen, Grounding meter, Pulpen, kertas Checklist",
        supervisor: "Yunus Palandongan",
        supervisorRole: "Trafo 70 KV & Switch Gear 6,3 KV Jr Officer",
        inspector: "",
        inspectorRole: "Tech Of Trafo 70 KV & Switch Gear 6,3 KV",
        showColDates: true,
        trafoCols: [
          { name: "T2 (T2/3)", area: "Tonasa 2/3" },
          { name: "T3 (T2/3)", area: "Tonasa 2/3" },
          { name: "T1 (T4)", area: "Tonasa 4" },
          { name: "T2 (T4)", area: "Tonasa 4" },
          { name: "T3 (T4)", area: "Tonasa 4" },
          { name: "T1 (T5)", area: "Tonasa 5" },
          { name: "T2 (T5)", area: "Tonasa 5" },
          { name: "T3 (T5)", area: "Tonasa 5" },
        ],
        trafoRows: [
          {
            no: "1",
            key: "td_1",
            item: "Pembebanan Trafo:\nT2/3 : 14,4 MVA\nT4   : 25,2 MVA\nT5   : 32 MVA",
          },
          { no: "2", key: "td_2", item: "Suhu Top Oli (≤ 70 °C)" },
          { no: "3", key: "td_3", item: "Suhu Belitan HV (22) (≤70°C)" },
          { no: "4", key: "td_4", item: "Suhu Belitan LV (22) (≤70°C)" },
          { no: "5", key: "td_5", item: "Kondisi Kipas pendingin (menyala)" },
          { no: "6", key: "td_6", item: "kondisi Silica gell Main Tank (orange/biru)" },
          { no: "7", key: "td_7", item: "Kondisi Silica gell OLTC (orange/biru)" },
          { no: "8", key: "td_8", item: "Kondisi MCB tidak TRIP" },
          { no: "9", key: "td_9", item: "Kebocoran Oli Trafo" },
          { no: "10", key: "td_10", item: "Level oli tangki konservator OLTC" },
          { no: "11", key: "td_11", item: "Level oli tangki konservator Maintank" },
        ],
      },
    },
  },
  tm_trafo_distribusi: {
    id: "tm_trafo_distribusi",
    regu: "TRAFO_MINGGUAN",
    type: "HVSG_MONTHLY",
    menuTitle: "Inspeksi Mingguan Trafo Distribusi",
    breadcrumb: "Dashboard / Trafo & Gardu Induk (Mingguan) / Trafo Distribusi",
    sheets: {
      trafo_dist_w: {
        id: "trafo_dist_w",
        label: "Inspeksi Mingguan Trafo Distribusi",
        title: "CHECK LIST",
        subtitle: "INSPEKSI MINGGUAN TRAFO DISTRIBUSI",
        section: "Trafo 70 KV & Switch Gear 6,3 KV",
        periode: "1 X 1 Week",
        dayDate: "November 2026",
        apd: "Catlepack, sepatu safety, helm, kacamata, kaos tangan",
        tools: "Taspen, Grounding meter, Pulpen, kertas Checklist",
        supervisor: "Yunus Palandongan",
        supervisorRole: "Trafo 70 KV & Switch Gear 6,3 KV Jr Officer",
        inspector: "",
        inspectorRole: "Tech Of Trafo 70 KV & Switch Gear 6,3 KV",
        trafoCols: [
          { name: "Trafo Auxiliary", area: "Tonasa 2/3" },
          { name: "Trafo Power Station", area: "Tonasa 2/3" },
          { name: "Trafo Kampus & Perum. Baru", area: "Tonasa 2/3" },
          { name: "Trafo Emergency", area: "Tonasa 5" },
        ],
        trafoRows: [
          { no: "1", key: "dist_1", item: "Suhu Top Oli (≤ 70 °C)" },
          { no: "2", key: "dist_2", item: "Suhu Belitan (≤ 70 °C)" },
          { no: "3", key: "dist_3", item: "Kondisi Kipas pendingin (ON)" },
          { no: "4", key: "dist_4", item: "Kondisi Silica gell Main Tank (orange/biru)" },
          { no: "5", key: "dist_5", item: "Kondisi Silica gell OLTC (orange/biru)" },
          { no: "6", key: "dist_6", item: "Kondisi level Oli" },
          { no: "7", key: "dist_7", item: "Kebocoran Oli" },
          { no: "8", key: "dist_8", item: "Kebersihan Trafo" },
          { no: "9", key: "dist_9", item: "Kebersihan Ruangan" },
        ],
      },
    },
  },
};

const ALL_GROUPS: Record<string, any> = {
  ...PDF_GROUPS,
  ...TRAFO_BULANAN_INLINE,
  ...TRAFO_MINGGUAN_INLINE,
};

interface RecordPayload {
  date: string;
  c: string;
  s: string;
  r: string;
  counter: string;
  cond: Record<string, string>;
  weeks: string[];
  thermo?: Record<string, { cond: string; temp: string }>;
  trafo?: Record<string, string>;
}

interface MetaPayload {
  dayDate: string;
  notifOrder: string;
  section: string;
  period: string;
  notes: string;
  supervisor: string;
  inspector: string;
  supervisorSign?: string;
  inspectorSign?: string;
  colDates?: Record<string, string>;
  savedAt?: string;
}

const emptyRecord = (): RecordPayload => ({
  date: "",
  c: "",
  s: "",
  r: "",
  counter: "",
  cond: { "10": "", "9": "", "8": "", "7": "", "6": "", "5": "", "4": "", "3": "", "2": "", "1": "" },
  weeks: ["", "", "", "", ""],
  thermo: {},
  trafo: {},
});

const THICK = "2.5px solid #000";
const FORM_YEAR = "2026";

const DERMAGA_CONDITION_ITEMS = [
  "1. Kebersihan Insulator",
  "2. Kelengkapan Rambu",
  "3. Anti Climbing",
  "4. Arrester",
  "5. Conductor",
  "6. Sistem Grounding",
  "7. Conection & Heat Shrink",
  "8. Ruang Bebas Penghantar dengan objek disekitar/dibawah",
];

const statusCellStyle = (val: string) => {
  if (val === "V") return "text-emerald-700 bg-emerald-50/70 print:text-black print:bg-transparent";
  if (val === "O") return "text-amber-700 bg-amber-50/80 print:text-black print:bg-transparent";
  if (val === "X") return "text-red-700 bg-red-50/80 print:text-black print:bg-transparent";
  return "text-gray-400 print:text-transparent";
};

const formatDateISO = (d: Date) => {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

const formatDateIndo = (iso: string) => {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  return `${d}/${m}/${y}`;
};

const parseFlexibleDate = (raw: string): Date | null => {
  const s = raw.trim();
  if (!s) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
    const d = new Date(`${s}T00:00:00`);
    return isNaN(d.getTime()) ? null : d;
  }
  const m = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})$/);
  if (m) {
    const day = Number(m[1]);
    const month = Number(m[2]) - 1;
    let year = Number(m[3]);
    if (year < 100) year += 2000;
    const d = new Date(year, month, day);
    return isNaN(d.getTime()) ? null : d;
  }
  return null;
};

/* ============================================================================
- ARSIP: hitung jumlah isian & peta sheetId -> info grup
- ========================================================================== */
const countFilled = (rec: RecordPayload): number => {
  let n = 0;
  if (rec.date) n++;
  if (rec.counter) n++;
  if (rec.c || rec.s || rec.r) n++;
  Object.values(rec.cond || {}).forEach((v) => {
    if (v) n++;
  });
  (rec.weeks || []).forEach((v) => {
    if (v) n++;
  });
  Object.values(rec.trafo || {}).forEach((v) => {
    if (v) n++;
  });
  Object.values(rec.thermo || {}).forEach((c) => {
    if (c.cond || c.temp) n++;
  });
  return n;
};

// Tambahkan helper ini di dekat countFilled
const extractPoorItems = (rec: RecordPayload): string[] => {
  const poor: string[] = [];
  Object.entries(rec.cond || {}).forEach(([k, v]) => {
    if (v === "X") poor.push(`Kondisi #${k}`);
  });
  (rec.weeks || []).forEach((v, i) => {
    if (v === "X") poor.push(`Minggu W${i + 1}`);
  });
  Object.entries(rec.trafo || {}).forEach(([k, v]) => {
    if (v === "X") poor.push(k === "condition" ? "Condition" : k);
  });
  Object.entries(rec.thermo || {}).forEach(([k, cell]) => {
    if (cell?.cond === "X") {
      poor.push(`${k}${cell.temp ? ` (${cell.temp}°C)` : ""}`);
    }
  });
  return poor;
};

// Bulanan & Mingguan Trafo digabung dalam satu regu "TRAFO"
const reguGroupKey = (regu: string) =>
  regu === "TRAFO_BULANAN" || regu === "TRAFO_MINGGUAN" ? "TRAFO" : regu;

const REGU_LABEL: Record<string, string> = {
  SWITCHGEAR: "Regu Switchgear 6,3 kV",
  TRANSMISI: "Regu Transmisi (70 kV & 22 kV)",
  INSTALASI: "Regu Instalasi (380 V & LPJ)",
  TRAFO: "Regu Transformator & Gardu Induk",
};

const SHEET_INDEX: Record<
  string,
  { groupId: string; groupTitle: string; sheetLabel: string; reguKey: string }
> = {};
Object.values(ALL_GROUPS).forEach((g: any) =>
  Object.values(g.sheets).forEach((s: any) => {
    SHEET_INDEX[s.id] = {
      groupId: g.id,
      groupTitle: g.menuTitle,
      sheetLabel: s.label,
      reguKey: reguGroupKey(g.regu),
    };
  })
);

interface AccessLog {
  id: number;
  username: string;
  name: string;
  role: string;
  action: string;
  user_agent: string;
  created_at: string;
}
interface ArchiveEntry {
  reguKey: string;
  fullId: string;
  from: string;
  to: string;
  sheetId: string;
  groupId: string;
  groupTitle: string;
  sheetLabel: string;
  filled: number;
  savedAt?: string;
}

/* ============================================================================
- MODAL KANVAS TANDA TANGAN DIGITAL (Mouse, Touch HP/Tablet, Stylus)
- ========================================================================== */
function SignaturePadModal({
  open,
  title,
  signerName,
  initialDataUrl,
  onClose,
  onSave,
}: {
  open: boolean;
  title: string;
  signerName: string;
  initialDataUrl?: string;
  onClose: () => void;
  onSave: (dataUrl: string) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const [hasStroke, setHasStroke] = useState(false);

  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
    const width = 460;
    const height = 190;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = "#0f172a";
    ctx.clearRect(0, 0, width, height);

    if (initialDataUrl) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, width, height);
        setHasStroke(true);
      };
      img.src = initialDataUrl;
    } else {
      setHasStroke(false);
    }
  }, [open, initialDataUrl]);

  if (!open) return null;

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = 460 / rect.width;
    const scaleY = 190 / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = getCoords(e);
    isDrawingRef.current = true;
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
    if (!hasStroke) setHasStroke(true);
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, 460, 190);
    setHasStroke(false);
  };

  const handleUploadImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx) return;
      const img = new Image();
      img.onload = () => {
        ctx.clearRect(0, 0, 460, 190);
        const ratio = Math.min(440 / img.width, 170 / img.height);
        const w = img.width * ratio;
        const h = img.height * ratio;
        ctx.drawImage(img, (460 - w) / 2, (190 - h) / 2, w, h);
        setHasStroke(true);
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  };

  const handleConfirmSave = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!hasStroke) {
      onSave("");
      onClose();
      return;
    }
    const dataUrl = canvas.toDataURL("image/png");
    onSave(dataUrl);
    onClose();
  };

  return (
    <div className="no-print fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3">
      <div className="bg-white rounded-lg shadow-2xl border border-gray-300 w-full max-w-lg overflow-hidden">
        <div className="bg-[#212529] text-white px-4 py-2.5 flex items-center justify-between">
          <div>
            <div className="text-xs text-gray-300">Tanda Tangan Digital</div>
            <div className="font-bold text-sm">
              {title} {signerName ? `— ${signerName}` : ""}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-300 hover:text-white text-lg px-1.5 cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="p-4 space-y-3">
          <div className="text-xs text-gray-600 flex items-center justify-between">
            <span>Goreskan tanda tangan di kotak bawah (bisa pakai mouse, jari, atau stylus):</span>
          </div>

          <div className="relative border-2 border-dashed border-gray-400 rounded bg-slate-50 overflow-hidden">
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="w-full h-[190px] block touch-none cursor-crosshair"
            />
            {!hasStroke && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs text-gray-400">
                Area Tanda Tangan
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleClear}
                className="px-3 py-1.5 text-xs font-semibold border border-gray-300 rounded hover:bg-[#F7F8F7] cursor-pointer"
              >
                Bersihkan
              </button>
              <label className="px-3 py-1.5 text-xs font-semibold border border-[#86EFAC] text-[#14532D] bg-[#ECFDF3] rounded hover:bg-[#DCFCE7] cursor-pointer">
                Upload Gambar TTD
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleUploadImage}
                  className="hidden"
                />
              </label>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1.5 text-xs font-semibold border border-gray-300 rounded hover:bg-[#F7F8F7] cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmSave}
                className="px-4 py-1.5 text-xs font-bold bg-[#198754] hover:bg-emerald-700 text-white rounded cursor-pointer"
              >
                Simpan Tanda Tangan
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TontrackDashboard() {
  const [activeGroup, setActiveGroup] = useState<string>("tb_panel_proteksi");
  const [activeSubSheets, setActiveSubSheets] = useState<Record<string, string>>({});
  const [records, setRecords] = useState<Record<string, RecordPayload>>({});
  const [metaMap, setMetaMap] = useState<Record<string, MetaPayload>>({});
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // State Login Tiap Regu
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [authChecked, setAuthChecked] = useState<boolean>(false);
  const [loginUsername, setLoginUsername] = useState<string>("");
  const [loginPassword, setLoginPassword] = useState<string>("");
  const [loginError, setLoginError] = useState<string>("");

  // Ref yang selalu menyimpan data terbaru, supaya penyimpanan ke Supabase
  // tidak bergantung pada updater setState (yang tidak dijamin sinkron).
  const recordsRef = useRef<Record<string, RecordPayload>>({});
  const metaRef = useRef<Record<string, MetaPayload>>({});

  // Default: kosong saat prerender, lalu diisi tanggal hari ini di browser
  const [dateFrom, setDateFrom] = useState<string>("");
  const [dateTo, setDateTo] = useState<string>("");

  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [syncStatus, setSyncStatus] = useState<string>("Memuat data...");

  const printSheetRef = useRef<HTMLDivElement | null>(null);
  const unitRowRefs = useRef<(HTMLTableRowElement | null)[]>([]);

  const [sigImgError, setSigImgError] = useState<boolean>(false);
  const [signModalTarget, setSignModalTarget] = useState<"supervisor" | "inspector" | null>(null);

  const [archiveOpen, setArchiveOpen] = useState<boolean>(false);
  const [archiveDate, setArchiveDate] = useState<string>("");

  const [logOpen, setLogOpen] = useState<boolean>(false);
  const [accessLogs, setAccessLogs] = useState<AccessLog[]>([]);
  const [logRole, setLogRole] = useState<string>("ALL");
  const [logLoading, setLogLoading] = useState<boolean>(false);

  const logAccess = useCallback(
    async (user: UserAccount, action: "LOGIN" | "LOGOUT" | "RESUME") => {
      try {
        await supabase.from("access_logs").insert({
          username: user.username,
          name: user.name,
          role: user.role,
          action,
          user_agent: typeof navigator !== "undefined" ? navigator.userAgent : "",
        });
      } catch {
        // jangan ganggu user kalau pencatatan gagal
      }
    },
    []
  );

  const loadAccessLogs = async () => {
    setLogLoading(true);
    const { data } = await supabase
      .from("access_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500);
    setAccessLogs((data as AccessLog[]) || []);
    setLogLoading(false);
  };

  const formatWita = (iso: string) =>
    new Date(iso).toLocaleString("id-ID", { timeZone: "Asia/Makassar", hour12: false }) + " WITA";

  const shortDevice = (ua: string) =>
    /iPhone|iPad/i.test(ua) ? "iOS" : /Android/i.test(ua) ? "Android" : /Windows/i.test(ua) ? "Windows" : /Mac/i.test(ua) ? "Mac" : "Lainnya";

  const filteredLogs = accessLogs.filter((l) => logRole === "ALL" || l.role === logRole);

  useEffect(() => {
    const today = formatDateISO(new Date());
    setDateFrom((prev) => prev || today);
    setDateTo((prev) => prev || today);
    setArchiveDate((prev) => prev || today);
  }, []);

  const [openMenus, setOpenMenus] = useState<{
    SWITCHGEAR: boolean;
    TRANSMISI: boolean;
    INSTALASI: boolean;
    TRAFO: boolean;
  }>({
    SWITCHGEAR: false,
    TRANSMISI: false,
    INSTALASI: false,
    TRAFO: true,
  });

  const [trafoTab, setTrafoTab] = useState<"BULANAN" | "MINGGUAN" | null>("BULANAN");

  // Cek sesi login tersimpan di browser
  useEffect(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      if (saved) {
        const parsed: UserAccount = JSON.parse(saved);
        setCurrentUser(parsed);
        try {
          if (!sessionStorage.getItem("tontrack_logged")) {
            sessionStorage.setItem("tontrack_logged", "1");
            logAccess(parsed, "RESUME");
          }
        } catch {}
        if (parsed.role === "SWITCHGEAR") {
          setOpenMenus({ SWITCHGEAR: true, TRANSMISI: false, INSTALASI: false, TRAFO: false });
          const first = Object.values(ALL_GROUPS).find((g: any) => g.regu === "SWITCHGEAR");
          if (first) setActiveGroup(first.id);
        } else if (parsed.role === "TRANSMISI") {
          setOpenMenus({ SWITCHGEAR: false, TRANSMISI: true, INSTALASI: false, TRAFO: false });
          const first = Object.values(ALL_GROUPS).find(
            (g: any) => g.regu === "TRANSMISI" && g.type !== "THERMOVISI"
          );
          if (first) setActiveGroup(first.id);
        } else if (parsed.role === "INSTALASI") {
          setOpenMenus({ SWITCHGEAR: false, TRANSMISI: false, INSTALASI: true, TRAFO: false });
          const first = Object.values(ALL_GROUPS).find((g: any) => g.regu === "INSTALASI");
          if (first) setActiveGroup(first.id);
        } else if (parsed.role === "TRAFO") {
          setOpenMenus({ SWITCHGEAR: false, TRANSMISI: false, INSTALASI: false, TRAFO: true });
          setTrafoTab("BULANAN");
          setActiveGroup("tb_panel_proteksi");
        }
      }
    } catch {
      // abaikan error parse
    } finally {
      setAuthChecked(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const found = REGU_ACCOUNTS.find(
      (acc) =>
        acc.username.toLowerCase() === loginUsername.trim().toLowerCase() &&
        acc.password.toLowerCase() === loginPassword.trim().toLowerCase()
    );
    if (!found) {
      setLoginError(`Username atau password salah! (u:${loginUsername.trim().length}, p:${loginPassword.trim().length})`);
      return;
    }
    setLoginError("");
    setCurrentUser(found);
    try { sessionStorage.setItem("tontrack_logged", "1"); } catch {}
    logAccess(found, "LOGIN");
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(found));
    } catch {
      // tetap izinkan masuk walau localStorage HP diblokir
    }

    // Arahkan langsung ke menu regu masing-masing
    if (found.role === "SWITCHGEAR") {
      setOpenMenus({ SWITCHGEAR: true, TRANSMISI: false, INSTALASI: false, TRAFO: false });
      const first = Object.values(ALL_GROUPS).find((g: any) => g.regu === "SWITCHGEAR");
      if (first) setActiveGroup(first.id);
    } else if (found.role === "TRANSMISI") {
      setOpenMenus({ SWITCHGEAR: false, TRANSMISI: true, INSTALASI: false, TRAFO: false });
      const first = Object.values(ALL_GROUPS).find(
        (g: any) => g.regu === "TRANSMISI" && g.type !== "THERMOVISI"
      );
      if (first) setActiveGroup(first.id);
    } else if (found.role === "INSTALASI") {
      setOpenMenus({ SWITCHGEAR: false, TRANSMISI: false, INSTALASI: true, TRAFO: false });
      const first = Object.values(ALL_GROUPS).find((g: any) => g.regu === "INSTALASI");
      if (first) setActiveGroup(first.id);
    } else if (found.role === "TRAFO") {
      setOpenMenus({ SWITCHGEAR: false, TRANSMISI: false, INSTALASI: false, TRAFO: true });
      setTrafoTab("BULANAN");
      setActiveGroup("tb_panel_proteksi");
    }
  };

  const handleLogout = () => {
    if (currentUser) logAccess(currentUser, "LOGOUT");
    try { sessionStorage.removeItem("tontrack_logged"); } catch {}
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setCurrentUser(null);
    setLoginUsername("");
    setLoginPassword("");
    setLoginError("");
    setMobileMenuOpen(false);
  };

  const canAccessRegu = (regu: "SWITCHGEAR" | "TRANSMISI" | "INSTALASI" | "TRAFO") =>
    !currentUser || currentUser.role === "ADMIN" || currentUser.role === regu;

  const toggleReguMenu = (key: "SWITCHGEAR" | "TRANSMISI" | "INSTALASI" | "TRAFO") => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    if (isMobile) {
      if (!mobileMenuOpen) {
        setMobileMenuOpen(true);
        setOpenMenus((prev) => ({ ...prev, [key]: true }));
        return;
      }
      setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));
      return;
    }

    if (!sidebarOpen) {
      setSidebarOpen(true);
      setOpenMenus((prev) => ({ ...prev, [key]: true }));
      return;
    }
    setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const pickChecklistMobileSafe = (groupId: string) => {
    setActiveGroup(groupId);
    setMobileMenuOpen(false);
  };

  const applyDatePreset = (preset: "TODAY" | "THIS_WEEK" | "THIS_MONTH" | "LAST_MONTH" | "CLEAR") => {
    const now = new Date();
    if (preset === "CLEAR") {
      setDateFrom("");
      setDateTo("");
      return;
    }
    if (preset === "TODAY") {
      const t = formatDateISO(now);
      setDateFrom(t);
      setDateTo(t);
      return;
    }
    if (preset === "THIS_WEEK") {
      const day = now.getDay();
      const diffToMonday = day === 0 ? -6 : 1 - day;
      const monday = new Date(now);
      monday.setDate(now.getDate() + diffToMonday);
      const sunday = new Date(monday);
      sunday.setDate(monday.getDate() + 6);
      setDateFrom(formatDateISO(monday));
      setDateTo(formatDateISO(sunday));
      return;
    }
    if (preset === "THIS_MONTH") {
      const first = new Date(now.getFullYear(), now.getMonth(), 1);
      const last = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      setDateFrom(formatDateISO(first));
      setDateTo(formatDateISO(last));
      return;
    }
    if (preset === "LAST_MONTH") {
      const first = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      const last = new Date(now.getFullYear(), now.getMonth(), 0);
      setDateFrom(formatDateISO(first));
      setDateTo(formatDateISO(last));
    }
  };

  const grp = ALL_GROUPS[activeGroup] || ALL_GROUPS[Object.keys(ALL_GROUPS)[0]];
  const allSheets = Object.values(grp.sheets) as SheetConfig[];
  const sheetKeys = Object.keys(grp.sheets);

  const isDermaga22kvGroup =
    grp.id.toLowerCase().includes("dermaga") &&
    allSheets.length > 1 &&
    allSheets.some((s) => /22\s*kv/i.test(`${s.title || ""} ${s.subtitle || ""} ${s.label || ""}`));

  const mergedDermagaSheet: SheetConfig | null = isDermaga22kvGroup
    ? (() => {
        const first = allSheets[0];
        const combinedUnits = allSheets.flatMap((s) => s.units || []).map((u, idx) => ({
          ...u,
          no: String(idx + 1),
        }));
        const cleanTitle = (first.title || "CHECK LIST DISTRIBUTION TRANSMISI 22 KV DERMAGA")
          .replace(/\s*\((?:HALAMAN\s*)?\d+\s*OF\s*\d+\)/gi, "")
          .trim();
        const cleanSubtitle = (first.subtitle || "")
          .replace(/\s*\((?:HALAMAN\s*)?\d+\s*OF\s*\d+\)/gi, "")
          .trim();
        return {
          ...first,
          title: cleanTitle,
          subtitle: cleanSubtitle,
          label: cleanTitle,
          conditions:
            first.conditions && first.conditions.length > 0
              ? first.conditions
              : DERMAGA_CONDITION_ITEMS,
          units: combinedUnits,
        };
      })()
    : null;

  const currentSheetId =
    activeSubSheets[grp.id] && grp.sheets[activeSubSheets[grp.id]]
      ? activeSubSheets[grp.id]
      : sheetKeys[0];
  const rawSheet: SheetConfig = mergedDermagaSheet || grp.sheets[currentSheetId];
  const baseSheet: SheetConfig & { apd?: string; tools?: string } =
    grp.id === "trans_plts_t5"
      ? {
          ...rawSheet,
          label: "Check List PLTS Packer 5 Tonasa 5 (2X / WEEK)",
          title: "CHECK LIST PLTS PACKER 5 TONASA 5",
          subtitle: "(2X / WEEK)",
        }
      : rawSheet;

  // Hilangkan poin/kolom 10 (Temperatur Kabel) khusus untuk semua checklist Switchgear -> sisa 9
  const isSwitchgearRegu = grp.regu === "SWITCHGEAR";
  const sheet: SheetConfig & { apd?: string; tools?: string } = isSwitchgearRegu
    ? {
        ...baseSheet,
        condCount: 9,
        col10Type: undefined,
        conditions: (baseSheet.conditions || []).filter(
          (c) => !/^\s*10[\.\)]/i.test(c) && !/temperatur\s*kabel/i.test(c)
        ),
      }
    : baseSheet;

  const availableSheets: SheetConfig[] =
    grp.id === "trans_plts_t5" || mergedDermagaSheet ? [sheet] : (Object.values(grp.sheets) as SheetConfig[]);

  const hasDateRange = Boolean(dateFrom || dateTo);
  const periodPrefix = hasDateRange ? `${dateFrom || "START"}_${dateTo || "END"}::` : "";
  const effectiveSheetId = `${periodPrefix}${sheet.id}`;
  // Satu hari (dari = sampai) ditampilkan sebagai satu tanggal saja
  const rangeDisplayLabel = !hasDateRange
    ? ""
    : dateFrom && dateTo && dateFrom === dateTo
    ? formatDateIndo(dateFrom)
    : `${dateFrom ? formatDateIndo(dateFrom) : "..."} s/d ${dateTo ? formatDateIndo(dateTo) : "..."}`;

  // Kolom DAY / DATE di form: satu tanggal saja, tanpa "s/d"
  const dayDateLabel = formatDateIndo(dateFrom || dateTo);

  const defaultPeriod =
    grp.id === "trans_plts_t5"
      ? "2X / week"
      : grp.regu === "TRAFO_MINGGUAN" || grp.type === "GENSET_WEEKLY"
      ? "1 X 1 Week"
      : "1 X 1 Month";

  const createDefaultMeta = useCallback(
    (): MetaPayload => ({
      dayDate:
        grp.id === "trans_plts_t5"
          ? dayDateLabel || ""
          : dayDateLabel || sheet.dayDate || sheet.periode || "",
      notifOrder: "",
      section: sheet.section || "",
      period: defaultPeriod,
      notes: "",
      supervisor: "",
      inspector: "",
      supervisorSign: "",
      inspectorSign: "",
      colDates: {},
    }),
    [grp.id, dayDateLabel, sheet.dayDate, sheet.periode, sheet.section, defaultPeriod]
  );

  const rawMeta: MetaPayload = metaMap[effectiveSheetId] || createDefaultMeta();
  // Data yang sudah tersimpan dengan format "01/12/2026 s/d 31/12/2026" dirapikan jadi satu tanggal
  const meta: MetaPayload = {
    ...rawMeta,
    dayDate: (rawMeta.dayDate || "").replace(/^(\S+)\s+s\/d\s+\S+$/, "$1"),
  };

  const handleSelectGroup = (groupId: string) => {
    setActiveGroup(groupId);
    setMobileMenuOpen(false);
    const target = ALL_GROUPS[groupId];
    if (!target) return;

    if (target.regu === "SWITCHGEAR") {
      setOpenMenus((prev) => ({ ...prev, SWITCHGEAR: true }));
    } else if (target.regu === "TRANSMISI") {
      setOpenMenus((prev) => ({ ...prev, TRANSMISI: true }));
    } else if (target.regu === "INSTALASI") {
      setOpenMenus((prev) => ({ ...prev, INSTALASI: true }));
    } else if (target.regu === "TRAFO_BULANAN") {
      setOpenMenus((prev) => ({ ...prev, TRAFO: true }));
      setTrafoTab("BULANAN");
    } else if (target.regu === "TRAFO_MINGGUAN") {
      setOpenMenus((prev) => ({ ...prev, TRAFO: true }));
      setTrafoTab("MINGGUAN");
    }
  };

  useEffect(() => {
    async function loadSupabase() {
      try {
        const [{ data: recData, error: recErr }, { data: mData, error: mErr }] = await Promise.all([
          supabase.from("checklist_records").select("*"),
          supabase.from("checklist_meta").select("*"),
        ]);

        if (recErr || mErr) {
          setSyncStatus("Supabase Offline");
          return;
        }

        if (recData) {
          const loadedRecs: Record<string, RecordPayload> = {};
          recData.forEach((row: { record_key: string; payload: RecordPayload }) => {
            loadedRecs[row.record_key] = { ...emptyRecord(), ...row.payload };
          });
          recordsRef.current = loadedRecs;
          setRecords(loadedRecs);
        }

        if (mData) {
          const loadedMeta: Record<string, MetaPayload> = {};
          mData.forEach((row: { sheet_id: string; meta_data?: MetaPayload; payload?: MetaPayload }) => {
            const rawMeta = row.meta_data || row.payload;
            if (rawMeta) {
              loadedMeta[row.sheet_id] = rawMeta;
            }
          });
          metaRef.current = loadedMeta;
          setMetaMap(loadedMeta);
        }

        setSyncStatus("Supabase ✓");
      } catch {
        setSyncStatus("Supabase Offline");
      }
    }
    loadSupabase();
  }, []);
  const currentReguKey = reguGroupKey(grp.regu);

  const currentReguLabel = REGU_LABEL[currentReguKey] || currentReguKey;

  const updateRecord = useCallback(
    async (unitCode: string, updater: (prev: RecordPayload) => RecordPayload) => {
      const rKey = `${effectiveSheetId}::${unitCode}`;
      const prevPayload = recordsRef.current[rKey] || emptyRecord();
      const prevPoor = new Set(extractPoorItems(prevPayload));
      const nextPayload = updater(prevPayload);

      recordsRef.current = { ...recordsRef.current, [rKey]: nextPayload };
      setRecords(recordsRef.current);

      setSyncStatus("Menyimpan...");

      const { error } = await supabase.from("checklist_records").upsert({
        record_key: rKey,
        group_id: grp.id,
        sheet_id: effectiveSheetId,
        unit_code: unitCode,
        payload: nextPayload,
        updated_at: new Date().toISOString(),
      });

      setSyncStatus(error ? "Gagal Simpan" : "Tersimpan ✓");

      // Kirim notifikasi Telegram jika ada status BARU yang berubah menjadi POOR (X)
      if (!error) {
        const newPoor = extractPoorItems(nextPayload).filter((item) => !prevPoor.has(item));

        if (newPoor.length > 0) {
          const currentMeta = metaRef.current[effectiveSheetId];
          fetch("/api/telegram", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              regu: currentReguLabel,
              menuTitle: grp.menuTitle,
              sheetLabel: sheet.label,
              itemLabel: `${unitCode} — ${newPoor.join(", ")}`,
              tanggal: dayDateLabel || currentMeta?.dayDate || "-",
              inspector: currentMeta?.inspector || currentUser?.name || "-",
              catatan: currentMeta?.notes || "",
            }),
          }).catch(() => {
            // abaikan error notif agar penyimpanan checklist tetap lancar
          });
        }
      }
    },
    [effectiveSheetId, grp.id, grp.menuTitle, currentReguLabel, sheet.label, dayDateLabel, currentUser]
  );

  const updateMeta = useCallback(
    async (field: keyof MetaPayload, value: string) => {
      const currentMeta = metaRef.current[effectiveSheetId] || createDefaultMeta();
      const nextMeta: MetaPayload = { ...currentMeta, [field]: value };

      metaRef.current = { ...metaRef.current, [effectiveSheetId]: nextMeta };
      setMetaMap(metaRef.current);

      setSyncStatus("Menyimpan...");

      const { error } = await supabase.from("checklist_meta").upsert({
        sheet_id: effectiveSheetId,
        meta_data: nextMeta,
      });

      setSyncStatus(error ? "Gagal Simpan" : "Tersimpan ✓");
    },
    [effectiveSheetId, createDefaultMeta]
  );

  const [isEditing, setIsEditing] = useState(true);

  const handleDeleteSheet = useCallback(async () => {
    const ok = window.confirm(
      `Yakin ingin menghapus seluruh data form "${sheet.label}" untuk tanggal ${dayDateLabel || effectiveSheetId}? Data yang dihapus tidak bisa dikembalikan.`
    );
    if (!ok) return;

    setSyncStatus("Menghapus...");

    // 1. Hapus semua record item di Supabase untuk sheet_id ini
    const { error: recErr } = await supabase
      .from("checklist_records")
      .delete()
      .eq("sheet_id", effectiveSheetId);

    // 2. Hapus metadata (tanggal, inspector, catatan, dll) di Supabase
    const { error: metaErr } = await supabase
      .from("checklist_meta")
      .delete()
      .eq("sheet_id", effectiveSheetId);

    if (recErr || metaErr) {
      setSyncStatus("Gagal Hapus");
      alert("Gagal menghapus data dari Supabase. Coba lagi.");
      return;
    }

    // 3. Bersihkan state lokal agar tampilan form langsung kosong
    const nextRecords = { ...recordsRef.current };
    Object.keys(nextRecords).forEach((key) => {
      if (key.startsWith(`${effectiveSheetId}::`)) {
        delete nextRecords[key];
      }
    });
    recordsRef.current = nextRecords;
    setRecords(nextRecords);

    const nextMetaMap = { ...metaRef.current };
    delete nextMetaMap[effectiveSheetId];
    metaRef.current = nextMetaMap;
    setMetaMap(nextMetaMap);

    setSyncStatus("Data Dihapus ✓");
    setIsEditing(true);
  }, [effectiveSheetId, sheet.label, dayDateLabel]);

  const updateColDate = useCallback(
    async (areaKey: string, value: string) => {
      const currentMeta = metaRef.current[effectiveSheetId] || createDefaultMeta();
      const nextMeta: MetaPayload = {
        ...currentMeta,
        colDates: { ...(currentMeta.colDates || {}), [areaKey]: value },
      };

      metaRef.current = { ...metaRef.current, [effectiveSheetId]: nextMeta };
      setMetaMap(metaRef.current);

      setSyncStatus("Menyimpan...");
      const { error } = await supabase.from("checklist_meta").upsert({
        sheet_id: effectiveSheetId,
        meta_data: nextMeta,
      });
      setSyncStatus(error ? "Gagal Simpan" : "Tersimpan ✓");
    },
    [effectiveSheetId, createDefaultMeta]
  );

  const handleResetSheet = async () => {
    const periodInfo = hasDateRange ? ` periode (${rangeDisplayLabel})` : "";
    if (!confirm(`Reset semua isian pada lembar "${sheet.label}"${periodInfo}?`)) return;
    setSyncStatus("Mereset...");
    await supabase.from("checklist_records").delete().eq("sheet_id", effectiveSheetId);

    const copy = { ...recordsRef.current };
    Object.keys(copy).forEach((k) => {
      if (k.startsWith(`${effectiveSheetId}::`)) delete copy[k];
    });
    recordsRef.current = copy;
    setRecords(copy);

    setSyncStatus("Direset ✓");
    setMobileMenuOpen(false);
  };

  /* ---------- SIMPAN & ARSIP ---------- */
  const handleSaveSheet = async () => {
    if (!hasDateRange) {
      alert("Pilih tanggal checklist terlebih dahulu (kolom tanggal di atas form).");
      return;
    }
    await updateMeta("savedAt", new Date().toISOString());
  };

  // Arsip hanya menampilkan checklist milik regu yang sedang dibuka

  const archiveEntries = useMemo<ArchiveEntry[]>(() => {
    const map = new Map<string, ArchiveEntry>();

    const ensure = (fullId: string): ArchiveEntry | null => {
      const sep = fullId.indexOf("::");
      if (sep < 0) return null; // data lama tanpa tanggal
      const [a, b] = fullId.slice(0, sep).split("_");
      const sheetId = fullId.slice(sep + 2);
      const info = SHEET_INDEX[sheetId];
      if (!info) return null;
      if (info.reguKey !== currentReguKey) return null;
      const from = a === "START" ? "" : a;
      const to = b === "END" ? "" : b;
      if (from && from > archiveDate) return null;
      if (to && to < archiveDate) return null;
      if (!map.has(fullId)) {
        map.set(fullId, { fullId, from, to, sheetId, ...info, filled: 0 });
      }
      return map.get(fullId)!;
    };

    Object.entries(records).forEach(([key, rec]) => {
      const i1 = key.indexOf("::");
      const i2 = key.indexOf("::", i1 + 2);
      if (i1 < 0 || i2 < 0) return;
      const e = ensure(key.slice(0, i2));
      if (e) e.filled += countFilled(rec);
    });

    Object.entries(metaMap).forEach(([fullId, m]) => {
      const e = ensure(fullId);
      if (e && m.savedAt) e.savedAt = m.savedAt;
    });

    return Array.from(map.values())
      .filter((e) => e.filled > 0 || e.savedAt)
      .sort((x, y) => x.groupTitle.localeCompare(y.groupTitle));
  }, [records, metaMap, archiveDate, currentReguKey]);

  const openArchiveEntry = (e: ArchiveEntry, printAfter = false) => {
    handleSelectGroup(e.groupId);
    setActiveSubSheets((prev) => ({ ...prev, [e.groupId]: e.sheetId }));
    setDateFrom(e.from);
    setDateTo(e.to);
    setStatusFilter("ALL");
    setSearchQuery("");
    setArchiveOpen(false);
    if (typeof window !== "undefined") window.scrollTo({ top: 0 });
    if (printAfter) setTimeout(() => window.print(), 600);
  };

  const isRowWithinDateRange = (rowDateStr: string) => {
    if (!hasDateRange || !rowDateStr.trim()) return true;
    const parsed = parseFlexibleDate(rowDateStr);
    if (!parsed) return true;
    if (dateFrom) {
      const fromD = new Date(`${dateFrom}T00:00:00`);
      if (parsed < fromD) return false;
    }
    if (dateTo) {
      const toD = new Date(`${dateTo}T23:59:59`);
      if (parsed > toD) return false;
    }
    return true;
  };

  const totalCondCols = sheet.condCount || 10;

  const handleFillRowGoodStandard = (unitCode: string) => {
    updateRecord(unitCode, (prev) => {
      const nextCond = { ...prev.cond };
      for (let num = 1; num <= totalCondCols; num++) {
        if (num === 10 && sheet.col10Type === "TEMP") continue;
        nextCond[String(num)] = "V";
      }
      return {
        ...prev,
        date: prev.date || (dateFrom ? formatDateIndo(dateFrom) : ""),
        c: prev.c || "V",
        cond: nextCond,
      };
    });
  };

  const handleFillRowGoodGenset = (itemKey: string) => {
    updateRecord(itemKey, (prev) => ({
      ...prev,
      weeks: ["V", "V", "V", "V", "V"],
    }));
  };

  const handleFillRowGoodThermo = (rowKey: string) => {
    const targets = sheet.thermoTargets || [];
    updateRecord(rowKey, (prev) => {
      const nextThermo = { ...(prev.thermo || {}) };
      targets.forEach((t) => {
        nextThermo[t] = { cond: "V", temp: nextThermo[t]?.temp || "" };
      });
      return { ...prev, thermo: nextThermo };
    });
  };

  const handleFillRowGoodTrafo = (rowKey: string) => {
    const cols = sheet.trafoCols || [];
    updateRecord(rowKey, (prev) => {
      const nextTrafo = { ...(prev.trafo || {}) };
      cols.forEach((c) => {
        nextTrafo[c.name] = "V";
      });
      return { ...prev, trafo: nextTrafo };
    });
  };

  let totalRows = 0,
    goodCount = 0,
    fairCount = 0,
    poorCount = 0;

  if (grp.type === "GENSET_WEEKLY") {
    const items = sheet.items || [];
    totalRows = items.length;
    items.forEach((it) => {
      const rec = records[`${effectiveSheetId}::ITEM_${it.no}`];
      if (rec?.weeks) {
        rec.weeks.forEach((v) => {
          if (v === "V") goodCount++;
          else if (v === "O") fairCount++;
          else if (v === "X") poorCount++;
        });
      }
    });
  } else if (grp.type === "THERMOVISI") {
    const rows = sheet.thermoRows || [];
    totalRows = rows.length;
    rows.forEach((r, idx) => {
      const rec = records[`${effectiveSheetId}::THERMO_${idx}`];
      if (rec?.thermo) {
        Object.values(rec.thermo).forEach((cell) => {
          if (cell.cond === "V") goodCount++;
          else if (cell.cond === "O") fairCount++;
          else if (cell.cond === "X") poorCount++;
        });
      }
    });
  } else if (
    grp.type === "TRAFO_WEEKLY" ||
    grp.type === "LIGHTNING_ARRESTER" ||
    grp.type === "HVSG_MONTHLY"
  ) {
    const rows: any[] = sheet.trafoRows || [];
    totalRows = rows.length;
    rows.forEach((r) => {
      const prefix = grp.type === "LIGHTNING_ARRESTER" ? "LA" : "TRAFO";
      const rec = records[`${effectiveSheetId}::${prefix}_${r.key || r.no}`];
      if (rec?.trafo) {
        Object.values(rec.trafo).forEach((v) => {
          if (v === "V") goodCount++;
          else if (v === "O") fairCount++;
          else if (v === "X") poorCount++;
        });
      }
    });
  } else {
    const units = sheet.units || [];
    totalRows = units.length;
    units.forEach((u) => {
      const rec = records[`${effectiveSheetId}::${u.unit}`];
      if (rec) {
        for (let c = 1; c <= totalCondCols; c++) {
          if (c === 10 && sheet.col10Type === "TEMP") continue;
          const v = rec.cond[String(c)] || "";
          if (v === "V") goodCount++;
          else if (v === "O") fairCount++;
          else if (v === "X") poorCount++;
        }
      }
    });
  }

  const q = searchQuery.trim().toLowerCase();
  const switchgearGroups = Object.values(ALL_GROUPS).filter((g) => g.regu === "SWITCHGEAR");
  const transmisiGroups = Object.values(ALL_GROUPS).filter(
    (g) => g.regu === "TRANSMISI" && g.type !== "THERMOVISI"
  );
  const instalasiGroups = Object.values(ALL_GROUPS).filter((g) => g.regu === "INSTALASI");
  const trafoBulananGroups = Object.values(ALL_GROUPS).filter((g) => g.regu === "TRAFO_BULANAN");
  const trafoMingguanGroups = Object.values(ALL_GROUPS).filter((g) => g.regu === "TRAFO_MINGGUAN");

  const isTrafoActive = grp.regu === "TRAFO_BULANAN" || grp.regu === "TRAFO_MINGGUAN";

  const currentReguGroups = (() => {
    switch (grp.regu) {
      case "TRANSMISI":
        return transmisiGroups;
      case "INSTALASI":
        return instalasiGroups;
      case "TRAFO_BULANAN":
        return trafoBulananGroups;
      case "TRAFO_MINGGUAN":
        return trafoMingguanGroups;
      default:
        return switchgearGroups;
    }
  })();

  const reguBadge = () => {
    switch (grp.regu) {
      case "TRANSMISI":
        return { label: "REGU TRANSMISI", cls: "bg-cyan-100 text-cyan-800 border border-cyan-300" };
      case "INSTALASI":
        return { label: "REGU INSTALASI", cls: "bg-emerald-100 text-emerald-800 border border-emerald-300" };
      case "TRAFO_BULANAN":
        return { label: "TRAFO / GARDU INDUK — BULANAN", cls: "bg-purple-100 text-purple-800 border border-purple-300" };
      case "TRAFO_MINGGUAN":
        return { label: "TRAFO / GARDU INDUK — MINGGUAN", cls: "bg-orange-100 text-orange-800 border border-orange-300" };
      default:
        return { label: "REGU SWITCHGEAR", cls: "bg-[#DCFCE7] text-blue-800 border border-[#86EFAC]" };
    }
  };

  const isLpjSheet = grp.id === "inst_lpj";
  const showDateCol = !sheet.noDateCol && !isLpjSheet;
  const showCounterCol = !sheet.noCounter && !isLpjSheet;
  const leftSideColSpan =
    1 + (showDateCol ? 1 : 0) + 1 + 3 + (showCounterCol ? 1 : 0);

  const condNumbers = Array.from({ length: totalCondCols }, (_, i) => totalCondCols - i);
  const isTrafoSheet = grp.type === "TRAFO_WEEKLY";

  const formTitle = (() => {
    const t = (sheet.title || "").trim();
    const st = (sheet.subtitle || "").trim();
    if (isTrafoSheet) return `CHECK LIST ${st}`.trim();
    if (!st || t.toUpperCase().includes(st.toUpperCase())) return t;
    return `${t} ${st}`.trim();
  })();

  const supervisorValue = meta.supervisor ?? "";
  const inspectorValue = meta.inspector ?? "";
  const supervisorRoleText = sheet.supervisorRole || (isTrafoSheet ? "Spv Of Instalation Maint" : "");
  const inspectorRoleText = sheet.inspectorRole || (isTrafoSheet ? "Tech of Instalation Maint" : "");

  const pageMatch = `${sheet.label || ""} ${sheet.title || ""} ${sheet.subtitle || ""} ${sheet.formNo || ""}`.match(
    /\((?:HALAMAN\s+)?(\d+)\s+OF\s+(\d+)\)/i
  );
  const isContinuationPage = Boolean(pageMatch && Number(pageMatch[1]) > 1);
  const isNonFinalMultiPage =
    grp.id !== "trans_plts_t5" &&
    !mergedDermagaSheet &&
    Boolean(pageMatch && Number(pageMatch[1]) < Number(pageMatch[2]));

  const visibleUnits = (sheet.units || []).filter((u) => {
    const rec = records[`${effectiveSheetId}::${u.unit}`] || emptyRecord();
    if (statusFilter !== "ALL" && !Object.values(rec.cond).includes(statusFilter)) return false;
    if (q && !`${u.unit} ${u.desc} ${rec.counter}`.toLowerCase().includes(q)) return false;
    if (showDateCol && !isRowWithinDateRange(rec.date)) return false;
    return true;
  });

  /* ============================================================================
- AUTO-FIT CETAK
- ========================================================================== */
  const printFit = (() => {
    const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
    const landscape = grp.type === "THERMOVISI";
    const pageH = landscape ? 640 : 980;

    let rows = 0;
    let tableHead = 28;
    let extra = 0;
    let condPx = 0;
    let minRow = 10;

    if (grp.type === "GENSET_WEEKLY") {
      rows = (sheet.items || []).length;
      tableHead = 34;
    } else if (grp.type === "THERMOVISI") {
      rows = (sheet.thermoRows || []).length;
      tableHead = 36;
      minRow = 22;
    } else if (grp.type === "LIGHTNING_ARRESTER") {
      rows = (sheet.trafoRows || []).length;
      tableHead = 38;
      extra = sheet.tools ? 14 : 0;
    } else if (grp.type === "HVSG_MONTHLY") {
      rows = (sheet.trafoRows || []).length;
      tableHead = 42;
      extra = (sheet.apd ? 14 : 0) + (sheet.tools ? 14 : 0);
    } else if (grp.type === "TRAFO_WEEKLY") {
      rows = (sheet.trafoRows || []).length;
      tableHead = 42;
    } else {
      rows = visibleUnits.length;
      condPx = isContinuationPage ? 0 : (sheet.conditions || []).length * 12;
    }

    const topPx = isContinuationPage ? 12 : 150;
    const bottomPx = isNonFinalMultiPage ? 40 : 130;
    const overhead = topPx + extra + tableHead + condPx + bottomPx;

    const n = Math.max(rows, 1);
    const fillPage = isLpjSheet;
    const rowH = clamp(
      Math.floor(((pageH - overhead) / n) * (fillPage ? 0.92 : 1)),
      minRow,
      fillPage ? 120 : 32
    );
    const pf =
      Math.round(clamp(rowH * 0.62, 7, fillPage ? 12 : n <= 12 ? 11 : 9.5) * 10) / 10;
    const estH = overhead + n * rowH;
    const zoom = estH > pageH ? Math.round((pageH / estH) * 1000) / 1000 : 1;
    return { rowH, pf, zoom };
  })();

  const dermagaPrintPage2Idx = -1;

  const metaRows: {
    label: string;
    field: "dayDate" | "notifOrder" | "section" | "period";
    bold?: boolean;
  }[] = [
    { label: "DAY / DATE", field: "dayDate" },
    { label: "NOTIFICATION / ORDER", field: "notifOrder" },
    { label: "SECTION", field: "section", bold: true },
    { label: "PERIODE", field: "period" },
  ];

  const legendBox = (sym: React.ReactNode, text: string) => (
    <div key={text} className="flex items-center gap-1.5 print:gap-1">
      <span className="inline-flex w-6 h-[18px] print:w-3.5 print:h-[11px] items-center justify-center border border-black font-bold text-[11px] print:text-[8.5px] leading-none">
        {sym}
      </span>
      <span className="font-semibold print:text-[9px] leading-none">{text}</span>
    </div>
  );

  const renderConditionRows = (conds: string[], keyPrefix: string) => {
    return conds.map((condText, idx) => {
      const r = idx + 1;
      const isFirstRow = idx === 0;
      return (
        <tr key={`${keyPrefix}-${idx}`}>
          {isFirstRow && (
            <td
              rowSpan={conds.length}
              className="edge-l w-7 print:w-[20px] p-0 text-center align-middle"
              style={{
                border: "none",
                borderTop: "1px solid #000",
                borderRight: "1px solid #000",
                borderBottom: "1px solid #000",
              }}
            >
              <div
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                className="mx-auto tracking-wider text-[10px] print:text-[7px] font-bold py-1.5 print:py-0.5 leading-none"
              >
                CONDITION
              </div>
            </td>
          )}
          <td
            colSpan={leftSideColSpan}
            className="px-1.5 py-[2.5px] print:px-1 print:py-[0.5px] align-bottom leading-snug print:leading-[1.05]"
            style={{
              border: "none",
              ...(isFirstRow ? { borderTop: "1px solid #000" } : {}),
              borderBottom: "1px solid #000",
            }}
          >
            {condText}
          </td>
          {condNumbers.map((num) => (
            <td
              key={num}
              className={`w-7 print:w-[19px] ${num === 1 ? "edge-r-print" : ""}`}
              style={{
                border: "none",
                ...(isFirstRow ? { borderTop: "1px solid #000" } : {}),
                borderBottom: num > r ? "1px solid #000" : "none",
                borderRight: num >= 2 && num <= r ? "1px solid #000" : "none",
              }}
            />
          ))}
          <td
            className="no-print edge-r"
            style={{ border: "none", ...(isFirstRow ? { borderTop: "1px solid #000" } : {}) }}
          />
        </tr>
      );
    });
  };

  const renderStandardColGroup = () => (
    <colgroup>
      <col className="print:w-[20px]" />
      <col className={isLpjSheet ? "w-56 print:w-[170px]" : "print:w-[72px]"} />
      {showDateCol && <col className="print:w-[54px]" />}
      <col />
      <col className="print:w-[24px]" />
      <col className="print:w-[24px]" />
      <col className="print:w-[24px]" />
      {showCounterCol && <col className="print:w-[40px]" />}
      {condNumbers.map((num) => (
        <col key={num} className="print:w-[19px]" />
      ))}
      <col className="no-print" />
    </colgroup>
  );

  const renderStandardTableHeader = () => (
    <>
      <tr className="bg-white font-bold text-center">
        <th rowSpan={2} className="edge-l py-1.5 px-0.5 w-7 print:w-[20px]">
          NO.
        </th>
        <th
          rowSpan={2}
          className={`py-1.5 px-2 ${isLpjSheet ? "w-56 print:w-[170px]" : "w-36 print:w-[82px]"}`}
        >
          {isLpjSheet ? "INSPECTION AREA" : sheet.unitColLabel || "TAG NUMBER"}
        </th>
        {showDateCol && (
          <th rowSpan={2} className="py-1.5 px-1 w-20 print:w-[54px]">
            DATE
          </th>
        )}
        <th rowSpan={2} className="py-1.5 px-2 text-center">
          {isLpjSheet ? "QUANTITY" : sheet.descColLabel || "DESCRIPTION"}
        </th>
        <th
          colSpan={3}
          className="py-1 px-0.5 w-[72px] print:w-[48px]"
          style={{ borderTop: THICK, borderLeft: THICK, borderRight: THICK }}
        >
          ACTIVITY
        </th>
        {showCounterCol && (
          <th rowSpan={2} className="py-1.5 px-1 w-14 print:w-[38px]">
            COUNTER
          </th>
        )}
        {condNumbers.map((num) => (
          <th
            key={num}
            rowSpan={2}
            className={`py-1 w-7 print:w-[19px] align-bottom ${num === 1 ? "edge-r-print" : ""}`}
          >
            {num}
          </th>
        ))}
        <th rowSpan={2} className="no-print edge-r py-1.5 px-1 w-14 bg-emerald-50 text-emerald-800">
          AKSI
        </th>
      </tr>
      <tr className="bg-white font-bold text-center">
        <th className="py-1 w-6 print:w-[16px]" style={{ borderLeft: THICK }}>
          C
        </th>
        <th className="py-1 w-6 print:w-[16px]">S</th>
        <th className="py-1 w-6 print:w-[16px]" style={{ borderRight: THICK }}>
          R
        </th>
      </tr>
    </>
  );

  const renderUnitRows = (
    unitsSlice: typeof visibleUnits,
    startIndex: number,
    isFinalSlice: boolean
  ) => {
    return unitsSlice.map((u, idx) => {
      const vi = startIndex + idx;
      const isLast = isFinalSlice && idx === unitsSlice.length - 1;
      const rec = records[`${effectiveSheetId}::${u.unit}`] || emptyRecord();
      const csrStyle = (csr: "c" | "s" | "r"): React.CSSProperties => ({
        ...(csr === "c" ? { borderLeft: THICK } : {}),
        ...(csr === "r" ? { borderRight: THICK } : {}),
        ...(isLast ? { borderBottom: THICK } : {}),
      });

      return (
        <tr
          key={u.unit}
          ref={(el) => {
            unitRowRefs.current[vi] = el;
          }}
          className="hover:bg-slate-50 print-row"
        >
          <td className="edge-l py-1 px-0.5 text-center">{u.no}</td>
          <td className="py-1 px-2 font-medium">{u.unit}</td>
          {showDateCol && (
            <td className="p-0">
              <input
                type="text"
                value={rec.date}
                onChange={(e) =>
                  updateRecord(u.unit, (prev) => ({ ...prev, date: e.target.value }))
                }
                className="w-full h-6 text-center font-semibold bg-transparent outline-none"
              />
            </td>
          )}
          <td className={isLpjSheet ? "py-1 px-2 text-center font-semibold" : "py-1 px-2"}>
            {u.desc}
          </td>
          {(["c", "s", "r"] as const).map((csr) => {
            const val = rec[csr];
            return (
              <td
                key={csr}
                style={csrStyle(csr)}
                className={`p-0 text-center ${
                  val === "V" ? "text-black font-extrabold" : "text-gray-400 print:text-transparent"
                }`}
              >
                <select
                  value={val}
                  onChange={(e) =>
                    updateRecord(u.unit, (prev) => ({ ...prev, [csr]: e.target.value }))
                  }
                  className="appearance-none w-full h-6 text-center font-bold bg-transparent outline-none cursor-pointer"
                >
                  <option value="">·</option>
                  <option value="V">&#10003;</option>
                </select>
              </td>
            );
          })}
          {showCounterCol && (
            <td className="p-0">
              <input
                type="text"
                value={rec.counter}
                onChange={(e) =>
                  updateRecord(u.unit, (prev) => ({ ...prev, counter: e.target.value }))
                }
                className="w-full h-6 text-center font-semibold bg-transparent outline-none"
              />
            </td>
          )}
          {condNumbers.map((num) => {
            const condVal = rec.cond[String(num)] || "";
            const isTemp = num === 10 && sheet.col10Type === "TEMP";
            return (
              <td
                key={num}
                className={`p-0 text-center ${num === 1 ? "edge-r-print" : ""} ${
                  isTemp ? "" : statusCellStyle(condVal)
                }`}
              >
                {isTemp ? (
                  <input
                    type="text"
                    value={condVal}
                    onChange={(e) =>
                      updateRecord(u.unit, (prev) => ({
                        ...prev,
                        cond: { ...prev.cond, "10": e.target.value },
                      }))
                    }
                    placeholder="°C"
                    className="w-full h-6 text-center font-semibold bg-transparent outline-none"
                  />
                ) : (
                  <select
                    value={condVal}
                    onChange={(e) =>
                      updateRecord(u.unit, (prev) => ({
                        ...prev,
                        cond: { ...prev.cond, [String(num)]: e.target.value },
                      }))
                    }
                    className="appearance-none w-full h-6 text-center font-bold bg-transparent outline-none cursor-pointer"
                  >
                    <option value="">·</option>
                    <option value="V">&#10003;</option>
                    <option value="O">O</option>
                    <option value="X">X</option>
                  </select>
                )}
              </td>
            );
          })}
          <td className="no-print edge-r p-0.5 text-center">
            <button
              type="button"
              onClick={() => handleFillRowGoodStandard(u.unit)}
              className="px-1.5 py-0.5 text-[10px] font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded cursor-pointer"
            >
              &#10003; All
            </button>
          </td>
        </tr>
      );
    });
  };

  const renderFormTop = () => {
    if (isContinuationPage) return null;

    return (
      <div className="print-top">
        <div className="flex items-center justify-between pl-2 pr-3 sm:pl-3 sm:pr-4 pt-0.5 pb-0 -mt-1 gap-3 print:pt-1.5 print:pb-0.5 print:mt-0 print:px-2">
          <div className="flex items-center gap-2.5 print:gap-2 print:translate-y-1 min-w-0">
            <img
              src="/logo-tonasa.jpg"
              alt="Logo PT Semen Tonasa"
              className="w-28 h-28 sm:w-32 sm:h-32 print:w-14 print:h-14 print:my-0 object-contain shrink-0"
            />
            <span className="text-[12px] sm:text-[13px] print:text-[13px] font-normal text-gray-800 whitespace-nowrap">
              PT Semen Tonasa
            </span>
          </div>

          <div className="flex items-center justify-end shrink-0">
            {!sigImgError ? (
              <img
                src="/logo%20sig.png"
                alt="Logo SIG"
                onError={() => setSigImgError(true)}
                className="h-11 sm:h-14 print:h-10 w-auto object-contain shrink-0"
              />
            ) : (
              <svg
                viewBox="8 2 124 54"
                className="h-11 sm:h-14 print:h-10 w-auto shrink-0"
                aria-label="Logo SIG"
              >
                <polygon points="70,3 54,17 61,17 70,9 79,17 86,17" fill="#dc2626" />
                <text
                  x="70"
                  y="51"
                  textAnchor="middle"
                  fill="#111111"
                  fontFamily="Arial Black, Impact, sans-serif"
                  fontWeight="900"
                  fontSize="38"
                  letterSpacing="2"
                >
                  SIG
                </text>
              </svg>
            )}
          </div>
        </div>

        <div className="text-center font-bold underline text-[17px] sm:text-[19px] print:text-[14px] leading-snug print:leading-tight pt-0 pb-0.5 print:pb-1 px-3 -mt-6 sm:-mt-7 print:mt-0">
          {formTitle}
        </div>

        <div className="grid grid-cols-[1fr_auto] gap-4 print:gap-2 px-3 sm:px-4 pt-0.5 pb-2 print:px-2 print:py-0.5 text-[12px] print:text-[9px]">
          <div className="space-y-[3px] print:space-y-0 min-w-0">
            {metaRows.map((row) => (
              <div key={row.field} className="flex items-baseline min-w-0">
                <span className="w-[165px] sm:w-[175px] print:w-[122px] shrink-0 whitespace-nowrap">
                  {row.label}
                </span>
                <span className="mr-1.5 print:mr-1 shrink-0">:</span>
                <input
                  type="text"
                  value={meta[row.field] ?? ""}
                  onChange={(e) => updateMeta(row.field, e.target.value)}
                  className={`meta-input flex-1 min-w-0 bg-transparent outline-none border-b border-dashed border-gray-300 print:border-transparent ${
                    row.bold ? "font-bold uppercase" : ""
                  }`}
                />
              </div>
            ))}
          </div>

          <div className="flex gap-6 print:gap-2.5 pr-1 print:pr-0 shrink-0">
            {!isTrafoSheet && (
              <div>
                <div className="font-bold mb-1 print:mb-0.5 print:text-[8.5px] leading-none">
                  ACTIVITY
                </div>
                <div className="space-y-[3px] print:space-y-[0.5px]">
                  {legendBox("C", "CLEANING")}
                  {legendBox("S", "SERVICE")}
                  {legendBox("R", "REPLACE")}
                </div>
              </div>
            )}
            <div>
              <div className="font-bold mb-1 print:mb-0.5 print:text-[8.5px] leading-none">
                CONDITION
              </div>
              <div className="space-y-[3px] print:space-y-[0.5px]">
                {legendBox("X", "POOR")}
                {legendBox("O", "FAIR")}
                {legendBox(<>&#10003;</>, "GOOD")}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderSignBlock = (
    title: string,
    value: string,
    field: "supervisor" | "inspector",
    role: string
  ) => {
    const signDataUrl = field === "supervisor" ? meta.supervisorSign : meta.inspectorSign;
    const signFieldKey = field === "supervisor" ? "supervisorSign" : "inspectorSign";
    const placeholderText =
      field === "supervisor" ? "Ketik Nama Supervisor..." : "Ketik Nama Inspector...";

    return (
      <div className="flex flex-col items-center print-sign-col">
        <div className="print:text-[9px] leading-tight">{title}</div>

        <div className="relative h-20 print:h-6 w-full max-w-[260px] flex flex-col items-center justify-center my-1 print:my-0">
          {signDataUrl ? (
            <div className="relative group w-full h-full flex items-center justify-center">
              <img
                src={signDataUrl}
                alt={`Tanda tangan ${title}`}
                onClick={() => setSignModalTarget(field)}
                title="Klik untuk mengubah tanda tangan"
                className="max-h-20 print:max-h-6 max-w-[240px] object-contain cursor-pointer"
              />
              <div className="no-print absolute -top-1 right-0 flex gap-1 opacity-90 group-hover:opacity-100">
                <button
                  type="button"
                  onClick={() => setSignModalTarget(field)}
                  className="bg-[#166534] text-white text-[10px] px-1.5 py-0.5 rounded shadow cursor-pointer"
                >
                  Ubah
                </button>
                <button
                  type="button"
                  onClick={() => updateMeta(signFieldKey, "")}
                  className="bg-red-600 text-white text-[10px] px-1.5 py-0.5 rounded shadow cursor-pointer"
                >
                  Hapus
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setSignModalTarget(field)}
              className="no-print border border-dashed border-gray-400 hover:border-[#166534] hover:bg-[#ECFDF3]/60 text-gray-500 hover:text-[#14532D] rounded px-3 py-2 text-[11px] font-medium transition cursor-pointer"
            >
              &#9997; Klik untuk Tanda Tangan Digital
            </button>
          )}
        </div>

        <input
          type="text"
          value={value}
          onChange={(e) => updateMeta(field, e.target.value)}
          placeholder={placeholderText}
          className="meta-input block mx-auto w-full max-w-[260px] text-center font-bold underline bg-transparent border-b border-dashed border-gray-300 focus:border-[#166534] focus:bg-yellow-50/60 outline-none print:border-transparent print:bg-transparent"
        />
        <div className="print:text-[8.5px] leading-tight">{role}</div>
      </div>
    );
  };

  const renderFormBottom = () => (
    <div className="print-bottom text-[12px] print:text-[9px]">
      <div className="px-3 sm:px-4 pt-1 pb-2 print:px-2 print:pt-0.5 print:pb-0.5 flex items-start">
        <span className="shrink-0 whitespace-nowrap font-normal print:text-[9px]">NOTES :</span>
        <textarea
          value={meta.notes}
          onChange={(e) => updateMeta("notes", e.target.value)}
          rows={3}
          placeholder="Tulis catatan di sini (sekitar 3 baris)..."
          className="meta-input notes-textarea flex-1 min-w-0 ml-1.5 h-[62px] min-h-[62px] leading-[20px] print:h-[18px] print:min-h-[18px] print:leading-[9px] bg-transparent outline-none resize-none"
        />
      </div>
      {!isNonFinalMultiPage && (
        <div className="grid grid-cols-2 text-center px-3 sm:px-4 pb-3 pt-1 print:px-2 print:pb-0.5 print:pt-0">
          {renderSignBlock("Supervisor,", supervisorValue, "supervisor", supervisorRoleText)}
          {renderSignBlock("Inspector ,", inspectorValue, "inspector", inspectorRoleText)}
        </div>
      )}
    </div>
  );

  const renderStandardTable = () => {
    const conds = isContinuationPage ? [] : sheet.conditions || [];
    const hasPage2Split =
      isDermaga22kvGroup && dermagaPrintPage2Idx > 0 && dermagaPrintPage2Idx < visibleUnits.length;

    unitRowRefs.current = [];

    if (!hasPage2Split) {
      return (
        <table className="pdf-form w-full text-[11px]">
          {renderStandardColGroup()}
          <tbody>
            {renderConditionRows(conds, "p1-cond")}
            {renderStandardTableHeader()}
            {renderUnitRows(visibleUnits, 0, true)}
          </tbody>
        </table>
      );
    }

    const page1Units = visibleUnits.slice(0, dermagaPrintPage2Idx);
    const page2Units = visibleUnits.slice(dermagaPrintPage2Idx);
    const page2Conds =
      sheet.conditions && sheet.conditions.length > 0
        ? sheet.conditions
        : DERMAGA_CONDITION_ITEMS;

    return (
      <>
        <table className="pdf-form w-full text-[11px]">
          {renderStandardColGroup()}
          <tbody>
            {renderConditionRows(conds, "p1-cond")}
            {renderStandardTableHeader()}
            {renderUnitRows(page1Units, 0, true)}
          </tbody>
        </table>

        <table className="pdf-form w-full text-[11px] print-page2-table">
          {renderStandardColGroup()}
          <tbody>
            {renderConditionRows(page2Conds, "p2-cond")}
            {renderStandardTableHeader()}
            {renderUnitRows(page2Units, dermagaPrintPage2Idx, true)}
          </tbody>
        </table>
      </>
    );
  };

  const renderGensetTable = () => (
    <table className="pdf-form w-full text-[11px]">
      <colgroup>
        <col className="print:w-[28px]" />
        <col />
        <col className="print:w-[110px]" />
        {[0, 1, 2, 3, 4].map((i) => (
          <col key={i} className="print:w-[30px]" />
        ))}
        <col className="print:w-[110px]" />
        <col className="no-print" />
      </colgroup>
      <thead>
        <tr className="bg-[#d9d9d9] font-bold text-center">
          <th rowSpan={2} className="edge-l py-1.5 px-1 w-12">
            NO.
          </th>
          <th rowSpan={2} className="py-1.5 px-2 text-left">
            ITEM PEMERIKSAAN
          </th>
          <th rowSpan={2} className="py-1.5 px-2 w-44">
            STANDARD / PARAMETER
          </th>
          <th colSpan={5} className="py-1 px-1">
            MINGGU KE- (CONDITION)
          </th>
          <th rowSpan={2} className="edge-r-print py-1.5 px-2 w-44">
            KETERANGAN / NILAI
          </th>
          <th rowSpan={2} className="no-print edge-r py-1.5 px-1 w-14 bg-emerald-50 text-emerald-800">
            AKSI
          </th>
        </tr>
        <tr className="bg-[#d9d9d9] font-bold text-center">
          {["W1", "W2", "W3", "W4", "W5"].map((w) => (
            <th key={w} className="py-1 w-11">
              {w}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {(sheet.items || []).map((it, idx) => {
          const itemKey = it.no ? `ITEM_${it.no}` : `ITEM_ROW_${idx}`;
          const rec = records[`${effectiveSheetId}::${itemKey}`] || emptyRecord();
          const itemStandard = (it as any).standard || "";

          if (statusFilter !== "ALL" && !rec.weeks.includes(statusFilter)) return null;
          if (q && !`${it.item} ${itemStandard} ${rec.counter}`.toLowerCase().includes(q)) return null;

          return (
            <tr key={itemKey} className="hover:bg-slate-50 print-row">
              <td className="edge-l py-1 px-1 text-center font-semibold">{it.no}</td>
              <td className="py-1 px-2 font-medium">{it.item}</td>
              <td className="p-0">
                <input
                  type="text"
                  value={rec.s || itemStandard}
                  onChange={(e) =>
                    updateRecord(itemKey, (prev) => ({ ...prev, s: e.target.value }))
                  }
                  placeholder="-"
                  className="w-full h-6 px-2 text-center font-semibold text-gray-700 bg-transparent outline-none"
                />
              </td>
              {[0, 1, 2, 3, 4].map((wIdx) => {
                const wVal = rec.weeks[wIdx] || "";
                return (
                  <td key={wIdx} className={`p-0 text-center ${statusCellStyle(wVal)}`}>
                    <select
                      value={wVal}
                      onChange={(e) =>
                        updateRecord(itemKey, (prev) => {
                          const nextWeeks = [...(prev.weeks || ["", "", "", "", ""])];
                          nextWeeks[wIdx] = e.target.value;
                          return { ...prev, weeks: nextWeeks };
                        })
                      }
                      className="appearance-none w-full h-6 text-center font-bold bg-transparent outline-none cursor-pointer"
                    >
                      <option value="">·</option>
                      <option value="V">&#10003;</option>
                      <option value="O">O</option>
                      <option value="X">X</option>
                    </select>
                  </td>
                );
              })}
              <td className="edge-r-print p-0">
                <input
                  type="text"
                  value={rec.counter}
                  onChange={(e) =>
                    updateRecord(itemKey, (prev) => ({ ...prev, counter: e.target.value }))
                  }
                  placeholder="-"
                  className="w-full h-6 px-2 text-center font-semibold bg-transparent outline-none"
                />
              </td>
              <td className="no-print edge-r p-0.5 text-center">
                <button
                  type="button"
                  onClick={() => handleFillRowGoodGenset(itemKey)}
                  className="px-1.5 py-0.5 text-[10px] font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded cursor-pointer"
                >
                  &#10003; All
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );

  const renderThermoTable = () => {
    const targets = sheet.thermoTargets || [];
    return (
      <table className="pdf-form w-full text-[11px]">
        <colgroup>
          <col className="print:w-[28px]" />
          <col />
          <col className="print:w-[60px]" />
          {targets.map((t) => (
            <React.Fragment key={`cg-${t}`}>
              <col className="print:w-[34px]" />
              <col className="print:w-[40px]" />
            </React.Fragment>
          ))}
          <col className="no-print" />
        </colgroup>
        <thead>
          <tr className="bg-[#d9d9d9] font-bold text-center">
            <th rowSpan={2} className="edge-l py-1.5 px-1 w-12">
              NO.
            </th>
            <th rowSpan={2} className="py-1.5 px-2 text-left min-w-[180px]">
              TITIK PENGUKURAN
            </th>
            <th rowSpan={2} className="py-1.5 px-1 w-24">
              STANDAR
            </th>
            {targets.map((target, ti) => (
              <th
                key={target}
                colSpan={2}
                className={`py-1 px-1 ${ti === targets.length - 1 ? "edge-r-print" : ""}`}
              >
                {target}
              </th>
            ))}
            <th rowSpan={2} className="no-print edge-r py-1.5 px-1 w-14 bg-emerald-50 text-emerald-800">
              AKSI
            </th>
          </tr>
          <tr className="bg-[#d9d9d9] font-bold text-center text-[10px]">
            {targets.map((target, ti) => (
              <React.Fragment key={`${target}-sub`}>
                <th className="py-1 w-10">KOND</th>
                <th className={`py-1 w-12 ${ti === targets.length - 1 ? "edge-r-print" : ""}`}>°C</th>
              </React.Fragment>
            ))}
          </tr>
        </thead>

        <tbody>
          {(sheet.thermoRows || []).map((row, idx) => {
            const rowKey = `THERMO_${idx}`;
            const rec = records[`${effectiveSheetId}::${rowKey}`] || emptyRecord();
            const rowStd = (row as any).std || "";

            if (
              statusFilter !== "ALL" &&
              !Object.values(rec.thermo || {}).some((c) => c.cond === statusFilter)
            ) {
              return null;
            }
            if (q && !`${row.label} ${row.subLabel} ${rowStd}`.toLowerCase().includes(q)) {
              return null;
            }

            return (
              <tr key={rowKey} className="hover:bg-slate-50 print-row">
                <td className="edge-l py-1 px-1 text-center">{idx + 1}</td>
                <td className="py-1 px-2">
                  <div className="font-bold leading-tight">{row.label}</div>
                  {row.subLabel && (
                    <div className="text-[10px] text-gray-600 leading-tight">{row.subLabel}</div>
                  )}
                </td>
                <td className="py-1 px-1 text-center font-semibold">{rowStd}</td>
                {targets.map((target, ti) => {
                  const cell = rec.thermo?.[target] || { cond: "", temp: "" };
                  return (
                    <React.Fragment key={`${rowKey}-${target}`}>
                      <td className={`p-0 text-center ${statusCellStyle(cell.cond)}`}>
                        <select
                          value={cell.cond}
                          onChange={(e) =>
                            updateRecord(rowKey, (prev) => ({
                              ...prev,
                              thermo: {
                                ...(prev.thermo || {}),
                                [target]: { ...cell, cond: e.target.value },
                              },
                            }))
                          }
                          className="appearance-none w-full h-6 text-center font-bold bg-transparent outline-none cursor-pointer"
                        >
                          <option value="">·</option>
                          <option value="V">&#10003;</option>
                          <option value="O">O</option>
                          <option value="X">X</option>
                        </select>
                      </td>
                      <td className={`p-0 ${ti === targets.length - 1 ? "edge-r-print" : ""}`}>
                        <input
                          type="text"
                          value={cell.temp}
                          onChange={(e) =>
                            updateRecord(rowKey, (prev) => ({
                              ...prev,
                              thermo: {
                                ...(prev.thermo || {}),
                                [target]: { ...cell, temp: e.target.value },
                              },
                            }))
                          }
                          placeholder="°C"
                          className="w-full h-6 text-center font-semibold bg-transparent outline-none"
                        />
                      </td>
                    </React.Fragment>
                  );
                })}
                <td className="no-print edge-r p-0.5 text-center">
                  <button
                    type="button"
                    onClick={() => handleFillRowGoodThermo(rowKey)}
                    className="px-1.5 py-0.5 text-[10px] font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded cursor-pointer"
                  >
                    &#10003; All
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    );
  };

  const renderTrafoTable = () => {
    const cols = sheet.trafoCols || [];
    const lastIdx = cols.length - 1;

    const areaGroups: { area: string; cols: typeof cols }[] = [];
    cols.forEach((col) => {
      const areaName = col.area || "";
      const lastGroup = areaGroups[areaGroups.length - 1];
      if (lastGroup && lastGroup.area === areaName) {
        lastGroup.cols.push(col);
      } else {
        areaGroups.push({ area: areaName, cols: [col] });
      }
    });

    const formatTrafoLabel = (name: string) => name.replace(/\s*\(.*\)$/, "").trim();

    return (
      <table className="pdf-form w-full text-[11px]">
        <colgroup>
          <col className="print:w-[28px]" />
          <col />
          {cols.map((c) => (
            <col key={`cg-${c.name}`} className="print:w-[40px]" />
          ))}
          <col className="no-print" />
        </colgroup>
        <thead>
          <tr className="bg-white font-bold text-center">
            <th rowSpan={3} className="edge-l w-12 print:w-[26px] py-1 px-1">
              No.
            </th>
            <th rowSpan={3} className="py-1 px-2 text-center">
              Komponen yang diperiksa
            </th>
            <th colSpan={cols.length} className="edge-r-print py-1 px-1">
              KONDISI
            </th>
            <th rowSpan={3} className="no-print edge-r w-14 py-1 px-1 bg-emerald-50 text-emerald-800">
              Aksi
            </th>
          </tr>
          <tr className="bg-white font-bold text-center">
            {areaGroups.map((group, gi) => (
              <th
                key={`${group.area}-name-${gi}`}
                colSpan={group.cols.length}
                className={`py-1 px-1 ${gi === areaGroups.length - 1 ? "edge-r-print" : ""}`}
              >
                {group.area}
              </th>
            ))}
          </tr>
          <tr className="bg-white font-normal text-center text-[10px] print:text-[7px]">
            {cols.map((col, ci) => (
              <th
                key={col.name}
                className={`py-1 px-1 w-20 print:w-[34px] font-semibold ${ci === lastIdx ? "edge-r-print" : ""}`}
              >
                {formatTrafoLabel(col.name)}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {(sheet.trafoRows || []).map((row) => {
            const rowKey = `TRAFO_${row.no}`;
            const rec = records[`${effectiveSheetId}::${rowKey}`] || emptyRecord();

            if (statusFilter !== "ALL" && !Object.values(rec.trafo || {}).includes(statusFilter)) {
              return null;
            }
            if (q && !row.item.toLowerCase().includes(q)) return null;

            return (
              <tr key={rowKey} className="hover:bg-slate-50 print-row">
                <td className="edge-l py-1.5 px-1 text-center font-semibold">{row.no}</td>
                <td className="py-1.5 px-2 font-medium">{row.item}</td>
                {cols.map((col, ci) => {
                  const val = rec.trafo?.[col.name] || "";
                  return (
                    <td
                      key={`${rowKey}-${col.name}`}
                      className={`p-0 text-center ${ci === lastIdx ? "edge-r-print" : ""} ${statusCellStyle(val)}`}
                    >
                      <select
                        value={val}
                        onChange={(e) =>
                          updateRecord(rowKey, (prev) => ({
                            ...prev,
                            trafo: { ...(prev.trafo || {}), [col.name]: e.target.value },
                          }))
                        }
                        className="appearance-none w-full h-7 text-center font-bold bg-transparent outline-none cursor-pointer"
                      >
                        <option value="">·</option>
                        <option value="V">&#10003;</option>
                        <option value="O">O</option>
                        <option value="X">X</option>
                      </select>
                    </td>
                  );
                })}
                <td className="no-print edge-r p-0.5 text-center">
                  <button
                    type="button"
                    onClick={() => handleFillRowGoodTrafo(rowKey)}
                    title="Isi semua unit menjadi GOOD (✓)"
                    className="px-1.5 py-0.5 text-[10px] font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded cursor-pointer"
                  >
                    &#10003; All
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    );
  };

  const renderLightningArresterTable = () => {
    const inputCols = [
      { key: "r_cnt", label: "R", width: "w-14 print:w-[44px]" },
      { key: "r_ma", label: "mAmp/\npeak", width: "w-14 print:w-[44px]" },
      { key: "s_cnt", label: "S", width: "w-14 print:w-[44px]" },
      { key: "s_ma", label: "mAmp/\npeak", width: "w-14 print:w-[44px]" },
      { key: "t_cnt", label: "T", width: "w-14 print:w-[44px]" },
      { key: "t_ma", label: "mAmp/\npeak", width: "w-14 print:w-[44px]" },
    ];

    return (
      <div>
        {sheet.tools && (
          <div className="px-3 sm:px-4 pb-1 print:px-2 print:pb-0.5 text-[11px] print:text-[8.5px] font-normal">
            Tools: {sheet.tools}
          </div>
        )}
        <table className="pdf-form w-full text-[11px]">
          <colgroup>
            <col className="print:w-[28px]" />
            <col />
            {inputCols.map((c) => (
              <col key={`cg-${c.key}`} className="print:w-[46px]" />
            ))}
            <col className="print:w-[62px]" />
            <col className="no-print" />
          </colgroup>
          <thead>
            <tr className="bg-white font-bold text-center">
              <th rowSpan={2} className="edge-l py-2 px-1 w-10 print:w-[26px] text-[12px] print:text-[9px]">
                No.
              </th>
              <th rowSpan={2} className="py-2 px-2 text-center text-[13px] print:text-[8.5px]">
                EQUIPMENT
              </th>
              <th colSpan={7} className="edge-r-print py-1.5 px-1 text-[13px] print:text-[8.5px]">
                COUNTER
              </th>
              <th rowSpan={2} className="no-print edge-r py-1.5 px-1 w-14 bg-emerald-50 text-emerald-800">
                AKSI
              </th>
            </tr>
            <tr className="bg-white font-bold text-center text-[10px] print:text-[6.5px] leading-tight">
              {inputCols.map((col) => (
                <th key={col.key} className={`py-1 px-0.5 whitespace-pre-line ${col.width}`}>
                  {col.label}
                </th>
              ))}
              <th className="edge-r-print py-1 px-1 w-20 print:w-[58px]">Condition</th>
            </tr>
          </thead>

          <tbody>
            {(sheet.trafoRows || []).map((row) => {
              const rowKey = `LA_${row.no}`;
              const rec = records[`${effectiveSheetId}::${rowKey}`] || emptyRecord();
              const condVal = rec.trafo?.["condition"] || "";

              if (statusFilter !== "ALL" && condVal !== statusFilter) return null;
              if (q && !row.item.toLowerCase().includes(q)) return null;

              return (
                <tr key={rowKey} className="hover:bg-slate-50 print-row">
                  <td className="edge-l py-1 px-1 text-center font-semibold">{row.no}</td>
                  <td className="py-1 px-2 font-medium">{row.item}</td>
                  {inputCols.map((col) => (
                    <td key={col.key} className="p-0">
                      <input
                        type="text"
                        value={rec.trafo?.[col.key] || ""}
                        onChange={(e) =>
                          updateRecord(rowKey, (prev) => ({
                            ...prev,
                            trafo: { ...(prev.trafo || {}), [col.key]: e.target.value },
                          }))
                        }
                        className="w-full h-7 text-center font-semibold bg-transparent outline-none"
                      />
                    </td>
                  ))}
                  <td className={`edge-r-print p-0 text-center ${statusCellStyle(condVal)}`}>
                    <select
                      value={condVal}
                      onChange={(e) =>
                        updateRecord(rowKey, (prev) => ({
                          ...prev,
                          trafo: { ...(prev.trafo || {}), condition: e.target.value },
                        }))
                      }
                      className="appearance-none w-full h-7 text-center font-bold bg-transparent outline-none cursor-pointer"
                    >
                      <option value="">·</option>
                      <option value="V">&#10003;</option>
                      <option value="O">O</option>
                      <option value="X">X</option>
                    </select>
                  </td>
                  <td className="no-print edge-r p-0.5 text-center">
                    <button
                      type="button"
                      onClick={() =>
                        updateRecord(rowKey, (prev) => ({
                          ...prev,
                          trafo: { ...(prev.trafo || {}), condition: "V" },
                        }))
                      }
                      title="Set Condition menjadi GOOD (✓)"
                      className="px-1.5 py-0.5 text-[10px] font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded cursor-pointer"
                    >
                      &#10003; Good
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };

  const renderHvsgMonthlyTable = () => {
    const cols = sheet.trafoCols || [];
    const rows: any[] = sheet.trafoRows || [];
    const lastIdx = cols.length - 1;
    const hasMainSubCol = rows.some((r) => Boolean(r.mainGroup) || Boolean(r.subGroup));
    const hasGroupCol = !hasMainSubCol && rows.some((r) => Boolean(r.group));
    const showColDates = Boolean((sheet as any).showColDates);
    const headerRowSpan = showColDates ? 4 : 3;

    const areaGroups: { area: string; cols: typeof cols }[] = [];
    cols.forEach((col) => {
      const areaName = col.area || "";
      const lastGroup = areaGroups[areaGroups.length - 1];
      if (lastGroup && lastGroup.area === areaName) {
        lastGroup.cols.push(col);
      } else {
        areaGroups.push({ area: areaName, cols: [col] });
      }
    });

    const formatColLabel = (name: string) => name.replace(/\s*\(.*\)$/, "").trim();

    const mainRowSpans: number[] = rows.map((row, idx) => {
      if (!hasMainSubCol) return 1;
      if (idx > 0 && rows[idx - 1].mainGroup === row.mainGroup) return 0;
      let span = 1;
      while (idx + span < rows.length && rows[idx + span].mainGroup === row.mainGroup) span++;
      return span;
    });

    const subRowSpans: number[] = rows.map((row, idx) => {
      if (!hasMainSubCol) return 1;
      if (
        idx > 0 &&
        rows[idx - 1].mainGroup === row.mainGroup &&
        rows[idx - 1].subGroup === row.subGroup
      ) {
        return 0;
      }
      let span = 1;
      while (
        idx + span < rows.length &&
        rows[idx + span].mainGroup === row.mainGroup &&
        rows[idx + span].subGroup === row.subGroup
      ) {
        span++;
      }
      return span;
    });

    const noRowSpans: number[] = rows.map((row, idx) => {
      if (hasMainSubCol) {
        if (
          idx > 0 &&
          rows[idx - 1].mainGroup === row.mainGroup &&
          rows[idx - 1].no === row.no
        ) {
          return 0;
        }
        let span = 1;
        while (
          idx + span < rows.length &&
          rows[idx + span].mainGroup === row.mainGroup &&
          rows[idx + span].no === row.no
        ) {
          span++;
        }
        return span;
      }
      if (!hasGroupCol) return 1;
      if (idx > 0 && rows[idx - 1].no === row.no && rows[idx - 1].group === row.group) return 0;
      let span = 1;
      while (
        idx + span < rows.length &&
        rows[idx + span].no === row.no &&
        rows[idx + span].group === row.group
      ) {
        span++;
      }
      return span;
    });

    const komponenHeaderColSpan = hasMainSubCol ? 3 : hasGroupCol ? 2 : 1;

    return (
      <div>
        {sheet.apd && (
          <div className="px-3 sm:px-4 py-0.5 print:px-2 print:py-[1px] text-[11px] print:text-[8.5px] font-normal border-t border-black">
            APD : {sheet.apd}
          </div>
        )}
        {sheet.tools && (
          <div className="px-3 sm:px-4 py-0.5 print:px-2 print:py-[1px] text-[11px] print:text-[8.5px] font-normal border-t border-black">
            Tools: {sheet.tools}
          </div>
        )}
        <table className="pdf-form w-full text-[11px]">
          <colgroup>
            <col className="print:w-[26px]" />
            {hasMainSubCol && <col className="print:w-[24px]" />}
            {hasMainSubCol && <col className="print:w-[54px]" />}
            {hasGroupCol && <col className="print:w-[70px]" />}
            <col />
            {cols.map((c) => (
              <col key={`cg-${c.name}`} className="print:w-[38px]" />
            ))}
            <col className="no-print" />
          </colgroup>
          <thead>
            <tr className="bg-white font-bold text-center">
              <th
                rowSpan={headerRowSpan}
                className="edge-l w-10 print:w-[24px] py-1.5 px-1 text-[12px] print:text-[9px]"
              >
                No.
              </th>
              <th
                rowSpan={headerRowSpan}
                colSpan={komponenHeaderColSpan}
                className="py-1.5 px-2 text-center text-[13px] print:text-[8.5px]"
              >
                Komponen yang diperiksa
              </th>
              <th colSpan={cols.length} className="edge-r-print py-1 px-1 text-[13px] print:text-[8.5px]">
                KONDISI
              </th>
              <th
                rowSpan={headerRowSpan}
                className="no-print edge-r w-14 py-1 px-1 bg-emerald-50 text-emerald-800"
              >
                Aksi
              </th>
            </tr>

            {showColDates && (
              <tr className="bg-white font-normal text-left">
                {areaGroups.map((group, gi) => (
                  <th
                    key={`${group.area}-date-${gi}`}
                    colSpan={group.cols.length}
                    className={`py-1 px-1.5 text-[11px] print:text-[8px] ${
                      gi === areaGroups.length - 1 ? "edge-r-print" : ""
                    }`}
                  >
                    <div className="flex items-center gap-1">
                      <span className="shrink-0 font-normal">Tanggal:</span>
                      <input
                        type="text"
                        value={meta.colDates?.[group.area] || ""}
                        onChange={(e) => updateColDate(group.area, e.target.value)}
                        placeholder="dd/mm-yyyy"
                        className="w-full min-w-0 bg-transparent outline-none font-semibold text-center"
                      />
                    </div>
                  </th>
                ))}
              </tr>
            )}

            <tr className="bg-white font-bold text-center">
              {areaGroups.map((group, gi) => (
                <th
                  key={`${group.area}-name-${gi}`}
                  colSpan={group.cols.length}
                  className={`py-1 px-1 text-[12px] print:text-[9px] ${
                    gi === areaGroups.length - 1 ? "edge-r-print" : ""
                  }`}
                >
                  {group.area}
                </th>
              ))}
            </tr>
            <tr className="bg-white font-normal text-center text-[10px] print:text-[7px]">
              {cols.map((col, ci) => (
                <th
                  key={col.name}
                  className={`py-1 px-0.5 w-16 print:w-[34px] font-semibold ${
                    ci === lastIdx ? "edge-r-print" : ""
                  }`}
                >
                  {formatColLabel(col.name)}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, idx) => {
              const rowKey = `TRAFO_${row.key || row.no}`;
              const rec = records[`${effectiveSheetId}::${rowKey}`] || emptyRecord();
              const isInputRow =
                row.item.toLowerCase().includes("pencatatan") ||
                row.item.toLowerCase().includes("pemeriksaan tekanan sf 6") ||
                row.item.toLowerCase().includes("tekanan kompressor") ||
                row.item.toLowerCase().includes("pembebanan trafo") ||
                row.item.toLowerCase().includes("suhu ");
              const noSpan = noRowSpans[idx];
              const mainSpan = mainRowSpans[idx];
              const subSpan = subRowSpans[idx];

              if (statusFilter !== "ALL" && !Object.values(rec.trafo || {}).includes(statusFilter)) {
                return null;
              }
              if (
                q &&
                !`${row.mainGroup || ""} ${row.subGroup || ""} ${row.group || ""} ${row.item}`
                  .toLowerCase()
                  .includes(q)
              ) {
                return null;
              }

              return (
                <tr key={rowKey} className="hover:bg-slate-50 print-row">
                  {noSpan > 0 && (
                    <td
                      rowSpan={noSpan}
                      className="edge-l py-1 px-1 text-center font-semibold align-middle"
                    >
                      {row.no}
                    </td>
                  )}
                  {hasMainSubCol && mainSpan > 0 && (
                    <td
                      rowSpan={mainSpan}
                      className="w-10 print:w-[24px] py-1 px-0.5 text-center font-bold align-middle"
                    >
                      <div
                        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                        className="mx-auto tracking-wider"
                      >
                        {row.mainGroup}
                      </div>
                    </td>
                  )}
                  {hasMainSubCol && subSpan > 0 && (
                    <td
                      rowSpan={subSpan}
                      className="w-24 print:w-[54px] py-1 px-1 text-center font-semibold align-middle"
                    >
                      {row.subGroup}
                    </td>
                  )}
                  {hasGroupCol && noSpan > 0 && (
                    <td
                      rowSpan={noSpan}
                      className="w-28 print:w-[68px] py-1 px-2 text-center font-bold align-middle"
                    >
                      {row.group}
                    </td>
                  )}
                  <td
                    className={`py-1 px-2 font-medium whitespace-pre-line ${
                      showColDates ? "text-left" : "text-center"
                    }`}
                  >
                    {row.item}
                  </td>
                  {cols.map((col, ci) => {
                    const val = rec.trafo?.[col.name] || "";
                    return (
                      <td
                        key={`${rowKey}-${col.name}`}
                        className={`p-0 text-center ${ci === lastIdx ? "edge-r-print" : ""} ${
                          isInputRow ? "" : statusCellStyle(val)
                        }`}
                      >
                        {isInputRow ? (
                          <input
                            type="text"
                            value={val}
                            onChange={(e) =>
                              updateRecord(rowKey, (prev) => ({
                                ...prev,
                                trafo: { ...(prev.trafo || {}), [col.name]: e.target.value },
                              }))
                            }
                            className="w-full h-7 text-center font-bold bg-transparent outline-none"
                          />
                        ) : (
                          <select
                            value={val}
                            onChange={(e) =>
                              updateRecord(rowKey, (prev) => ({
                                ...prev,
                                trafo: { ...(prev.trafo || {}), [col.name]: e.target.value },
                              }))
                            }
                            className="appearance-none w-full h-7 text-center font-bold bg-transparent outline-none cursor-pointer"
                          >
                            <option value="">·</option>
                            <option value="V">&#10003;</option>
                            <option value="O">O</option>
                            <option value="X">X</option>
                          </select>
                        )}
                      </td>
                    );
                  })}
                  <td className="no-print edge-r p-0.5 text-center">
                    {!isInputRow && (
                      <button
                        type="button"
                        onClick={() => handleFillRowGoodTrafo(rowKey)}
                        title="Isi semua unit menjadi GOOD (✓)"
                        className="px-1.5 py-0.5 text-[10px] font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded cursor-pointer"
                      >
                        &#10003; All
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };

  // Tampilan loading saat mengecek sesi login
  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#f1f3f6] flex items-center justify-center text-sm text-gray-600">
        Memuat sesi...
      </div>
    );
  }

  // Halaman Login Tiap Regu
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#212529] flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden border border-gray-200">
          <div className="bg-[#181b1f] text-white p-6 text-center">
            <img
              src="/logo-tonasa.jpg"
              alt="Logo PT Semen Tonasa"
              className="w-16 h-16 rounded-full bg-white object-contain p-1 mx-auto mb-3"
            />
            <h1 className="font-bold text-lg">Tontrack Dashboard</h1>
            <p className="text-xs text-gray-400 mt-1">Login sesuai Regu masing-masing</p>
          </div>
          <form onSubmit={handleLogin} className="p-6 space-y-4">
            {loginError && (
              <div className="bg-red-50 border border-red-300 text-red-700 text-xs px-3 py-2 rounded font-semibold">
                {loginError}
              </div>
            )}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Username</label>
              <input
                type="text"
                autoCapitalize="none"
                autoCorrect="off"
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
                placeholder="misal: switchgear / transmisi / instalasi / trafo"
                required
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-black outline-none focus:border-[#166534]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Password</label>
              <input type="password" autoCapitalize="none" autoCorrect="off" spellCheck={false}
                autoComplete="current-password" value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Masukkan password"
                required
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-black outline-none focus:border-[#166534]"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#0d6efd] hover:bg-[#14532D] text-white font-bold py-2.5 rounded text-sm cursor-pointer transition"
            >
              Masuk Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f1f3f6] text-[#212529] font-sans print:bg-white">
      <style jsx global>{`
        table.pdf-form {
          border-collapse: collapse;
          table-layout: fixed;
          width: 100%;
        }
        table.pdf-form th,
        table.pdf-form td {
          border: 1px solid #000000;
          box-sizing: border-box;
        }
        table.pdf-form .edge-l {
          border-left: none !important;
        }
        table.pdf-form .edge-r {
          border-right: none !important;
        }

        @media print {
          @page {
            size: ${grp.type === "THERMOVISI" ? "A4 landscape" : "A4 portrait"};
            margin: 5mm;
          }

          html,
          body {
            width: 100% !important;
            height: auto !important;
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
            overflow: visible !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          *,
          *::before,
          *::after {
            overflow: visible !important;
            overflow-x: visible !important;
            overflow-y: visible !important;
            scrollbar-width: none !important;
          }

          *::-webkit-scrollbar {
            display: none !important;
            width: 0 !important;
            height: 0 !important;
          }

          .no-print {
            display: none !important;
          }

          main,
          section,
          .print-container,
          .print-scroll-wrapper {
            width: 100% !important;
            max-width: 100% !important;
            min-width: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            border: none !important;
            box-shadow: none !important;
            background: #ffffff !important;
          }

          .print-sheet {
            width: 100% !important;
            max-width: 100% !important;
            min-width: 0 !important;
            padding: 0 !important;
            margin: 0 !important;
            box-sizing: border-box !important;
            zoom: var(--print-zoom, 1);
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }

          .print-sheet table.pdf-form {
            width: 100% !important;
            max-width: 100% !important;
            font-size: var(--pf, 8px) !important;
            line-height: 1.05 !important;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }

          .print-sheet table.pdf-form tr {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }

          .print-sheet table.pdf-form tr.print-row {
            height: var(--prh, 14px) !important;
          }

          .print-sheet table.pdf-form tr.print-row td {
            vertical-align: middle !important;
          }

          .print-sheet table.pdf-form th,
          .print-sheet table.pdf-form td {
            padding: 0.15px 1.5px !important;
            white-space: normal !important;
            word-break: break-word !important;
          }

          .print-sheet table.pdf-form th {
            font-size: min(var(--pf, 8px), 9.5px) !important;
            line-height: 1.1 !important;
          }

          .print-sheet table.pdf-form .edge-r-print {
            border-right: none !important;
          }

          .print-sheet input,
          .print-sheet select {
            font-size: var(--pf, 8px) !important;
            height: calc(var(--prh, 14px) - 1px) !important;
            line-height: calc(var(--prh, 14px) - 1px) !important;
          }

          
          /* Paksa semua area cetak menjadi putih bersih seperti kertas HVS */
          .print-sheet,
          .print-sheet div,
          .print-sheet table,
          .print-sheet tr,
          .print-sheet th,
          .print-sheet td,
          .print-sheet .print-bottom,
          .print-sheet .print-sign-col {
            background: #ffffff !important;
            background-color: #ffffff !important;
            color: #000000 !important;
            box-shadow: none !important;
          }

          .print-sheet input,
          .print-sheet select,
          .print-sheet textarea {
            background: transparent !important;
            background-color: transparent !important;
            border: none !important;
            outline: none !important;
            box-shadow: none !important;
            color: #000000 !important;
            position: relative;
            z-index: 0;
          }

          .print-sheet table.pdf-form {
            border-collapse: collapse !important;
          }

          .print-sheet table.pdf-form th,
          .print-sheet table.pdf-form td {
            border: 1px solid #000000 !important;
          }

          .print-sheet input.meta-input {
            font-size: 9px !important;
            height: 12px !important;
            line-height: 12px !important;
            border-color: transparent !important;
          }

          .print-sheet textarea.notes-textarea {
            font-size: 8.5px !important;
            line-height: 11px !important;
            height: 24px !important;
            min-height: 24px !important;
            border-color: transparent !important;
          }

          .print-sheet .print-bottom {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }

          .print-sheet input::placeholder,
          .print-sheet textarea::placeholder {
            color: transparent !important;
          }
        }
      `}</style>

      <SignaturePadModal
        open={signModalTarget !== null}
        title={signModalTarget === "supervisor" ? "Supervisor" : "Inspector"}
        signerName={signModalTarget === "supervisor" ? supervisorValue : inspectorValue}
        initialDataUrl={
          signModalTarget === "supervisor" ? meta.supervisorSign : meta.inspectorSign
        }
        onClose={() => setSignModalTarget(null)}
        onSave={(dataUrl) => {
          if (signModalTarget === "supervisor") {
            updateMeta("supervisorSign", dataUrl);
          } else if (signModalTarget === "inspector") {
            updateMeta("inspectorSign", dataUrl);
          }
        }}
      />

      {logOpen && currentUser.role === "ADMIN" && (
        <div className="no-print fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3">
          <div className="bg-white rounded-lg shadow-2xl border border-gray-300 w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden">
            <div className="bg-[#212529] text-white px-4 py-2.5 flex items-center justify-between">
              <div className="font-bold text-sm">&#128065; Log Akses Regu</div>
              <button
                type="button"
                onClick={() => setLogOpen(false)}
                className="text-gray-300 hover:text-white text-lg px-1.5 cursor-pointer"
              >
                &#10005;
              </button>
            </div>

            <div className="p-3 border-b border-gray-200 flex flex-wrap items-center gap-2 text-xs">
              <select
                value={logRole}
                onChange={(e) => setLogRole(e.target.value)}
                className="border border-gray-300 rounded px-2 py-1 text-xs"
              >
                <option value="ALL">Semua Regu</option>
                <option value="SWITCHGEAR">Switchgear</option>
                <option value="TRANSMISI">Transmisi</option>
                <option value="INSTALASI">Instalasi</option>
                <option value="TRAFO">Trafo &amp; GI</option>
              </select>
              <button
                type="button"
                onClick={loadAccessLogs}
                className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 cursor-pointer font-semibold"
              >
                &#8635; Muat Ulang
              </button>
              <span className="text-gray-500">{filteredLogs.length} catatan (maks. 500 terbaru)</span>
            </div>

            <div className="overflow-auto">
              <table className="w-full text-xs">
                <thead className="bg-gray-100 sticky top-0">
                  <tr>
                    <th className="text-left px-3 py-2">Waktu</th>
                    <th className="text-left px-3 py-2">Regu</th>
                    <th className="text-left px-3 py-2">Nama</th>
                    <th className="text-left px-3 py-2">Aksi</th>
                    <th className="text-left px-3 py-2">Perangkat</th>
                  </tr>
                </thead>
                <tbody>
                  {logLoading && (
                    <tr>
                      <td colSpan={5} className="text-center py-6 text-gray-500">Memuat...</td>
                    </tr>
                  )}
                  {!logLoading && filteredLogs.length === 0 && (
                    <tr>
                      <td colSpan={5} className="text-center py-6 text-gray-500">Belum ada catatan akses.</td>
                    </tr>
                  )}
                  {filteredLogs.map((l) => (
                    <tr key={l.id} className="border-t border-gray-200 hover:bg-gray-50">
                      <td className="px-3 py-1.5 whitespace-nowrap">{formatWita(l.created_at)}</td>
                      <td className="px-3 py-1.5 font-semibold">{l.role}</td>
                      <td className="px-3 py-1.5">
                        {l.name} <span className="text-gray-400">({l.username})</span>
                      </td>
                      <td className="px-3 py-1.5">
                        <span
                          className={`px-1.5 py-0.5 rounded font-bold text-[10px] ${
                            l.action === "LOGIN"
                              ? "bg-emerald-100 text-emerald-800"
                              : l.action === "LOGOUT"
                              ? "bg-gray-200 text-gray-700"
                              : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {l.action}
                        </span>
                      </td>
                      <td className="px-3 py-1.5">{shortDevice(l.user_agent || "")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {archiveOpen && (
        <div className="no-print fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3">
          <div className="bg-white rounded-lg shadow-2xl border border-gray-300 w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden">
            <div className="bg-[#212529] text-white px-4 py-2.5 flex items-center justify-between">
              <div>
                <div className="text-[11px] text-gray-300">Arsip Checklist</div>
                <div className="font-bold text-sm">&#128194; {currentReguLabel}</div>
              </div>
              <button
                type="button"
                onClick={() => setArchiveOpen(false)}
                className="text-gray-300 hover:text-white text-lg px-1.5 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-4 border-b border-gray-200 flex flex-wrap items-center gap-2 text-xs">
              <label className="font-bold">Cari tanggal:</label>
              <input
                type="date"
                value={archiveDate}
                onChange={(e) => setArchiveDate(e.target.value)}
                className="border border-gray-300 rounded px-2 py-1 text-xs"
              />
              <span className="text-gray-500">
                {archiveEntries.length} checklist {currentReguLabel} pada {formatDateIndo(archiveDate)}
              </span>
            </div>

            <div className="overflow-y-auto p-3 space-y-2">
              {archiveEntries.length === 0 && (
                <div className="text-center text-xs text-gray-500 py-8">
                  Belum ada checklist {currentReguLabel} yang diisi pada tanggal ini.
                </div>
              )}
              {archiveEntries.map((e) => (
                <div
                  key={e.fullId}
                  className="border border-gray-300 rounded p-2.5 flex flex-wrap items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="font-bold text-xs">{e.groupTitle}</div>
                    <div className="text-[11px] text-gray-600">{e.sheetLabel}</div>
                    <div className="text-[10px] text-gray-500">
                      Periode: {e.from ? formatDateIndo(e.from) : "..."} s/d{" "}
                      {e.to ? formatDateIndo(e.to) : "..."}
                      {" • "}
                      {e.filled} isian
                      {e.savedAt && ` • disimpan ${new Date(e.savedAt).toLocaleString("id-ID")}`}
                    </div>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => openArchiveEntry(e)}
                      className="px-3 py-1.5 text-[11px] font-semibold border border-[#86EFAC] text-[#14532D] bg-[#ECFDF3] hover:bg-[#DCFCE7] rounded cursor-pointer"
                    >
                      Buka
                    </button>
                    <button
                      type="button"
                      onClick={() => openArchiveEntry(e, true)}
                      className="px-3 py-1.5 text-[11px] font-bold bg-[#dc3545] hover:bg-red-700 text-white rounded cursor-pointer"
                    >
                      &#128424; Buka &amp; Cetak PDF
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <header className="no-print h-14 bg-[#212529] text-white flex items-center justify-between px-2.5 sm:px-4 sticky top-0 z-40 gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Buka atau Kecilkan Menu Regu"
            className="md:hidden text-gray-200 hover:text-white bg-white/10 w-9 h-9 flex items-center justify-center rounded text-lg cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>

          <img
            src="/logo-tonasa.jpg"
            alt="Logo PT Semen Tonasa Indonesia"
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white object-contain p-0.5 shrink-0"
          />

          <span className="font-bold text-sm sm:text-base truncate">
            <span className="sm:hidden">Tontrack</span>
            <span className="hidden sm:inline">Tontrack — Semen Tonasa Grid</span>
          </span>

          <button
            type="button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            title={sidebarOpen ? "Kecilkan Sidebar (Simbol Saja)" : "Lebarkan Sidebar"}
            className="hidden md:inline-block text-gray-400 hover:text-white px-2 py-1 text-lg cursor-pointer"
          >
            &#9776;
          </button>
        </div>

        <div className="hidden lg:flex items-center max-w-xs w-full">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari unit, trafo, MCCB, LDB, LPJ..."
            className="w-full rounded-l px-3 py-1.5 text-xs bg-white text-black outline-none"
          />
          <span className="bg-[#0d6efd] px-3 py-1.5 rounded-r text-xs">&#128269;</span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <span
            className={`text-[10px] sm:text-[11px] px-2 py-1 rounded border whitespace-nowrap ${
              syncStatus.includes("Offline") || syncStatus.includes("Gagal")
                ? "bg-red-900/80 text-red-200 border-red-700"
                : "bg-emerald-900/80 text-emerald-200 border-emerald-700"
            }`}
          >
            {syncStatus}
          </span>
          {currentUser.role === "ADMIN" && (
            <button
              type="button"
              onClick={() => {
                setLogOpen(true);
                loadAccessLogs();
              }}
              className="bg-amber-500 hover:bg-amber-600 text-black font-bold text-[11px] sm:text-xs px-2.5 sm:px-3 py-1.5 sm:py-2 rounded cursor-pointer whitespace-nowrap"
            >
              &#128065; Log Akses
            </button>
          )}
          <button
            type="button"
            onClick={() => setArchiveOpen(true)}
            className="bg-[#0d6efd] hover:bg-[#14532D] text-white font-bold text-[11px] sm:text-xs px-2.5 sm:px-3 py-1.5 sm:py-2 rounded cursor-pointer whitespace-nowrap"
          >
            &#128194; Arsip
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="bg-[#dc3545] hover:bg-red-700 text-white font-bold text-[11px] sm:text-xs px-2.5 sm:px-3 py-1.5 sm:py-2 rounded cursor-pointer whitespace-nowrap"
          >
            &#128424; <span className="hidden sm:inline">Cetak / Simpan </span>PDF
          </button>
          <button
            type="button"
            onClick={handleLogout}
            title={`Logout (${currentUser.name})`}
            className="bg-gray-700 hover:bg-gray-600 text-white font-semibold text-[11px] sm:text-xs px-2.5 sm:px-3 py-1.5 sm:py-2 rounded cursor-pointer whitespace-nowrap"
          >
            Keluar
          </button>
        </div>
      </header>

      <div className="flex min-h-[calc(100vh-56px)] relative print:block print:min-h-0">
        {mobileMenuOpen && (
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="no-print fixed inset-0 bg-black/50 z-20 md:hidden"
          />
        )}

        <aside
          className={`no-print bg-[#212529] text-[#ced4da] py-2.5 flex flex-col overflow-y-auto transition-all duration-200 shrink-0
            ${
              mobileMenuOpen
                ? "fixed md:static top-14 bottom-0 left-0 z-30 w-72 shadow-2xl md:shadow-none"
                : "w-12 items-center md:items-stretch"
            }
            ${sidebarOpen ? "md:w-72" : "md:w-16 md:items-center"}
          `}
        >
          {canAccessRegu("SWITCHGEAR") && (
            <>
              <button
                type="button"
                onClick={() => toggleReguMenu("SWITCHGEAR")}
                title="REGU SWITCHGEAR 6,3 kV"
                className={`w-full py-2.5 text-xs flex items-center cursor-pointer transition ${
                  mobileMenuOpen ? "px-4 justify-between" : "justify-center px-0"
                } ${sidebarOpen ? "md:px-4 md:justify-between" : "md:justify-center md:px-0"} ${
                  grp.regu === "SWITCHGEAR"
                    ? "bg-[#166534]/30 border-l-4 border-[#0d6efd] text-amber-300 font-bold"
                    : "hover:bg-white/5 text-amber-400 font-bold"
                }`}
              >
                <span
                  className={`text-lg ${mobileMenuOpen ? "hidden" : "inline"} ${
                    sidebarOpen ? "md:hidden" : "md:inline"
                  }`}
                >
                  ⚡
                </span>

                <span
                  className={`items-center justify-between w-full ${
                    mobileMenuOpen ? "flex" : "hidden"
                  } ${sidebarOpen ? "md:flex" : "md:hidden"}`}
                >
                  <span className="flex items-center gap-2 tracking-wide text-left">
                    <span>⚡</span>
                    <span>REGU SWITCHGEAR 6,3 kV</span>
                  </span>
                  <span className="text-[10px] text-amber-300">{openMenus.SWITCHGEAR ? "▼" : "▶"}</span>
                </span>
              </button>

              {openMenus.SWITCHGEAR && (
                <div
                  className={`bg-[#181b1f] border-l-2 border-amber-400/50 ml-4 my-1 py-1 ${
                    mobileMenuOpen ? "block" : "hidden"
                  } ${sidebarOpen ? "md:block" : "md:hidden"}`}
                >
                  {switchgearGroups.map((item, idx) => (
                    <button
                      key={item.id}
                      onClick={() => pickChecklistMobileSafe(item.id)}
                      className={`w-full text-left px-3 py-2 md:py-1.5 text-xs flex items-center gap-2 cursor-pointer transition ${
                        activeGroup === item.id
                          ? "bg-[#166534]/35 border-l-2 border-[#86EFAC] text-white font-bold"
                          : "text-gray-300 hover:bg-white/5"
                      }`}
                    >
                      <span>{idx === 0 ? "⚙" : "⚡"}</span>
                      <span>{item.menuTitle}</span>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}

          {canAccessRegu("TRANSMISI") && (
            <>
              <button
                type="button"
                onClick={() => toggleReguMenu("TRANSMISI")}
                title="REGU TRANSMISI (70 kV & 22 kV)"
                className={`w-full py-2.5 text-xs flex items-center cursor-pointer transition mt-1 ${
                  mobileMenuOpen ? "px-4 justify-between" : "justify-center px-0"
                } ${sidebarOpen ? "md:px-4 md:justify-between" : "md:justify-center md:px-0"} ${
                  grp.regu === "TRANSMISI"
                    ? "bg-cyan-600/30 border-l-4 border-cyan-400 text-cyan-300 font-bold"
                    : "hover:bg-white/5 text-cyan-400 font-bold"
                }`}
              >
                <span
                  className={`text-lg ${mobileMenuOpen ? "hidden" : "inline"} ${
                    sidebarOpen ? "md:hidden" : "md:inline"
                  }`}
                >
                  🗼
                </span>

                <span
                  className={`items-center justify-between w-full ${
                    mobileMenuOpen ? "flex" : "hidden"
                  } ${sidebarOpen ? "md:flex" : "md:hidden"}`}
                >
                  <span className="flex items-center gap-2 tracking-wide text-left">
                    <span>🗼</span>
                    <span>REGU TRANSMISI (70 kV &amp; 22 kV)</span>
                  </span>
                  <span className="text-[10px] text-cyan-300">{openMenus.TRANSMISI ? "▼" : "▶"}</span>
                </span>
              </button>

              {openMenus.TRANSMISI && (
                <div
                  className={`bg-[#181b1f] border-l-2 border-cyan-500/50 ml-4 my-1 py-1 ${
                    mobileMenuOpen ? "block" : "hidden"
                  } ${sidebarOpen ? "md:block" : "md:hidden"}`}
                >
                  {transmisiGroups.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => pickChecklistMobileSafe(item.id)}
                      className={`w-full text-left px-3 py-2 md:py-1.5 text-xs flex items-center gap-2 cursor-pointer transition ${
                        activeGroup === item.id
                          ? "bg-cyan-600/35 border-l-2 border-cyan-300 text-white font-bold"
                          : "text-gray-300 hover:bg-white/5"
                      }`}
                    >
                      <span>{item.id === "trans_plts_t5" ? "☀" : "🗼"}</span>
                      <span>{item.menuTitle}</span>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}

          {canAccessRegu("INSTALASI") && (
            <>
              <button
                type="button"
                onClick={() => toggleReguMenu("INSTALASI")}
                title="REGU INSTALASI (380 V & LPJ)"
                className={`w-full py-2.5 text-xs flex items-center cursor-pointer transition mt-1 ${
                  mobileMenuOpen ? "px-4 justify-between" : "justify-center px-0"
                } ${sidebarOpen ? "md:px-4 md:justify-between" : "md:justify-center md:px-0"} ${
                  grp.regu === "INSTALASI"
                    ? "bg-emerald-600/30 border-l-4 border-emerald-400 text-emerald-300 font-bold"
                    : "hover:bg-white/5 text-emerald-400 font-bold"
                }`}
              >
                <span
                  className={`text-lg ${mobileMenuOpen ? "hidden" : "inline"} ${
                    sidebarOpen ? "md:hidden" : "md:inline"
                  }`}
                >
                  🧰
                </span>

                <span
                  className={`items-center justify-between w-full ${
                    mobileMenuOpen ? "flex" : "hidden"
                  } ${sidebarOpen ? "md:flex" : "md:hidden"}`}
                >
                  <span className="flex items-center gap-2 tracking-wide text-left">
                    <span>🧰</span>
                    <span>REGU INSTALASI (380 V &amp; LPJ)</span>
                  </span>
                  <span className="text-[10px] text-emerald-300">{openMenus.INSTALASI ? "▼" : "▶"}</span>
                </span>
              </button>

              {openMenus.INSTALASI && (
                <div
                  className={`bg-[#181b1f] border-l-2 border-emerald-500/50 ml-4 my-1 py-1 ${
                    mobileMenuOpen ? "block" : "hidden"
                  } ${sidebarOpen ? "md:block" : "md:hidden"}`}
                >
                  {instalasiGroups.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => pickChecklistMobileSafe(item.id)}
                      className={`w-full text-left px-3 py-2 md:py-1.5 text-xs flex items-center gap-2 cursor-pointer transition ${
                        activeGroup === item.id
                          ? "bg-emerald-600/35 border-l-2 border-emerald-300 text-white font-bold"
                          : "text-gray-300 hover:bg-white/5"
                      }`}
                    >
                      <span>{item.id === "inst_lpj" ? "💡" : "🧰"}</span>
                      <span>{item.menuTitle}</span>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}

          {canAccessRegu("TRAFO") && (
            <>
              <button
                type="button"
                onClick={() => toggleReguMenu("TRAFO")}
                title="REGU TRANSFORMATOR & GARDU INDUK"
                className={`w-full py-2.5 text-xs flex items-center cursor-pointer transition mt-1 ${
                  mobileMenuOpen ? "px-4 justify-between" : "justify-center px-0"
                } ${sidebarOpen ? "md:px-4 md:justify-between" : "md:justify-center md:px-0"} ${
                  isTrafoActive
                    ? "bg-purple-600/30 border-l-4 border-purple-400 text-purple-300 font-bold"
                    : "hover:bg-white/5 text-purple-400 font-bold"
                }`}
              >
                <span
                  className={`text-lg ${mobileMenuOpen ? "hidden" : "inline"} ${
                    sidebarOpen ? "md:hidden" : "md:inline"
                  }`}
                >
                  🔌
                </span>

                <span
                  className={`items-center justify-between w-full ${
                    mobileMenuOpen ? "flex" : "hidden"
                  } ${sidebarOpen ? "md:flex" : "md:hidden"}`}
                >
                  <span className="flex items-center gap-2 tracking-wide text-left">
                    <span>🔌</span>
                    <span>REGU TRANSFORMATOR &amp; GI</span>
                  </span>
                  <span className="text-[10px] text-purple-300">{openMenus.TRAFO ? "▼" : "▶"}</span>
                </span>
              </button>

              {openMenus.TRAFO && (
                <div
                  className={`bg-[#181b1f] border-l-2 border-purple-500/50 ml-4 my-1 py-1 ${
                    mobileMenuOpen ? "block" : "hidden"
                  } ${sidebarOpen ? "md:block" : "md:hidden"}`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      const next = trafoTab === "BULANAN" ? null : "BULANAN";
                      setTrafoTab(next);
                      if (next === "BULANAN" && trafoBulananGroups[0]) {
                        setActiveGroup(trafoBulananGroups[0].id);
                      }
                    }}
                    className={`w-full text-left px-3 py-2 md:py-1.5 text-xs flex items-center justify-between cursor-pointer transition ${
                      trafoTab === "BULANAN"
                        ? "text-purple-300 font-bold bg-purple-950/50"
                        : "text-gray-300 hover:bg-white/5"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>📅</span>
                      <span>1. Checklist Bulanan</span>
                    </span>
                    <span className="text-[10px]">{trafoTab === "BULANAN" ? "▼" : "▶"}</span>
                  </button>

                  {trafoTab === "BULANAN" && (
                    <div className="pl-4 py-1 space-y-0.5 border-l border-purple-400/40 ml-3">
                      {trafoBulananGroups.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => pickChecklistMobileSafe(item.id)}
                          className={`w-full text-left px-2.5 py-2 md:py-1.5 text-[11px] rounded-r flex items-center gap-1.5 cursor-pointer transition ${
                            activeGroup === item.id
                              ? "bg-purple-600/35 text-white font-bold border-l-2 border-purple-300"
                              : "text-gray-300 hover:bg-white/5"
                          }`}
                        >
                          <span>•</span>
                          <span>{item.menuTitle}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      const next = trafoTab === "MINGGUAN" ? null : "MINGGUAN";
                      setTrafoTab(next);
                      if (next === "MINGGUAN" && trafoMingguanGroups[0]) {
                        setActiveGroup(trafoMingguanGroups[0].id);
                      }
                    }}
                    className={`w-full text-left px-3 py-2 md:py-1.5 text-xs flex items-center justify-between cursor-pointer transition mt-0.5 ${
                      trafoTab === "MINGGUAN"
                        ? "text-orange-300 font-bold bg-orange-950/50"
                        : "text-gray-300 hover:bg-white/5"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>📆</span>
                      <span>2. Checklist Mingguan</span>
                    </span>
                    <span className="text-[10px]">{trafoTab === "MINGGUAN" ? "▼" : "▶"}</span>
                  </button>

                  {trafoTab === "MINGGUAN" && (
                    <div className="pl-4 py-1 space-y-0.5 border-l border-orange-400/40 ml-3">
                      {trafoMingguanGroups.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => pickChecklistMobileSafe(item.id)}
                          className={`w-full text-left px-2.5 py-2 md:py-1.5 text-[11px] rounded-r flex items-center gap-1.5 cursor-pointer transition ${
                            activeGroup === item.id
                              ? "bg-orange-600/35 text-white font-bold border-l-2 border-orange-300"
                              : "text-gray-300 hover:bg-white/5"
                          }`}
                        >
                          <span>•</span>
                          <span>{item.menuTitle}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          <div
            className={`text-[11px] font-bold tracking-wider text-gray-500 px-4 pt-5 pb-1 ${
              mobileMenuOpen ? "block" : "hidden"
            } ${sidebarOpen ? "md:block" : "md:hidden"}`}
          >
            AKSI LEMBAR KERJA
          </div>
          <div
            className={`w-7 border-t border-gray-700 my-3 ${
              mobileMenuOpen ? "hidden" : "block"
            } ${sidebarOpen ? "md:hidden" : "md:block"}`}
          />

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              window.print();
            }}
            title="Cetak PDF Lembar Ini"
            className={`w-full py-2.5 md:py-2 text-xs flex items-center hover:bg-white/5 cursor-pointer ${
              mobileMenuOpen ? "px-4 gap-2 text-left" : "justify-center px-0"
            } ${sidebarOpen ? "md:px-4 md:gap-2 md:text-left" : "md:justify-center md:px-0"}`}
          >
            <span className="text-base md:text-xs">&#128424;</span>
            <span
              className={`${mobileMenuOpen ? "inline" : "hidden"} ${
                sidebarOpen ? "md:inline" : "md:hidden"
              }`}
            >
              Cetak PDF Lembar Ini
            </span>
          </button>

          <button
            onClick={handleResetSheet}
            title="Reset Isian Form Ini"
            className={`w-full py-2.5 md:py-2 text-xs flex items-center hover:bg-white/5 text-red-300 cursor-pointer ${
              mobileMenuOpen ? "px-4 gap-2 text-left" : "justify-center px-0"
            } ${sidebarOpen ? "md:px-4 md:gap-2 md:text-left" : "md:justify-center md:px-0"}`}
          >
            <span className="text-base md:text-xs">&#8635;</span>
            <span
              className={`${mobileMenuOpen ? "inline" : "hidden"} ${
                sidebarOpen ? "md:inline" : "md:hidden"
              }`}
            >
              Reset Isian Form Ini
            </span>
          </button>

          <div
            className={`mt-4 p-4 bg-[#1a1d20] text-xs ${
              mobileMenuOpen ? "block" : "hidden"
            } ${sidebarOpen ? "md:block" : "md:hidden"}`}
          >
            <div className="text-gray-400">PT Semen Tonasa Indonesia</div>
            <div className="font-bold text-white">
              {grp.regu === "TRANSMISI"
                ? "Network Electricity Maintenance"
                : grp.regu === "INSTALASI"
                ? "Installation Maintenance"
                : isTrafoActive
                ? "Transformer & Gardu Induk Maintenance"
                : "Maintenance of Switch Gear 6,3 kV"}
            </div>
            <div className="mt-2 pt-2 border-t border-gray-700 text-[11px] text-emerald-300">
              Login: {currentUser.name}
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="mt-3 w-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs py-2 rounded cursor-pointer transition flex items-center justify-center gap-1.5"
            >
              <span>??</span>
              <span>Logout / Keluar Regu</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            title="Logout / Keluar Regu"
            className={`mt-2 w-full py-2.5 text-red-400 hover:bg-red-900/30 cursor-pointer items-center justify-center ${
              mobileMenuOpen ? "hidden" : "flex"
            } ${sidebarOpen ? "md:hidden" : "md:flex"}`}
          >
            <span className="text-base">??</span>
          </button>
        </aside>

        <main className="flex-1 w-full min-w-0 p-3 sm:p-5 overflow-x-hidden print:overflow-visible print:p-0">
          <div className="no-print flex flex-wrap items-center gap-2 mb-1">
            <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded ${reguBadge().cls}`}>
              {reguBadge().label}
            </span>
            <h1 className="text-lg sm:text-2xl font-semibold leading-tight">{grp.menuTitle}</h1>
            {hasDateRange && (
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-300">
                Periode: {rangeDisplayLabel}
              </span>
            )}
          </div>
          <div className="no-print bg-[#e9ecef] text-[#495057] px-3 py-1.5 sm:px-3.5 sm:py-2 rounded text-[11px] sm:text-xs mb-3 sm:mb-4">
            {grp.breadcrumb}
          </div>

          <section className="no-print grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 mb-4 sm:mb-5">
            <div className="bg-[#0d6efd] text-white rounded shadow-sm overflow-hidden flex flex-col justify-between">
              <div className="p-2.5 sm:p-3.5">
                <div className="text-[11px] sm:text-xs font-semibold opacity-90">Total Unit / Area</div>
                <div className="text-xl sm:text-2xl font-extrabold mt-0.5 sm:mt-1">{totalRows}</div>
              </div>
              <button
                onClick={() => setStatusFilter("ALL")}
                className="w-full bg-black/15 px-2.5 sm:px-3.5 py-1.5 text-[10px] sm:text-[11px] font-semibold flex justify-between items-center cursor-pointer"
              >
                <span>Semua</span>
                <span>&rsaquo;</span>
              </button>
            </div>

            <div className="bg-[#ffc107] text-[#212529] rounded shadow-sm overflow-hidden flex flex-col justify-between">
              <div className="p-2.5 sm:p-3.5">
                <div className="text-[11px] sm:text-xs font-semibold">Status FAIR (O)</div>
                <div className="text-xl sm:text-2xl font-extrabold mt-0.5 sm:mt-1">{fairCount}</div>
              </div>
              <button
                onClick={() => setStatusFilter("O")}
                className="w-full bg-black/10 px-2.5 sm:px-3.5 py-1.5 text-[10px] sm:text-[11px] font-semibold flex justify-between items-center cursor-pointer"
              >
                <span>Filter FAIR</span>
                <span>&rsaquo;</span>
              </button>
            </div>

            <div className="bg-[#198754] text-white rounded shadow-sm overflow-hidden flex flex-col justify-between">
              <div className="p-2.5 sm:p-3.5">
                <div className="text-[11px] sm:text-xs font-semibold opacity-90">Status GOOD (&#10003;)</div>
                <div className="text-xl sm:text-2xl font-extrabold mt-0.5 sm:mt-1">{goodCount}</div>
              </div>
              <button
                onClick={() => setStatusFilter("V")}
                className="w-full bg-black/15 px-2.5 sm:px-3.5 py-1.5 text-[10px] sm:text-[11px] font-semibold flex justify-between items-center cursor-pointer"
              >
                <span>Filter GOOD</span>
                <span>&rsaquo;</span>
              </button>
            </div>

            <div className="bg-[#dc3545] text-white rounded shadow-sm overflow-hidden flex flex-col justify-between">
              <div className="p-2.5 sm:p-3.5">
                <div className="text-[11px] sm:text-xs font-semibold opacity-90">Status POOR (X)</div>
                <div className="text-xl sm:text-2xl font-extrabold mt-0.5 sm:mt-1">{poorCount}</div>
              </div>
              <button
                onClick={() => setStatusFilter("X")}
                className="w-full bg-black/15 px-2.5 sm:px-3.5 py-1.5 text-[10px] sm:text-[11px] font-semibold flex justify-between items-center cursor-pointer"
              >
                <span>Filter POOR</span>
                <span>&rsaquo;</span>
              </button>
            </div>
          </section>

          <section className="bg-white border border-gray-300 rounded shadow-sm overflow-hidden print:overflow-visible print:border-none print:shadow-none">
            <div className="no-print bg-[#f8f9fa] border-b border-gray-300 p-3 sm:px-4 sm:py-2.5 flex flex-col lg:flex-row lg:justify-between lg:items-center gap-2.5">
              <span className="text-xs sm:text-sm font-semibold">&#128203; Form Checklist Sesuai Dokumen PDF</span>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2 w-full lg:w-auto">
                <div className="flex items-center justify-between sm:justify-start gap-1.5 bg-white border border-gray-300 rounded px-2 py-1.5 sm:py-1 text-xs w-full sm:w-auto">
                  <span className="font-bold text-gray-600">&#128197;</span>
                  <input
                    type="date"
                    value={dateFrom}
                    onChange={(e) => setDateFrom(e.target.value)}
                    title="Dari Tanggal"
                    className="outline-none text-xs bg-transparent text-gray-800 cursor-pointer min-w-0 flex-1 sm:flex-none"
                  />
                  <span className="text-gray-400 font-semibold">s/d</span>
                  <input
                    type="date"
                    value={dateTo}
                    onChange={(e) => setDateTo(e.target.value)}
                    title="Sampai Tanggal"
                    className="outline-none text-xs bg-transparent text-gray-800 cursor-pointer min-w-0 flex-1 sm:flex-none"
                  />
                  {hasDateRange && (
                    <button
                      type="button"
                      onClick={() => applyDatePreset("CLEAR")}
                      title="Reset ke laporan default"
                      className="text-red-600 hover:text-red-800 font-bold px-1 cursor-pointer"
                    >
                      &times;
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-4 sm:flex items-center gap-1 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => applyDatePreset("TODAY")}
                    className="border border-gray-300 hover:bg-[#F7F8F7] rounded px-2 py-1.5 sm:py-1 text-[11px] bg-white font-medium cursor-pointer text-center"
                  >
                    Hari Ini
                  </button>
                  <button
                    type="button"
                    onClick={() => applyDatePreset("THIS_WEEK")}
                    className="border border-gray-300 hover:bg-[#F7F8F7] rounded px-2 py-1.5 sm:py-1 text-[11px] bg-white font-medium cursor-pointer text-center"
                  >
                    Minggu Ini
                  </button>
                  <button
                    type="button"
                    onClick={() => applyDatePreset("THIS_MONTH")}
                    className="border border-gray-300 hover:bg-[#F7F8F7] rounded px-2 py-1.5 sm:py-1 text-[11px] bg-white font-medium cursor-pointer text-center"
                  >
                    Bulan Ini
                  </button>
                  <button
                    type="button"
                    onClick={() => applyDatePreset("LAST_MONTH")}
                    className="border border-gray-300 hover:bg-[#F7F8F7] rounded px-2 py-1.5 sm:py-1 text-[11px] bg-white font-medium cursor-pointer text-center"
                  >
                    Bulan Lalu
                  </button>
                </div>

                <select
                  value={activeGroup}
                  onChange={(e) => handleSelectGroup(e.target.value)}
                  aria-label="Pilih Checklist Regu"
                  className="border border-gray-300 rounded px-2.5 py-1.5 sm:py-1 text-xs bg-white font-semibold w-full sm:w-auto max-w-full"
                >
                  {currentReguGroups.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.menuTitle}
                    </option>
                  ))}
                </select>

                <div className="grid grid-cols-2 sm:flex items-center gap-2 w-full sm:w-auto">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="border border-gray-300 rounded px-2 py-1.5 sm:py-1 text-xs bg-white w-full sm:w-auto"
                  >
                    <option value="ALL">Semua Status</option>
                    <option value="V">GOOD (&#10003;)</option>
                    <option value="O">FAIR (O)</option>
                    <option value="X">POOR (X)</option>
                  </select>

                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari unit / trafo..."
                    className="border border-gray-300 rounded px-2.5 py-1.5 sm:py-1 text-xs w-full sm:w-44"
                  />
                </div>
              </div>
            </div>

            <div className="p-2.5 sm:p-4 print-container">
              <div className="no-print bg-[#eef4ff] border border-[#cfe2ff] rounded px-3 py-2 mb-3 sm:mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs">
                <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 w-full sm:w-auto">
                  <label className="font-bold">Pilih Lembar / Halaman PDF:</label>
                  <select
                    value={sheet.id}
                    onChange={(e) =>
                      setActiveSubSheets((prev) => ({ ...prev, [grp.id]: e.target.value }))
                    }
                    className="border border-[#9ec5fe] rounded px-2.5 py-1.5 sm:py-1 font-bold bg-white w-full sm:w-auto max-w-full"
                  >
                    {availableSheets.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] text-blue-800">
                    {meta.savedAt
                      ? `Terakhir disimpan: ${new Date(meta.savedAt).toLocaleString("id-ID")}`
                      : hasDateRange
                      ? `Periode ${rangeDisplayLabel} — klik Simpan agar masuk arsip.`
                      : "Pilih tanggal dulu agar checklist masuk arsip."}
                  </span>

                  <button
                    type="button"
                    onClick={() => setIsEditing(true)}
                    title="Edit isi form checklist ini"
                    className={`px-3 py-1.5 text-xs font-bold text-white rounded cursor-pointer whitespace-nowrap transition ${
                      isEditing
                        ? "bg-amber-600 hover:bg-amber-700"
                        : "bg-blue-600 hover:bg-blue-700"
                    }`}
                  >
                    ✏️ Edit
                  </button>

                  <button
                    type="button"
                    onClick={handleDeleteSheet}
                    title="Hapus seluruh data form checklist ini dari database"
                    className="px-3 py-1.5 text-xs font-bold bg-red-600 hover:bg-red-700 text-white rounded cursor-pointer whitespace-nowrap transition"
                  >
                    🗑️ Hapus
                  </button>

                  <button
                    type="button"
                    onClick={async () => {
                      await handleSaveSheet();
                      if (hasDateRange) setIsEditing(false);
                    }}
                    className="px-3 py-1.5 text-xs font-bold bg-[#198754] hover:bg-emerald-700 text-white rounded cursor-pointer whitespace-nowrap"
                  >
                    &#128190; Simpan
                  </button>
                </div>
              </div>

              <div className="print-scroll-wrapper w-full overflow-x-auto pb-2 print:overflow-visible print:pb-0">
                <div
                  ref={printSheetRef}
                  className="print-sheet min-w-[820px] md:min-w-0 print:min-w-0 print:w-full bg-white p-1"
                  style={
                    {
                      "--pf": `${printFit.pf}px`,
                      "--prh": `${printFit.rowH}px`,
                      "--print-zoom": printFit.zoom,
                    } as React.CSSProperties
                  }
                >
                  <div className="text-right text-[11px] print:text-[8.5px] font-semibold pr-1 pb-0.5 print:pb-0 leading-none">
                    {FORM_YEAR}
                  </div>
                  <div
                    className={`border-[1.5px] border-black bg-white text-black overflow-hidden print:overflow-visible ${
                      !isEditing ? "pointer-events-none opacity-95 print:opacity-100" : ""
                    }`}
                  >
                    {renderFormTop()}
                    {grp.type === "LIGHTNING_ARRESTER"
                      ? renderLightningArresterTable()
                      : grp.type === "HVSG_MONTHLY"
                      ? renderHvsgMonthlyTable()
                      : isTrafoSheet
                      ? renderTrafoTable()
                      : grp.type === "GENSET_WEEKLY"
                      ? renderGensetTable()
                      : grp.type === "THERMOVISI"
                      ? renderThermoTable()
                      : renderStandardTable()}
                    {renderFormBottom()}
                  </div>
                  {sheet.formNo && (
                    <div className="text-right text-[10.5px] print:text-[7px] font-semibold mt-1 print:mt-0.5 leading-none">
                      {sheet.formNo}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}