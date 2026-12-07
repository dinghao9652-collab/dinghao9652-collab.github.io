/*
 * Conference Deadline Database
 *
 * status: "confirmed" or "estimated"
 * deadline: ISO 8601 timestamp with UTC offset
 * Date-only events: YYYY-MM-DD
 *
 * Estimated dates are based on the previous edition.
 * Update the deadline, status, zone and URL when
 * the official CFP becomes available.
 */

const DEADLINES_LAST_CHECKED = "2026-12-07";

const CONFERENCE_DEADLINES = [

  // ==========================================
  // CONFIRMED DEADLINES
  // ==========================================

  {
    name: "DATE 2027",
    event: "Camera-ready submission",
    deadline: "2026-12-16T23:59:59-12:00",
    zone: "AoE",
    status: "confirmed",
    url: "https://www.date-conference.com/author-guidelines"
  },

  {
    name: "FCCM 2027",
    event: "Abstract submission",
    deadline: "2027-01-10",
    zone: "AoE",
    status: "confirmed",
    note: "Official hour not specified.",
    url: "https://www.fccm.org/call-for-papers-2027/"
  },
  {
    name: "FCCM 2027",
    event: "Full paper submission",
    deadline: "2027-01-17",
    zone: "AoE",
    status: "confirmed",
    note: "Official hour not specified.",
    url: "https://www.fccm.org/call-for-papers-2027/"
  },

  {
    name: "ISCAS 2027",
    event: "Author notification",
    deadline: "2027-01-20T23:59:00-06:00",
    zone: "UTC-6",
    status: "confirmed",
    url: "https://2027.ieee-iscas.org/submission"
  },

  {
    name: "VLSI Symposium 2027",
    event: "Full paper submission",
    deadline: "2027-01-25T23:59:00+09:00",
    zone: "JST",
    status: "confirmed",
    url: "https://www.vlsisymposium.org/"
  },

  {
    name: "DAC 2027",
    event: "Author notification",
    deadline: "2027-03-08",
    status: "confirmed",
    url: "https://dac.com/2027/program/research-manuscript-submissions"
  },

  {
    name: "ISCA 2027",
    event: "Author notification",
    deadline: "2027-03-26T23:59:00-12:00",
    zone: "AoE",
    status: "confirmed",
    url: "https://www.iscaconf.org/isca2027/"
  },

  // ==========================================
  // ESTIMATED DEADLINES
  // ==========================================

  {
    name: "MICRO 2027",
    event: "Abstract submission",
    deadline: "2027-03-31T23:59:00-04:00",
    zone: "EDT",
    status: "estimated",
    basis: "MICRO 2026",
    source: "https://www.microarch.org/micro59/submit/papers.php",
    url: "https://www.microarch.org/"
  },
  {
    name: "MICRO 2027",
    event: "Full paper submission",
    deadline: "2027-04-07T23:59:00-04:00",
    zone: "EDT",
    status: "estimated",
    basis: "MICRO 2026",
    source: "https://www.microarch.org/micro59/submit/papers.php",
    url: "https://www.microarch.org/"
  },

  {
    name: "ICCAD 2027",
    event: "Abstract submission",
    deadline: "2027-04-07T23:59:00-12:00",
    zone: "AoE",
    status: "estimated",
    basis: "ICCAD 2026",
    source: "https://iccad.com/2026/authors/call-for-papers",
    url: "https://iccad.com/"
  },
  {
    name: "ICCAD 2027",
    event: "Full paper submission",
    deadline: "2027-04-14T23:59:00-12:00",
    zone: "AoE",
    status: "estimated",
    basis: "ICCAD 2026",
    source: "https://iccad.com/2026/authors/call-for-papers",
    url: "https://iccad.com/"
  },

  {
    name: "ASPLOS 2028",
    event: "April cycle - Full paper submission",
    deadline: "2027-04-15",
    zone: "AoE",
    status: "estimated",
    basis: "ASPLOS 2027",
    source: "https://www.asplos-conference.org/asplos2027/cfp/",
    url: "https://www.asplos-conference.org/"
  },

  {
    name: "HPCA 2028",
    event: "Abstract submission",
    deadline: "2027-07-24T23:59:00-12:00",
    zone: "AoE",
    status: "estimated",
    basis: "HPCA 2027",
    source: "https://conf.researchr.org/track/hpca-2027/hpca-2027-main-conference/",
    url: "https://hpca-conf.org/"
  },
  {
    name: "HPCA 2028",
    event: "Full paper submission",
    deadline: "2027-07-31T23:59:00-12:00",
    zone: "AoE",
    status: "estimated",
    basis: "HPCA 2027",
    source: "https://conf.researchr.org/track/hpca-2027/hpca-2027-main-conference/",
    url: "https://hpca-conf.org/"
  },

  {
    name: "ASPLOS 2028",
    event: "September cycle - Full paper submission",
    deadline: "2027-09-09",
    zone: "AoE",
    status: "estimated",
    basis: "ASPLOS 2027",
    source: "https://www.asplos-conference.org/asplos2027/cfp/",
    url: "https://www.asplos-conference.org/"
  },

  // ==========================================
  // HISTORICAL DEADLINES
  // ==========================================

  {
    name: "ISCA 2027",
    event: "Full paper submission",
    deadline: "2026-11-16T23:59:00-12:00",
    zone: "AoE",
    status: "confirmed",
    url: "https://www.iscaconf.org/isca2027/"
  },
  {
    name: "DAC 2027",
    event: "Full paper submission",
    deadline: "2026-11-18T17:00:00-08:00",
    zone: "PST",
    status: "confirmed",
    url: "https://dac.com/2027/program/research-manuscript-submissions"
  }

];


// BEGIN EXTRA DEADLINES

{
  const additionalDeadlines = [

    // ========================================
    // ICCD - Computer Architecture
    // ========================================

    {
      series: "ICCD",
      name: "ICCD 2027",
      event: "Abstract registration",
      deadline: "2027-06-03T23:59:59-12:00",
      zone: "AoE",
      status: "estimated",
      basis: "ICCD 2026 deadline records",
      source: "https://conferenceradar.gitlab.io/?c=iccd",
      url: "https://www.iccd-conf.com/",
      note: "Previous-edition dates from secondary sources."
    },
    {
      series: "ICCD",
      name: "ICCD 2027",
      event: "Full paper submission",
      deadline: "2027-06-10T23:59:59-12:00",
      zone: "AoE",
      status: "estimated",
      basis: "ICCD 2026 deadline records",
      source: "https://conferenceradar.gitlab.io/?c=iccd",
      url: "https://www.iccd-conf.com/",
      note: "Previous-edition dates from secondary sources."
    },

    // ========================================
    // ASP-DAC - EDA
    // ========================================

    {
      series: "ASP-DAC",
      name: "ASP-DAC 2028",
      event: "Abstract registration",
      deadline: "2027-07-11T17:00:00-12:00",
      zone: "AoE",
      status: "estimated",
      basis: "ASP-DAC 2027 CFP",
      source: "https://www.aspdac.com/aspdac2027/cfp/",
      url: "https://www.aspdac.com/"
    },
    {
      series: "ASP-DAC",
      name: "ASP-DAC 2028",
      event: "Full paper submission",
      deadline: "2027-07-18T17:00:00-12:00",
      zone: "AoE",
      status: "estimated",
      basis: "ASP-DAC 2027 CFP",
      source: "https://www.aspdac.com/aspdac2027/cfp/",
      url: "https://www.aspdac.com/"
    },

    // ========================================
    // ISSCC - Solid-State Circuits
    // ========================================

    {
      series: "ISSCC",
      name: "ISSCC 2028",
      event: "Full paper submission",
      deadline: "2027-09-09T15:00:00-04:00",
      zone: "EDT",
      status: "estimated",
      basis: "ISSCC 2027 CFP",
      source: "https://submissions.mirasmart.com/ISSCC2027/PDF/ISSCC2027CFP.pdf",
      url: "https://www.isscc.org/"
    },

    // ========================================
    // CICC - Solid-State Circuits
    // ========================================

    {
      series: "CICC",
      name: "CICC 2027",
      event: "Author notification",
      deadline: "2027-01-12",
      status: "confirmed",
      url: "https://www.ieee-cicc.org/2027-call-for-papers/"
    },
    {
      series: "CICC",
      name: "CICC 2028",
      event: "Full paper submission",
      deadline: "2027-11-16T23:59:00-08:00",
      zone: "PST",
      status: "estimated",
      basis: "CICC 2027 CFP",
      source: "https://www.ieee-cicc.org/2027-call-for-papers/",
      url: "https://www.ieee-cicc.org/",
      note: "Based on the original submission deadline."
    },

    // ========================================
    // ESSERC - Solid-State Circuits
    // ========================================

    {
      series: "ESSERC",
      name: "ESSERC 2027",
      event: "Full paper submission",
      deadline: "2027-04-02",
      status: "estimated",
      basis: "ESSERC 2027 conference listings",
      source: "https://conferenceradar.gitlab.io/conference/esserc/",
      url: "https://www.esserc.org/",
      note: "Reported date; official CFP verification pending."
    },

    // ========================================
    // A-SSCC - Solid-State Circuits
    // ========================================

    {
      series: "A-SSCC",
      name: "A-SSCC 2027",
      event: "Full paper submission",
      deadline: "2027-06-03",
      status: "estimated",
      basis: "A-SSCC 2026 deadline records",
      source: "https://www.aconf.org/conf_226207.html",
      url: "https://sscs.ieee.org/conferences/",
      note: "Previous-edition date from a secondary source."
    },

    // ========================================
    // IEDM - Semiconductor Devices
    // ========================================

    {
      series: "IEDM",
      name: "IEDM 2027",
      event: "Full paper submission",
      deadline: "2027-07-19T23:59:00-07:00",
      zone: "PDT",
      status: "estimated",
      basis: "IEDM 2026 submission details",
      source: "https://ieee-iedm.org/submission-details/",
      url: "https://ieee-iedm.org/",
      note: "Based on the extended 2026 deadline. Plan earlier."
    }

  ];

  // Preserve existing records with the same name and event.
  for (const item of additionalDeadlines) {
    const exists = CONFERENCE_DEADLINES.some(record =>
      record.name === item.name &&
      record.event === item.event
    );

    if (!exists) {
      CONFERENCE_DEADLINES.push(item);
    }
  }
}

// END EXTRA DEADLINES
