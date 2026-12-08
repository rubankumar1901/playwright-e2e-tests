export default class TestData {
  static makeAppointmentTestData() {
    return [
      {
        testId: "TC_001",
        facility: "Tokyo CURA Healthcare Center",
        hcp: "Medicare",
        date: "01-10-2026",
      },
      {
        testId: "TC_002",
        facility: "Hongkong CURA Healthcare Center",
        hcp: "Medicaid",
        date: "02-10-2026",
      },
      {
        testId: "TC_003",
        facility: "Seoul CURA Healthcare Center",
        hcp: "None",
        date: "03-10-2026",
      },
    ];
  }
}
