import { test, expect } from "@playwright/test";

test("Handling Dropdowns list in Playwright", async ({ page }) => {
  await page.goto("https://www.facebook.com/");
  await page.getByRole("link", { name: "Create new account" }).click();
  const monthDropdown = page.getByRole("combobox", {
    name: "Select month",
  });

  await monthDropdown.click();

  const monthList = page.locator(
    `[id="${await monthDropdown.getAttribute("aria-controls")}"]`,
  );

  const options = monthList.getByRole("option");

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  // Validate option count
  await expect(options).toHaveCount(12);

  // Validate all options are visible
  for (const month of months) {
    await expect(
      monthList.getByRole("option", { name: month, exact: true }),
    ).toBeVisible();
  }

  // Select October after validation
  await monthList
    .getByRole("option", {
      name: "October",
      exact: true,
    })
    .click();

  // Verify selected month
  await expect(monthDropdown).toContainText("October");
});
