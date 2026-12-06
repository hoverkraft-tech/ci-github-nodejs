const fs = require("node:fs");

class LintExecution {
  constructor(exec, core) {
    this.exec = exec;
    this.core = core;
  }

  async run(invocations) {
    let failed = false;
    for (const invocation of invocations) {
      this.core.startGroup(`Lint: ${invocation.name}`);
      try {
        failed = (await this.execute(invocation)) !== 0 || failed;
      } catch (error) {
        this.core.error(error);
        failed = true;
      } finally {
        this.core.endGroup();
      }
    }
    return failed ? 1 : 0;
  }

  async execute(invocation) {
    fs.mkdirSync(invocation.directory, { recursive: true });
    const output = invocation.stdoutFile
      ? fs.openSync(invocation.stdoutFile, "w")
      : undefined;
    const record = (data) => fs.writeSync(output, data);
    try {
      return await this.exec.exec(invocation.command, invocation.args, {
        cwd: invocation.cwd,
        env: { ...process.env, CI_REPORTS_DIR: invocation.directory },
        ignoreReturnCode: true,
        ...(output === undefined
          ? {}
          : { listeners: { stdout: record, stderr: record } }),
      });
    } finally {
      if (output !== undefined) fs.closeSync(output);
    }
  }
}

module.exports = { LintExecution };
