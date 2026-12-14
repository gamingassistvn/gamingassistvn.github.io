// ---------------------------------------------------------------------------
// BillSnap AI v1.1.0 — Dedicated Fintech Website Engine (EN / VI + 5 Tax Tabs)
// ---------------------------------------------------------------------------
(function () {
  'use strict';

  const TAX_MARKETS = {
    us: {
      en: {
        authority: "🇺🇸 United States • IRS Form 1040 Schedule C",
        title: "Ready-to-File IRS Schedule C Excel Workbook & Receipt Proof",
        lead: "Built for 1099 freelancers, gig drivers, independent contractors, and single-member LLCs filing US federal self-employment taxes.",
        rules: [
          "Maps receipts across 48 Schedule C expense categories (Lines 8–27a) plus Gross Receipts (Line 1).",
          "Automatically enforces the 50% deductible business meal cap on Line 24b with live Excel formulas.",
          "Supports Part IV Standard Mileage or actual vehicle expenses (Line 9) & Home Office deduction (Line 30).",
          "Exports unlocked .xlsx spreadsheet with live formulas + high-resolution PDF Receipt Photo Annex."
        ],
        code: "Form 1040 • Schedule C",
        fy: "Jan 1 – Dec 31 (USD $)",
        rows: [
          ["Line 1 • Gross Receipts / Sales", "=SUM(Income)"],
          ["Line 9 • Car & Truck (Mileage)", "Part IV Rate"],
          ["Line 24b • Deductible Meals", "50% Auto-Cap"],
          ["Line 30 • Business Use of Home", "Simplified / Actual"],
          ["Line 31 • Net Profit or (Loss)", "Live Excel Formula"]
        ]
      },
      vi: {
        authority: "🇺🇸 Hoa Kỳ • Mẫu IRS Form 1040 Schedule C",
        title: "Xuất Bảng Tính Excel IRS Schedule C Công Thức Sống & Phụ Lục Ảnh",
        lead: "Thiết kế chuẩn cho freelancer 1099, tài xế công nghệ, nhà thầu độc lập và hộ kinh doanh cá thể kê khai thuế liên bang Mỹ.",
        rules: [
          "Phân loại tự động hóa đơn vào 48 nhóm chi phí Schedule C (Line 8–27a) và doanh thu gộp (Line 1).",
          "Tự động áp trần khấu trừ 50% chi phí ăn uống công việc tại Line 24b bằng công thức Excel sống.",
          "Hỗ trợ tính khấu trừ tổng số dặm xe (Part IV / Line 9) và Văn phòng tại nhà (Home Office Line 30).",
          "Xuất file .xlsx không khóa mật khẩu kèm file PDF Phụ lục đính kèm toàn bộ ảnh chụp hóa đơn gốc."
        ],
        code: "Form 1040 • Schedule C",
        fy: "01/01 – 31/12 (USD $)",
        rows: [
          ["Line 1 • Doanh thu gộp", "=SUM(Income)"],
          ["Line 9 • Chi phí xe & số dặm", "Chuẩn Part IV"],
          ["Line 24b • Ăn uống công việc", "Tự cắt trần 50%"],
          ["Line 30 • Văn phòng tại nhà", "Simplified / Thực tế"],
          ["Line 31 • Lợi nhuận ròng", "Công thức Excel sống"]
        ]
      }
    },
    uk: {
      en: {
        authority: "🇬🇧 United Kingdom • HMRC Self Assessment (SA103S / SA103F)",
        title: "HMRC Sole Trader SA103S & SA103F Tax Year Workbooks",
        lead: "Tailored specifically to UK Self Assessment rules, fiscal dates, and HMRC allowable expense boxes for sole traders.",
        rules: [
          "Filters automatically by official UK tax year (6 April to 5 April) and routes between SA103S (Short) & SA103F (Full).",
          "Extracts UK VAT cleanly from receipts and enforces HMRC's strict 0% deduction rule on client entertainment.",
          "Calculates HMRC Simplified Expenses: flat-rate business mileage (45p / 25p per mile) & Work-From-Home monthly tiers.",
          "Applies HMRC whole-pound rounding rules across every official box with live Excel formulas & PDF receipt annex."
        ],
        code: "HMRC • SA103S / SA103F",
        fy: "6 Apr – 5 Apr (GBP £)",
        rows: [
          ["SA103S Boxes 11–20 / SA103F 17–30", "Official HMRC Boxes"],
          ["Business Entertainment Rule", "0% Disallowed Auto"],
          ["Simplified Mileage (Cars/Vans)", "45p / 25p Tiers"],
          ["Use of Home Simplified Tiers", "25–101+ hrs/mo"],
          ["Net Business Profit Box", "Whole-£ Rounded"]
        ]
      },
      vi: {
        authority: "🇬🇧 Vương quốc Anh • HMRC Self Assessment (SA103S / SA103F)",
        title: "Biểu Mẫu Tự Khai Thuế Anh Quốc HMRC SA103S & SA103F",
        lead: "Tuân thủ chính xác kỳ năm tài chính và quy tắc khấu trừ chi phí hợp lệ của Cơ quan Thuế Vương quốc Anh (HMRC).",
        rules: [
          "Tự động lọc theo năm tài chính Anh (06/04 đến 05/04 năm sau) và chọn mẫu ngắn SA103S hoặc đầy đủ SA103F theo ngưỡng doanh thu.",
          "Tự tách thuế VAT trên biên lai và loại trừ 0% chi phí tiếp khách (Client Entertainment) đúng luật HMRC.",
          "Tính tự động mức khoán dặm xe HMRC (45p / 25p mỗi dặm) và bậc khấu trừ làm việc tại nhà theo giờ.",
          "Áp dụng chuẩn làm tròn đồng Bảng Anh (£) trên từng ô mã số kèm công thức Excel sống & PDF ảnh hóa đơn."
        ],
        code: "HMRC • SA103S / SA103F",
        fy: "06/04 – 05/04 (GBP £)",
        rows: [
          ["Ô SA103S (11–20) / SA103F (17–30)", "Khớp chuẩn mẫu HMRC"],
          ["Chi phí tiếp khách (Entertainment)", "Loại trừ 0% tự động"],
          ["Khấu trừ dặm xe (Mileage)", "Bậc 45p / 25p"],
          ["Khấu trừ làm việc tại nhà", "Bậc 25–101+ giờ/tháng"],
          ["Lợi nhuận tính thuế ròng", "Làm tròn chuẩn £"]
        ]
      }
    },
    ca: {
      en: {
        authority: "🇨🇦 Canada • CRA Form T2125",
        title: "Statement of Business or Professional Activities (CRA T2125)",
        lead: "Engineered for Canadian self-employed professionals, sole proprietors, and contractors preparing Form T2125.",
        rules: [
          "Maps expenses directly to official 4-digit CRA T2125 line numbers (Lines 8521 through 9270).",
          "Separates GST / HST / PST / QST taxes paid on inputs so net deductible expenses stay accurate for ITC claims.",
          "Applies the 50% deductible limit on Meals & Entertainment (Line 8523) automatically inside live Excel cells.",
          "Includes Motor Vehicle business-km proration (Chart A / Line 9281) and Business-Use-of-Home workspace calculation (Line 9945)."
        ],
        code: "CRA • Form T2125",
        fy: "Jan 1 – Dec 31 (CAD $)",
        rows: [
          ["Lines 8521–9270 • Operating Expenses", "4-Digit CRA Codes"],
          ["GST / HST Input Tax Separation", "Net vs Tax Split"],
          ["Line 8523 • Meals & Entertainment", "50% CRA Limit"],
          ["Line 9281 • Motor Vehicle Share", "Business-km Ratio"],
          ["Line 9945 • Business-Use-of-Home", "Live Proration"]
        ]
      },
      vi: {
        authority: "🇨🇦 Canada • Mẫu Thuế CRA Form T2125",
        title: "Báo Cáo Hoạt Động Kinh Doanh & Nghề Nghiệp Canada (T2125)",
        lead: "Chuẩn hóa cho người tự kinh doanh, freelancer và nhà thầu tại Canada kê khai biểu mẫu liên bang CRA T2125.",
        rules: [
          "Ánh xạ trực tiếp chi phí vào hệ thống mã 4 chữ số chính thức của CRA T2125 (từ Line 8521 đến 9270).",
          "Tách riêng thuế đầu vào GST / HST / PST / QST khỏi chi phí gốc để đối chiếu hoàn thuế đầu vào (ITC) chính xác.",
          "Tự động áp giới hạn khấu trừ 50% cho mục Ăn uống & Tiếp khách (Line 8523) ngay trong công thức bảng tính.",
          "Tích hợp bảng tính tỷ lệ km xe công việc (Chart A / Line 9281) và chi phí văn phòng tại nhà (Line 9945)."
        ],
        code: "CRA • Form T2125",
        fy: "01/01 – 31/12 (CAD $)",
        rows: [
          ["Line 8521–9270 • Chi phí hoạt động", "Mã 4 số chuẩn CRA"],
          ["Tách thuế đầu vào GST / HST", "Tách gốc & thuế"],
          ["Line 8523 • Ăn uống & Tiếp khách", "Tự cắt trần 50%"],
          ["Line 9281 • Chi phí phương tiện", "Tỷ lệ km kinh doanh"],
          ["Line 9945 • Văn phòng tại nhà", "Công thức tự động"]
        ]
      }
    },
    au: {
      en: {
        authority: "🇦🇺 Australia • ATO Business Schedule (NAT 2816 / 2679)",
        title: "ATO Sole Trader Business & Professional Items Workbook",
        lead: "Aligned with Australian Taxation Office financial years, GST-exclusive reporting, and official P8 schedule labels.",
        rules: [
          "Filters automatically by the Australian financial year (1 July to 30 June) and maps to ATO Item P8 labels (P1–P19).",
          "Separates 10% Australian GST cleanly for GST-registered sole traders and excludes non-deductible client entertainment (0%).",
          "Supports ATO Cents-per-kilometre car method (up to 5,000 business km) and Fixed-rate Work-From-Home hourly deduction.",
          "Produces clean live-formula Excel schedules + chronological PDF Receipt Annex for 5-year ATO record retention."
        ],
        code: "ATO • NAT 2816 / 2679",
        fy: "1 Jul – 30 Jun (AUD $)",
        rows: [
          ["Item P8 Labels (G through S / P1–P19)", "Official ATO Labels"],
          ["10% GST Input Tax Credit Split", "GST-Exclusive Net"],
          ["Client Meal Entertainment", "0% Non-Deductible"],
          ["Car Expenses (Cents per km)", "Capped 5,000 km"],
          ["Work-From-Home Fixed Rate", "Hours × ATO Rate"]
        ]
      },
      vi: {
        authority: "🇦🇺 Úc • Biểu Mẫu Kinh Doanh ATO (NAT 2816 / 2679)",
        title: "Bảng Kê Thuế Hộ Kinh Doanh Cá Thể Úc (ATO Business Schedule)",
        lead: "Khớp hoàn toàn kỳ năm tài chính Úc, quy tắc tách GST 10% và hệ thống nhãn mục P8 chính thức của Sở Thuế Úc (ATO).",
        rules: [
          "Tự động lọc chứng từ theo năm tài chính Úc (01/07 đến 30/06 năm sau) và gán đúng các ô nhãn ATO P8 (P1–P19).",
          "Tách chuẩn 10% thuế GST cho hộ có đăng ký GST và tự động loại 0% chi phí ăn uống tiếp khách theo luật ATO.",
          "Hỗ trợ phương pháp tính xe theo Cents/km (tối đa 5.000 km) và mức khoán giờ làm việc tại nhà (Fixed-rate WFH).",
          "Xuất bảng Excel công thức sống + PDF Phụ lục ảnh biên lai đáp ứng quy định lưu trữ chứng từ 5 năm của ATO."
        ],
        code: "ATO • NAT 2816 / 2679",
        fy: "01/07 – 30/06 (AUD $)",
        rows: [
          ["Nhãn mục P8 (P1–P19 chuẩn ATO)", "Khớp mẫu NAT 2816"],
          ["Tách thuế đầu vào GST 10%", "Giá gốc chưa GST"],
          ["Chi phí ăn uống tiếp khách", "Loại trừ 0% chuẩn ATO"],
          ["Khấu trừ xe (Cents / km)", "Trần 5.000 km"],
          ["Làm việc tại nhà (Fixed Rate)", "Số giờ × Mức ATO"]
        ]
      }
    },
    global: {
      en: {
        authority: "🌍 Global & 91 Languages • Universal Expense Tax Ledger",
        title: "Multi-Currency Category Summary for Singapore, Ireland, NZ & Worldwide",
        lead: "Operating outside the 4 dedicated form markets? BillSnap AI's General Tax Profile organizes every receipt cleanly in 91 native languages.",
        rules: [
          "Groups revenue and deductible expenses by structured business categories with separate tax/VAT/GST columns.",
          "Ready-made revenue & expense summaries ideal for Singapore IRAS Form B/B1 (2-Line & 4-Line), Ireland Form 11, or NZ IR3.",
          "Full interface and exported Excel/PDF report localization across 91 global languages (automatic device language match).",
          "Hand clean live-formula .xlsx workbooks and numbered PDF receipt photo annexes to any accountant worldwide."
        ],
        code: "Universal Tax Ledger",
        fy: "Custom Period • Multi-Currency",
        rows: [
          ["Supported UI & Report Languages", "91 Native Languages"],
          ["Tax / VAT / GST Column Split", "Automatic AI OCR"],
          ["Excel Workbook Formulas", "100% Live & Editable"],
          ["PDF Receipt Photo Annex", "Numbered & Indexed"],
          ["Account or Cloud Lock-In", "None (100% Local)"]
        ]
      },
      vi: {
        authority: "🌍 Quốc Tế & 91 Ngôn Ngữ • Hồ Sơ Báo Cáo Thuế Chung",
        title: "Sổ Tổng Hợp Chi Phí Đa Tiền Tệ Cho Singapore, Ireland, NZ & Toàn Cầu",
        lead: "Dành cho người dùng tại Singapore, Châu Âu, Châu Á và mọi quốc gia khác với giao diện & báo cáo dịch chuẩn 91 ngôn ngữ.",
        rules: [
          "Tổng hợp doanh thu và chi phí theo hệ thống danh mục chuẩn, tách riêng cột tiền trước thuế và thuế VAT / GST.",
          "Cấu trúc tổng hợp cực gọn để điền tờ khai Singapore IRAS Form B/B1 (2 dòng / 4 dòng), Ireland, New Zealand hoặc gửi kế toán.",
          "Tự động nhận diện ngôn ngữ điện thoại và xuất báo cáo chuẩn xác trên 91 ngôn ngữ toàn cầu.",
          "Xuất file Excel (.xlsx) công thức sống tùy biến tự do kèm file PDF Phụ lục đánh số thứ tự từng ảnh hóa đơn gốc."
        ],
        code: "Hồ Sơ Báo Cáo Chung",
        fy: "Tùy chọn kỳ • Đa tiền tệ",
        rows: [
          ["Ngôn ngữ giao diện & báo cáo", "91 Ngôn ngữ"],
          ["Bóc tách cột Thuế VAT / GST", "AI tự động trích xuất"],
          ["Bảng tính Excel (.xlsx)", "Công thức sống 100%"],
          ["Phụ lục PDF ảnh hóa đơn", "Đánh mã đối chiếu"],
          ["Yêu cầu tài khoản / Đăng nhập", "Không (Lưu trên máy)"]
        ]
      }
    }
  };

  const TEXT = {
    en: {
      page_title: "BillSnap AI — AI Receipt Scanner & Official Tax Form Exporter (US, UK, CA, AU)",
      meta_desc: "Scan paper receipts & PDF invoices with AI and export official live-formula Excel tax forms for US (IRS Schedule C), UK (HMRC SA103), Canada (CRA T2125), Australia (ATO) & 91 languages. No login required, 100% on-device privacy.",
      brand_sub: "AI Receipt & Tax Form Assistant",
      nav_forms: "Country Tax Forms",
      nav_security: "No-Login Privacy",
      nav_demo: "App Tour",
      nav_compare: "Comparison",
      nav_support: "Support",
      nav_privacy: "Privacy Policy",
      nav_terms: "Terms",
      nav_download: "Download Free",
      hero_badge: "✨ NEW v1.1.0 • OFFICIAL TAX FORMS FOR US, UK, CANADA & AUSTRALIA",
      hero_title_1: "Snap Receipts. Export ",
      hero_title_accent: "Official Tax Forms",
      hero_title_2: " in One Tap.",
      hero_sub: "Built for freelancers, sole traders, independent contractors, and small businesses. Extract crumpled receipts & PDF invoices with AI, apply local tax deduction rules automatically, and export live-formula Excel (.xlsx) workbooks + PDF Receipt Photo Annexes.",
      free_box_title: "🎁 Transparent Free Start — Try Everything Before Subscribing:",
      free_1: "15 Free AI Receipt Scans Included",
      free_2: "Free Live-Formula Excel & PDF Annex Exports",
      free_3: "No Login or Account Creation Required",
      store_apple_sub: "Download on the",
      store_google_sub: "Get it on",
      flag_us: "🇺🇸 US IRS Schedule C",
      flag_uk: "🇬🇧 UK HMRC SA103",
      flag_ca: "🇨🇦 Canada CRA T2125",
      flag_au: "🇦🇺 Australia ATO",
      flag_gl: "🌍 91 Languages",
      mockup_note: "Runs natively on iPhone & Android • Zero account registration",
      tax_eyebrow: "BUILT-IN GOVERNMENT TAX WORKBOOKS",
      tax_heading: "Not Just a CSV Dump — Real Country Tax Forms",
      tax_desc: "Select your tax jurisdiction below to see the exact government form structure, fiscal year, and tax deduction caps automated by BillSnap AI.",
      tab_us: "🇺🇸 US • Schedule C",
      tab_uk: "🇬🇧 UK • HMRC SA103",
      tab_ca: "🇨🇦 Canada • T2125",
      tab_au: "🇦🇺 Australia • ATO",
      tab_global: "🌍 Global • 91 Langs",
      pill_xlsx: "📊 Live-Formula .XLSX",
      pill_pdf: "📎 Original Receipt .PDF Annex",
      pill_offline: "🔒 Calculated 100% On-Device",
      sec_eyebrow: "STRICT FINANCIAL PRIVACY BY DESIGN",
      sec_heading: "Zero Login. Zero Cloud Snooping. Your Books Stay on Your Phone.",
      sec_desc: "Unlike cloud accounting apps that force you to register an account, link bank logins, and store sensitive invoices on third-party servers, BillSnap AI keeps you in total control.",
      sec_1_title: "No Login • No Account Required",
      sec_1_desc: "Install and start scanning receipts immediately. BillSnap AI never asks for an email sign-up, phone number, password, or bank login to use the app.",
      sec_2_title: "100% On-Device SQLite Ledger",
      sec_2_desc: "All receipt records, merchant totals, mileage entries, and tax profiles reside locally on your physical iPhone or Android device.",
      sec_3_title: "AES-256 Hardware-Locked Tax IDs",
      sec_3_desc: "Optional taxpayer numbers (SSN/EIN, UK UTR, Canadian SIN, Australian ABN/TFN) used on exported forms are encrypted via iOS Keychain / Android Keystore and never sent to any server or AI.",
      sec_4_title: "Private iCloud, Drive & ZIP Backup",
      sec_4_desc: "Back up directly to your own personal Apple iCloud, Google Drive, or portable ZIP archive to switch seamlessly between iPhone and Android.",
      demo_eyebrow: "REAL APP WALKTHROUGH",
      demo_heading: "From Paper Receipt to Audit-Ready Workbook in Seconds",
      demo_desc: "Watch real-device scanning and browse key screens inside BillSnap AI.",
      comp_eyebrow: "HONEST VALUE COMPARISON",
      comp_heading: "Why Self-Employed Pros Choose BillSnap AI",
      comp_desc: "Official multi-country tax schedules without $200–$400/year bookkeeping bloat.",
      th_item: "Capability",
      th_manual: "Shoebox & Manual Excel",
      th_generic: "Typical Cloud Receipt Apps",
      th_bs: "BillSnap AI (v1.1.0)",
      c1_k: "Account & Login Requirement",
      c1_m: "None, but hours of manual typing",
      c1_g: "Mandatory email account & cloud sync",
      c1_b: "Zero login / No account required",
      c2_k: "Official Country Tax Workbooks",
      c2_m: "Build formulas yourself from scratch",
      c2_g: "Generic CSV/PDF list only (no government forms)",
      c2_b: "US Schedule C, UK SA103, CA T2125, AU ATO + Global",
      c3_k: "Country Meal & VAT/GST Rules",
      c3_m: "Easy to miscalculate & risk audit",
      c3_g: "Manual tax adjustments required",
      c3_b: "Auto 50% US/CA meals, 0% UK/AU entertainment & VAT/GST split",
      c4_k: "Tax ID & Data Storage",
      c4_m: "Unencrypted local spreadsheets",
      c4_g: "Uploaded to vendor cloud databases",
      c4_b: "100% on-device SQLite + AES-256 Keychain/Keystore",
      c5_k: "Supported Languages",
      c5_m: "Single language",
      c5_g: "Usually English + 3–5 languages",
      c5_b: "91 languages (UI + Tax Guides + Exported Reports)",
      sup_eyebrow: "OFFICIAL APP SUPPORT & FAQ",
      sup_heading: "Need Help? Fast Support Built Right Into the App",
      sup_desc: "Answers to common questions for iOS and Android users.",
      faq_1_q: "How do I report an issue or request a feature?",
      faq_1_a: "Open BillSnap AI → tap Menu → tap 'Report Issue / Feedback'. You can send technical diagnostics or an optional screenshot in 1 tap — no private receipts or tax IDs are ever attached.",
      faq_2_q: "How do I transfer my receipts to a new phone (iOS ⇄ Android)?",
      faq_2_a: "Go to Settings → Backup & Restore. Export a complete portable .ZIP backup (or sync via your private iCloud / Google Drive) and restore it on your new iPhone or Android phone in seconds.",
      faq_3_q: "How do I restore my Pro subscription?",
      faq_3_a: "Open BillSnap AI → Upgrade / Pro screen → tap 'Restore Purchases' while signed in to the same Apple ID or Google Play account. Subscriptions can be managed anytime in your device's App Store / Google Play settings.",
      faq_4_q: "Does BillSnap AI replace a certified CPA or chartered accountant?",
      faq_4_a: "BillSnap AI automates receipt extraction, country tax mapping, and live-formula Excel/PDF schedules so you or your accountant save hours of prep work. Always review final figures before filing with IRS, HMRC, CRA, ATO, or local tax authorities.",
      contact_title: "Direct Engineering & Customer Support",
      contact_sub: "We typically respond within 24 hours.",
      footer_disclaimer: "Tax Disclaimer: BillSnap AI is an independent self-help bookkeeping and tax-organization software tool. It does not provide certified CPA, legal, or tax advisory services, and is not affiliated with the IRS, HMRC, CRA, ATO, or IRAS.",
      footer_copy: "© 2026 BillSnap AI • Published by Assist Studio (Van Trung Tran). All rights reserved.",
      mobile_sub: "15 Free AI Scans • No Login"
    },
    vi: {
      page_title: "BillSnap AI — Quét Hóa Đơn AI & Xuất Biểu Mẫu Thuế Chuẩn (Mỹ, Anh, Canada, Úc)",
      meta_desc: "Quét hóa đơn giấy & PDF bằng AI, tự động xuất Excel công thức sống theo mẫu thuế Mỹ (IRS Schedule C), Anh (HMRC SA103), Canada (CRA T2125), Úc (ATO) & Báo cáo chung 91 ngôn ngữ. Không cần đăng nhập, bảo mật 100% trên máy.",
      brand_sub: "Quét Hóa Đơn & Xuất Báo Cáo Thuế AI",
      nav_forms: "Biểu mẫu 4 Quốc gia",
      nav_security: "Bảo mật Không tài khoản",
      nav_demo: "Trải nghiệm App",
      nav_compare: "So sánh",
      nav_support: "Hỗ trợ",
      nav_privacy: "Chính sách bảo mật",
      nav_terms: "Điều khoản",
      nav_download: "Tải miễn phí",
      hero_badge: "✨ BẢN MỚI v1.1.0 • BIỂU MẪU THUẾ CHÍNH PHỦ MỸ, ANH, CANADA & ÚC",
      hero_title_1: "Chụp Hóa Đơn. Xuất ",
      hero_title_accent: "Biểu Mẫu Thuế Chuẩn",
      hero_title_2: " Chỉ 1 Chạm.",
      hero_sub: "Trợ lý kế toán chi phí dành cho freelancer, hộ kinh doanh cá thể và doanh nghiệp nhỏ. AI bóc tách hóa đơn nhăn/mờ & PDF trong vài giây, tự áp luật khấu trừ từng nước và xuất file Excel (.xlsx) công thức sống kèm PDF Phụ lục ảnh hóa đơn gốc.",
      free_box_title: "🎁 Dùng Thử Minh Bạch — Trải Nghiệm Đầy Đủ Ngay Khi Tải Về:",
      free_1: "Tặng sẵn 15 lượt quét AI miễn phí",
      free_2: "Miễn phí xuất Excel công thức sống & PDF phụ lục ảnh",
      free_3: "Không yêu cầu đăng nhập hay tạo tài khoản",
      store_apple_sub: "Tải về trên",
      store_google_sub: "Tải nội dung trên",
      flag_us: "🇺🇸 Mỹ IRS Schedule C",
      flag_uk: "🇬🇧 Anh HMRC SA103",
      flag_ca: "🇨🇦 Canada CRA T2125",
      flag_au: "🇦🇺 Úc ATO",
      flag_gl: "🌍 91 Ngôn ngữ",
      mockup_note: "Hỗ trợ đồng bộ cả iPhone & Android • Không cần đăng ký tài khoản",
      tax_eyebrow: "TÍCH HỢP SẴN BIỂU MẪU THUẾ CHÍNH PHỦ",
      tax_heading: "Không Chỉ Xuất File Thô — Khớp Chuẩn Tờ Khai Từng Nước",
      tax_desc: "Bấm chọn từng thị trường bên dưới để xem cấu trúc mã ô, kỳ năm tài chính và quy tắc tách thuế được BillSnap AI tự động hóa.",
      tab_us: "🇺🇸 Mỹ • Schedule C",
      tab_uk: "🇬🇧 Anh • HMRC SA103",
      tab_ca: "🇨🇦 Canada • T2125",
      tab_au: "🇦🇺 Úc • ATO",
      tab_global: "🌍 Quốc tế • 91 Ngôn ngữ",
      pill_xlsx: "📊 Excel .XLSX Công thức sống",
      pill_pdf: "📎 Phụ lục .PDF Ảnh hóa đơn gốc",
      pill_offline: "🔒 Tính toán 100% trên thiết bị",
      sec_eyebrow: "KIẾN TRÚC BẢO MẬT TÀI CHÍNH TUYỆT ĐỐI",
      sec_heading: "Không Đăng Nhập. Không Thu Thập Đám Mây. Sổ Sách Nằm Trên Máy Của Bạn.",
      sec_desc: "Khác hẳn các ứng dụng kế toán bắt buộc tạo tài khoản email, liên kết ngân hàng và đẩy toàn bộ hóa đơn lên máy chủ bên thứ ba, BillSnap AI trao trọn quyền kiểm soát cho bạn.",
      sec_1_title: "Không Đăng Nhập • Không Tài Khoản",
      sec_1_desc: "Tải ứng dụng về là quét hóa đơn và xuất báo cáo ngay lập tức. App hoàn toàn không yêu cầu đăng ký tài khoản, không xin email, số điện thoại hay mật khẩu.",
      sec_2_title: "Cơ Sở Dữ Liệu SQLite 100% Trên Máy",
      sec_2_desc: "Toàn bộ hóa đơn, số tiền, lịch trình dặm xe và hồ sơ thuế được lưu trữ cục bộ ngay trên chiếc iPhone hoặc điện thoại Android của riêng bạn.",
      sec_3_title: "Mã Hóa Phần Cứng AES-256 Mã Số Thuế",
      sec_3_desc: "Mã số thuế tùy chọn (SSN/EIN, UTR Anh, SIN Canada, ABN/TFN Úc) dùng để in lên tờ khai được khóa cứng trong iOS Keychain / Android Keystore, không bao giờ gửi lên máy chủ hay AI.",
      sec_4_title: "Sao Lưu Riêng Tư iCloud, Drive & ZIP",
      sec_4_desc: "Chủ động sao lưu vào iCloud, Google Drive cá nhân của chính bạn hoặc xuất gói .ZIP để chuyển dữ liệu mượt mà giữa iPhone và Android.",
      demo_eyebrow: "TRÌNH DIỄN GIAO DIỆN THỰC TẾ",
      demo_heading: "Từ Biên Lai Giấy Sang Hồ Sơ Khai Thuế Trong Vài Giây",
      demo_desc: "Xem video thao tác thực tế trên điện thoại và bộ màn hình tính năng cốt lõi.",
      comp_eyebrow: "SO SÁNH HIỆU QUẢ THỰC TẾ",
      comp_heading: "Vì Sao Người Tự Kinh Doanh Chọn BillSnap AI?",
      comp_desc: "Đầy đủ biểu mẫu thuế quốc tế mà không tốn hàng trăm đô phí thuê bao đám mây mỗi năm.",
      th_item: "Tiêu chí",
      th_manual: "Giữ giấy & Nhập Excel tay",
      th_generic: "App quét hóa đơn thông thường",
      th_bs: "BillSnap AI (v1.1.0)",
      c1_k: "Yêu cầu tài khoản & Đăng nhập",
      c1_m: "Không, nhưng mất hàng giờ gõ tay",
      c1_g: "Bắt buộc đăng ký tài khoản & đồng bộ mây",
      c1_b: "Không cần đăng nhập / Không dùng tài khoản",
      c2_k: "Biểu mẫu thuế chuẩn Chính phủ",
      c2_m: "Tự kẻ bảng và viết công thức thủ công",
      c2_g: "Chỉ xuất danh sách CSV thô (không có tờ khai)",
      c2_b: "Mỹ Schedule C, Anh SA103, Canada T2125, Úc ATO + Báo cáo chung",
      c3_k: "Quy tắc Ăn uống & Tách VAT/GST",
      c3_m: "Dễ tính nhầm, rủi ro bị phạt kiểm toán",
      c3_g: "Phải tự lọc và trừ tay bên ngoài",
      c3_b: "Tự cắt 50% ăn uống Mỹ/CA, loại 0% Anh/Úc & tách VAT/GST",
      c4_k: "Lưu trữ dữ liệu & Mã số thuế",
      c4_m: "File rời rạc không mã hóa",
      c4_g: "Lưu trên máy chủ công ty phần mềm",
      c4_b: "100% trên máy (SQLite) + khóa phần cứng AES-256",
      c5_k: "Ngôn ngữ hỗ trợ",
      c5_m: "1 ngôn ngữ",
      c5_g: "Thường chỉ Tiếng Anh + 3–5 tiếng",
      c5_b: "91 ngôn ngữ (Giao diện + Sổ tay luật thuế + File xuất)",
      sup_eyebrow: "TRUNG TÂM HỖ TRỢ & GIẢI ĐÁP",
      sup_heading: "Cần Hỗ Trợ? Kết Nối Kỹ Thuật Ngay Trong Ứng Dụng",
      sup_desc: "Giải đáp nhanh các câu hỏi thường gặp trên cả iOS và Android.",
      faq_1_q: "Làm sao để gửi báo lỗi hoặc góp ý tính năng nhanh nhất?",
      faq_1_a: "Mở BillSnap AI → vào Menu → bấm 'Báo lỗi / Góp ý'. Bạn có thể gửi thông số chẩn đoán kỹ thuật kèm ảnh chụp màn hình tùy chọn chỉ với 1 chạm — cam kết không bao giờ đính kèm hóa đơn riêng tư hay mã số thuế.",
      faq_2_q: "Đổi điện thoại từ iPhone sang Android (hoặc ngược lại) chuyển dữ liệu thế nào?",
      faq_2_a: "Vào Cài đặt → Sao lưu & Khôi phục. Xuất file sao lưu .ZIP đa nền tảng (hoặc lưu lên iCloud / Google Drive cá nhân) rồi khôi phục sang máy mới trong vài giây, giữ nguyên đủ cả ảnh hóa đơn.",
      faq_3_q: "Làm thế nào để khôi phục gói thuê bao Pro khi cài lại máy?",
      faq_3_a: "Mở màn hình Nâng cấp Pro trong ứng dụng → bấm 'Khôi phục giao dịch mua (Restore Purchases)' bằng đúng tài khoản Apple ID hoặc Google Play đã đăng ký.",
      faq_4_q: "BillSnap AI có thay thế đại lý thuế hay kế toán viên chứng nhận không?",
      faq_4_a: "BillSnap AI tự động hóa việc bóc tách biên lai, phân loại mã thuế và dựng sẵn bảng tính công thức sống giúp bạn hoặc kế toán tiết kiệm hàng chục giờ tổng hợp. Bạn luôn chủ động kiểm tra lại số liệu trước khi nộp cho cơ quan thuế.",
      contact_title: "Liên Hệ Trực Tiếp Bộ Phận Kỹ Thuật",
      contact_sub: "Phản hồi hỗ trợ trong vòng 24 giờ làm việc.",
      footer_disclaimer: "Miễn trừ trách nhiệm: BillSnap AI là phần mềm tiện ích độc lập hỗ trợ quản lý hóa đơn và lập bảng tính chuẩn bị khai thuế. Ứng dụng không cung cấp dịch vụ tư vấn pháp lý/CPA và không trực thuộc IRS, HMRC, CRA, ATO hay IRAS.",
      footer_copy: "© 2026 BillSnap AI • Phát hành bởi Assist Studio (Van Trung Tran). Bảo lưu mọi quyền.",
      mobile_sub: "15 lượt quét AI miễn phí • Không cần đăng nhập"
    }
  };

  const GALLERY = {
    en: [
      { file: "01_home_ledger.png", title: "Smart Expense Ledger", desc: "Clean chronological view of receipts, tax totals, and categories." },
      { file: "02_receipt_detail.png", title: "AI Receipt & Tax Extraction", desc: "Reads merchant, date, VAT/GST/sales tax, and line items in seconds." },
      { file: "07_us_tax_market_hub.png", title: "Country Tax Form Hub", desc: "Dedicated tax profiles for US, UK, Canada, Australia & General reports." },
      { file: "06_reports_export_sheet.png", title: "Live Excel & PDF Annex", desc: "1-tap export of unlocked .xlsx formulas + original receipt photo PDF." },
      { file: "04_analytics_dashboard.png", title: "Visual Deduction Analytics", desc: "Spot top write-off categories and monthly business spending trends." },
      { file: "05_cloud_backup_privacy.png", title: "No-Login Local Vault", desc: "100% on-device SQLite with private iCloud, Google Drive & ZIP backup." }
    ],
    vi: [
      { file: "01_home_ledger.png", title: "Sổ Chi Phí Thông Minh", desc: "Quản lý trực quan toàn bộ biên lai, thuế và nhóm chi phí khấu trừ." },
      { file: "02_receipt_detail.png", title: "AI Bóc Tách Hóa Đơn & Thuế", desc: "Đọc chuẩn tên cửa hàng, ngày giờ, tiền thuế VAT/GST và từng món hàng." },
      { file: "07_us_tax_market_hub.png", title: "Hồ Sơ Thuế Đa Thị Trường", desc: "Tách riêng biểu mẫu chuẩn Mỹ, Anh, Canada, Úc và Hồ sơ báo cáo chung." },
      { file: "06_reports_export_sheet.png", title: "Xuất Excel Sống & PDF Ảnh", desc: "1 chạm xuất bảng tính .xlsx công thức sống kèm phụ lục PDF ảnh gốc." },
      { file: "04_analytics_dashboard.png", title: "Biểu Đồ Thống Kê Khấu Trừ", desc: "Theo dõi nhanh tỷ trọng chi tiêu và ước tính chi phí hợp lệ theo kỳ." },
      { file: "05_cloud_backup_privacy.png", title: "Bảo Mật Không Cần Tài Khoản", desc: "Lưu 100% trên máy, sao lưu riêng tư qua iCloud, Google Drive hoặc ZIP." }
    ]
  };

  let currentLang = 'en';
  let currentMarket = 'us';

  function renderTaxPanel() {
    const m = (TAX_MARKETS[currentMarket] || TAX_MARKETS.us)[currentLang] || TAX_MARKETS.us.en;
    const authEl = document.getElementById('tax-panel-authority');
    const titleEl = document.getElementById('tax-panel-title');
    const leadEl = document.getElementById('tax-panel-lead');
    const listEl = document.getElementById('tax-panel-rules');
    const codeEl = document.getElementById('tax-sheet-code');
    const fyEl = document.getElementById('tax-sheet-fy');
    const rowsEl = document.getElementById('tax-sheet-rows');

    if (authEl) authEl.textContent = m.authority;
    if (titleEl) titleEl.textContent = m.title;
    if (leadEl) leadEl.textContent = m.lead;
    if (codeEl) codeEl.textContent = m.code;
    if (fyEl) fyEl.textContent = m.fy;

    if (listEl) {
      listEl.innerHTML = m.rules.map(r =>
        `<li><span class="bs-check-badge">✓</span><span>${r}</span></li>`
      ).join('');
    }
    if (rowsEl) {
      rowsEl.innerHTML = m.rows.map(([k, v]) =>
        `<div class="bs-sheet-row"><span>${k}</span><span>${v}</span></div>`
      ).join('');
    }

    document.querySelectorAll('.bs-tax-tab').forEach(btn => {
      const active = btn.getAttribute('data-market') === currentMarket;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function renderGallery() {
    const folder = currentLang === 'vi' ? 'vi' : 'en';
    const heroImg = document.getElementById('bs-hero-screen');
    if (heroImg) {
      heroImg.src = `assets/billsnap/screens/${folder}/01_home_ledger.png`;
    }
    const track = document.getElementById('bs-gallery-track');
    if (!track) return;
    const items = GALLERY[currentLang] || GALLERY.en;
    track.innerHTML = items.map(item => `
      <div class="bs-gallery-card">
        <div class="bs-gallery-img-wrap">
          <img src="assets/billsnap/screens/${folder}/${item.file}" alt="${item.title}" loading="lazy">
        </div>
        <div class="bs-gallery-caption">
          <h4>${item.title}</h4>
          <p>${item.desc}</p>
        </div>
      </div>
    `).join('');
  }

  function applyLang(lang) {
    currentLang = (lang === 'vi') ? 'vi' : 'en';
    document.documentElement.lang = currentLang;
    const dict = TEXT[currentLang];

    document.title = dict.page_title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.meta_desc);

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });

    const btnEn = document.getElementById('bs-lang-en');
    const btnVi = document.getElementById('bs-lang-vi');
    if (btnEn) btnEn.classList.toggle('active', currentLang === 'en');
    if (btnVi) btnVi.classList.toggle('active', currentLang === 'vi');

    renderTaxPanel();
    renderGallery();
  }

  window.setBillSnapLang = function (lang) {
    const clean = (lang === 'vi') ? 'vi' : 'en';
    try {
      sessionStorage.setItem('bs_manual_lang', clean);
      localStorage.setItem('site_lang', clean);
      localStorage.setItem('studio_lang', clean);
    } catch (e) {}
    applyLang(clean);
  };

  window.setBillSnapMarket = function (market) {
    if (!TAX_MARKETS[market]) return;
    currentMarket = market;
    renderTaxPanel();
  };

  async function detectGeoAndLang() {
    const params = new URLSearchParams(window.location.search);
    const qLang = (params.get('lang') || '').toLowerCase();
    const qMarket = (params.get('market') || '').toLowerCase();
    if (TAX_MARKETS[qMarket]) currentMarket = qMarket;

    if (qLang === 'vi' || qLang === 'en') return qLang;
    try {
      const manual = sessionStorage.getItem('bs_manual_lang');
      if (manual === 'vi' || manual === 'en') return manual;
    } catch (e) {}

    // Geo-IP check to auto-highlight the visitor's local tax tab (UK -> uk, CA -> ca, AU -> au, SG/IE/NZ -> global, VN -> vi)
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 1400);
      const res = await fetch('https://api.country.is/', { signal: ctrl.signal });
      clearTimeout(t);
      if (res.ok) {
        const d = await res.json();
        const cc = String(d.country || '').toUpperCase();
        if (!qMarket) {
          if (cc === 'GB') currentMarket = 'uk';
          else if (cc === 'CA') currentMarket = 'ca';
          else if (cc === 'AU') currentMarket = 'au';
          else if (cc === 'SG' || cc === 'IE' || cc === 'NZ') currentMarket = 'global';
          else if (cc === 'US') currentMarket = 'us';
        }
        return cc === 'VN' ? 'vi' : 'en';
      }
    } catch (e) {}

    try {
      const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').toLowerCase();
      if (tz.includes('ho_chi_minh') || tz.includes('saigon')) return 'vi';
      if (!qMarket) {
        if (tz.includes('london')) currentMarket = 'uk';
        else if (tz.includes('toronto') || tz.includes('vancouver')) currentMarket = 'ca';
        else if (tz.includes('sydney') || tz.includes('melbourne') || tz.includes('brisbane') || tz.includes('perth')) currentMarket = 'au';
        else if (tz.includes('singapore') || tz.includes('dublin') || tz.includes('auckland')) currentMarket = 'global';
      }
    } catch (e) {}

    return (navigator.language || '').toLowerCase().startsWith('vi') ? 'vi' : 'en';
  }

  document.addEventListener('DOMContentLoaded', async () => {
    // Track App Store & Google Play outbound clicks via GA4 beacon
    document.querySelectorAll('[data-store-track]').forEach(a => {
      a.addEventListener('click', () => {
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'store_download_click', {
            store: a.getAttribute('data-store-track'),
            active_tax_tab: currentMarket,
            page_lang: currentLang,
            transport_type: 'beacon'
          });
        }
      });
    });

    const quickLang = ((navigator.language || '').toLowerCase().startsWith('vi')) ? 'vi' : 'en';
    applyLang(quickLang);

    const resolvedLang = await detectGeoAndLang();
    applyLang(resolvedLang);
  });
})();
