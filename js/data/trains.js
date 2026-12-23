// Timetables checked on 23 December 2026. All three trains run daily.
// Times: confirmtkt.com and etrain.info, plus railyatri.in for 12673. Platforms and coach order:
// etrain.info only, so the site must call them "usual".
// 12673 at Jolarpettai: sources give 01:03, 01:10 and 01:13. We use the earliest, so a warning is never late.
//
// arr / dep: Indian time, null where the train starts or ends. day: 1 is the day the train starts.
// platform: null means etrain.info doesn't list it. coaches: in order, starting from the engine.
window.Platform = window.Platform || {};

Platform.trains = {
  '12676': {
    number: '12676',
    name: 'Kovai Express',
    stops: [
      { code: 'CBE', arr: null, dep: '15:15', day: 1, km: 0, platform: '2' },
      { code: 'TUP', arr: '15:55', dep: '16:00', day: 1, km: 51, platform: '2' },
      { code: 'ED', arr: '16:40', dep: '16:45', day: 1, km: 101, platform: '1' },
      { code: 'SA', arr: '17:37', dep: '17:40', day: 1, km: 164, platform: '4' },
      { code: 'MAP', arr: '18:29', dep: '18:30', day: 1, km: 229, platform: '2' },
      { code: 'JTJ', arr: '19:23', dep: '19:25', day: 1, km: 284, platform: '5' },
      { code: 'AB', arr: '19:50', dep: '19:52', day: 1, km: 315, platform: '2' },
      { code: 'KPD', arr: '20:30', dep: '20:32', day: 1, km: 367, platform: '2' },
      { code: 'WJR', arr: '20:50', dep: '20:52', day: 1, km: 392, platform: '2' },
      { code: 'AJJ', arr: '21:23', dep: '21:25', day: 1, km: 428, platform: '2' },
      { code: 'TRL', arr: '21:48', dep: '21:50', day: 1, km: 455, platform: null },
      { code: 'PER', arr: '22:08', dep: '22:10', day: 1, km: 491, platform: '1' },
      { code: 'MAS', arr: '22:45', dep: null, day: 1, km: 497, platform: '3' },
    ],
    coaches: [
      'ENG', 'PWR', 'GN', 'GN', 'C1', 'C2', 'D1', 'D2', 'D3', 'D4', 'D5', 'PC',
      'D6', 'D7', 'D8', 'D9', 'D10', 'D11', 'D12', 'D13', 'GN', 'GN', 'GRD',
    ],
  },
  '12674': {
    number: '12674',
    name: 'Cheran Express',
    stops: [
      { code: 'CBE', arr: null, dep: '22:50', day: 1, km: 0, platform: '2' },
      { code: 'TUP', arr: '23:33', dep: '23:35', day: 1, km: 51, platform: '2' },
      { code: 'ED', arr: '00:25', dep: '00:30', day: 2, km: 101, platform: '1' },
      { code: 'SA', arr: '01:22', dep: '01:25', day: 2, km: 164, platform: '4' },
      { code: 'JTJ', arr: '03:23', dep: '03:25', day: 2, km: 284, platform: '1' },
      { code: 'KPD', arr: '04:23', dep: '04:25', day: 2, km: 367, platform: '2' },
      { code: 'AJJ', arr: '05:13', dep: '05:15', day: 2, km: 428, platform: '2' },
      { code: 'PER', arr: '06:08', dep: '06:10', day: 2, km: 491, platform: '1' },
      { code: 'MAS', arr: '07:00', dep: null, day: 2, km: 497, platform: '10' },
    ],
    coaches: [
      'ENG', 'PWR', 'H1', 'A1', 'B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'S1', 'S2',
      'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'GN', 'GN', 'GN', 'GRD',
    ],
  },
  '12673': {
    number: '12673',
    name: 'Cheran Express',
    stops: [
      { code: 'MAS', arr: null, dep: '22:00', day: 1, km: 0, platform: '10' },
      { code: 'AJJ', arr: '22:53', dep: '22:55', day: 1, km: 69, platform: '1' },
      { code: 'KPD', arr: '23:43', dep: '23:45', day: 1, km: 130, platform: null },
      { code: 'JTJ', arr: '01:03', dep: '01:05', day: 2, km: 214, platform: '1' },
      { code: 'SA', arr: '02:42', dep: '02:45', day: 2, km: 334, platform: '4' },
      { code: 'ED', arr: '03:45', dep: '03:50', day: 2, km: 396, platform: '3' },
      { code: 'TUP', arr: '04:33', dep: '04:35', day: 2, km: 446, platform: '1' },
      { code: 'CBF', arr: '05:29', dep: '05:30', day: 2, km: 494, platform: '1' },
      { code: 'CBE', arr: '06:00', dep: null, day: 2, km: 497, platform: '3' },
    ],
    coaches: [
      'ENG', 'GRD', 'GN', 'GN', 'GN', 'S9', 'S8', 'S7', 'S6', 'S5', 'S4', 'S3',
      'S2', 'S1', 'B6', 'B5', 'B4', 'B3', 'B2', 'B1', 'A1', 'H1', 'PWR',
    ],
  },
};
