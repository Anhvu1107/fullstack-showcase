export const flows = [
  async (page, click, see) => {
    await click("Best available");
    await click("Reserve seats");
    await see("Reservation confirmed for 19:30");
    page.once("dialog", (d) => d.accept());
    await click("Cancel booking");
    await see("64 open seats");
  },
  async (page, click, see) => {
    await page.getByLabel("Departure time").fill("23:59");
    await see("(+1d)");
    await click("Optimize route");
    await see("km saved");
    await click("Save run");
    await see("Run #1");
    await click("Load run");
  },
  async (page, click, see) => {
    await click("Auto-match");
    await see("5 / 7");
    await click("Import CSV");
    await see("1 new payments");
    await click("Add payments");
    await page.locator("tbody b").filter({ hasText: "BNK-908" }).waitFor();
    await click("Invoices");
    await see("Aster Design");
  },
  async (page, click, see) => {
    await click("Acknowledge");
    await see("Acknowledged");
    await click("Add sample");
    await click("Add sample");
    await see("Recovered");
    await click("Run scenario");
    await see("15 min to recovery");
  },
  async (page, click, see) => {
    await see("Coverage gaps");
    await click("Fill gaps");
    await see("All shifts covered");
    await page.getByLabel("An Tran Mon").selectOption("Off");
    await page.waitForFunction(
      () => document.querySelector("main select").value === "Off",
    );
    await see("Early coverage");
  },
  async (page, click, see) => {
    await see("retained");
    await page.getByRole("switch").click();
    await click("Publish changes");
    await see("Restore smart-search");
    await click("Restore smart-search · 35%");
    await see("Restore smart-search · Off");
  },
  async (page, click, see) => {
    await click("Hold ES-18");
    await see("Quarantined ES-18");
    await click("Release ES-18");
    await click("Issue stock");
    await see("Issued 18");
    await click("Receive");
    await page.getByLabel("Lot code").fill("ES-25");
    await click("Receive stock");
    await see("Received 1");
  },
  async (page, click, see) => {
    await page.getByLabel("Text HEX").waitFor();
    await click("Fix contrast");
    await see("Pass");
    await click("Save pair");
    await see("5 / 30");
    await click("Swap colors");
  },
  async (page, click, see) => {
    await click("Round 2");
    await see("41 active");
    await see("Exhausted +1");
    await click("Move Creative coding up");
    await click("Submit ballot");
    await see("Ballot counted");
    await see("43");
  },
  async (page, click, see) => {
    await page.getByLabel("Duration in days").fill("8");
    await see("Projected finish · Day 19");
    await click("Save task");
    await see("19 days");
    await click("Add task");
    await page.getByLabel("Task name").fill("Retrospective");
    await click("Save task");
    await page.getByRole("button", { name: /Retrospective/ }).waitFor();
  },
];
