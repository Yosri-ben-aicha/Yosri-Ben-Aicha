import type { DiffLine } from "./types";

/**
 * Code showcase on the home page.
 *
 * ILLUSTRATIVE ONLY — written for the portfolio to show the hardening pattern
 * used on MCP tools. No client code, endpoints, field names, tokens or data.
 */
export const toolDiff: DiffLine[] = [
  { kind: "file", text: "hris/tools.py" },
  { kind: "hunk", text: "@@ -1,11 +1,28 @@" },
  { kind: "add", text: "import re" },
  { kind: "add", text: "" },
  { kind: "ctx", text: "from mcp.server.fastmcp import FastMCP" },
  { kind: "add", text: "from mcp.server.fastmcp.exceptions import ToolError" },
  { kind: "ctx", text: "" },
  { kind: "ctx", text: "from .http import client" },
  { kind: "add", text: "from .privacy import redact" },
  { kind: "ctx", text: "" },
  { kind: "ctx", text: 'mcp = FastMCP("hris")' },
  { kind: "ctx", text: "" },
  {
    kind: "add",
    text: 'ALLOWED_PATHS = {"absences", "leave-balances", "payroll-calendar"}',
  },
  {
    kind: "add",
    text: 'SENSITIVE_KEYS = {"iban", "ssn", "gross_salary", "home_address"}',
  },
  { kind: "add", text: 'EMPLOYEE_ID = re.compile(r"[A-Z0-9]{4,12}")' },
  { kind: "add", text: 'PERIOD = re.compile(r"\\d{4}-(0[1-9]|1[0-2])")' },
  { kind: "add", text: "" },
  { kind: "ctx", text: "" },
  { kind: "ctx", text: "@mcp.tool()" },
  { kind: "del", text: "def hris_get(path: str, params: dict) -> dict:" },
  { kind: "del", text: '    """Call any HRIS endpoint."""' },
  { kind: "del", text: '    return client.get(f"/{path}", params=params).json()' },
  {
    kind: "add",
    text: "def hris_get(path: str, employee_id: str, period: str) -> dict:",
  },
  {
    kind: "add",
    text: '    """Read-only access to an allow-listed set of HRIS endpoints."""',
  },
  { kind: "add", text: "    if path not in ALLOWED_PATHS:" },
  { kind: "add", text: '        raise ToolError(f"path not allowed: {path!r}")' },
  { kind: "add", text: "    if not EMPLOYEE_ID.fullmatch(employee_id):" },
  {
    kind: "add",
    text: '        raise ToolError("employee_id has an unexpected format")',
  },
  { kind: "add", text: "    if not PERIOD.fullmatch(period):" },
  { kind: "add", text: '        raise ToolError("period must be YYYY-MM")' },
  { kind: "add", text: '    params = {"employee": employee_id, "period": period}' },
  { kind: "add", text: '    data = client.get(f"/{path}", params=params).json()' },
  { kind: "add", text: "    return redact(data, SENSITIVE_KEYS)" },
];

export const testDiff: DiffLine[] = [
  { kind: "file", text: "tests/test_tools.py" },
  { kind: "hunk", text: "@@ -0,0 +1,14 @@" },
  { kind: "add", text: "import pytest" },
  { kind: "add", text: "from mcp.server.fastmcp.exceptions import ToolError" },
  { kind: "add", text: "" },
  { kind: "add", text: "from hris.tools import hris_get" },
  { kind: "add", text: "" },
  { kind: "add", text: "" },
  { kind: "add", text: "def test_rejects_paths_outside_the_allow_list():" },
  { kind: "add", text: "    with pytest.raises(ToolError):" },
  { kind: "add", text: '        hris_get("employees/export", "A1B2C3", "2026-05")' },
  { kind: "add", text: "" },
  { kind: "add", text: "" },
  { kind: "add", text: "def test_strips_sensitive_fields(fake_client):" },
  { kind: "add", text: '    fake_client.returns({"days": 2, "iban": "XXXX"})' },
  {
    kind: "add",
    text: '    assert hris_get("absences", "A1B2C3", "2026-05") == {"days": 2}',
  },
];
