import { describe, expect, it, vi } from "vitest";
import { getLocalFixtureMessage } from "./email-index.js";

const query = vi.hoisted(() => vi.fn());
vi.mock("./db.js", () => ({ dbPool: { query } }));

describe("local inbox fixtures", () => {
  const message = { accountId: "account", emailId: "notice", mailbox: "INBOX" };

  it("returns the preview without exposing the original message or metadata", async () => {
    query.mockResolvedValueOnce({ rows: [{
      email_id: message.emailId,
      email_account_id: message.accountId,
      mailbox: message.mailbox,
      to_emails: "recipient@example.test",
      metadata: { fixture: true, fixtureBody: {
        originalText: "private transport headers",
        text: "Hello",
        html: "<p>Hello</p>",
      } },
    }] });

    const detail = await getLocalFixtureMessage("owner", message);
    expect(query).toHaveBeenCalledWith(expect.stringContaining("metadata ? 'fixtureBody'"),
      ["owner", "account", "notice", "INBOX"]);
    expect(detail).toMatchObject({
      id: "notice", to: "recipient@example.test", bodyText: "Hello", bodyHtml: "<p>Hello</p>",
    });
    expect(JSON.stringify(detail)).not.toContain("private transport headers");
  });

  it("leaves provider lookup available when there is no stored preview", async () => {
    query.mockResolvedValueOnce({ rows: [] });
    await expect(getLocalFixtureMessage("owner", message)).resolves.toBeNull();
  });
});
