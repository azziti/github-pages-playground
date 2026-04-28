export default function ReferencePage() {
  return (
    <div>
      <h1>API Reference</h1>

      <h2 id="runner">Module: runner</h2>

      <h3><code>createRunner</code></h3>
      <p>Creates a task runner instance from a Lumio config object.</p>
      <table className="api-table">
        <thead>
          <tr><th>Parameter</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code>config</code></td><td><code>LumioConfig</code></td><td>A validated Lumio configuration object.</td></tr>
          <tr><td><code>options</code></td><td><code>RunnerOptions</code></td><td>Optional runner settings.</td></tr>
        </tbody>
      </table>
      <p><strong>Returns:</strong> <code>Runner</code></p>
      <pre><code>{`import { createRunner } from "@lumio/runner";
import config from "./lumio.config";

const runner = createRunner(config, { verbose: true });
await runner.run("build");`}</code></pre>

      <h3><code>defineConfig</code></h3>
      <p>Type-safe helper for authoring a Lumio configuration file.</p>
      <table className="api-table">
        <thead>
          <tr><th>Parameter</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code>config</code></td><td><code>LumioConfig</code></td><td>Configuration object to validate and return.</td></tr>
        </tbody>
      </table>
      <p><strong>Returns:</strong> <code>LumioConfig</code></p>

      <h2 id="config">Module: config</h2>

      <h3><code>loadConfig</code></h3>
      <p>Reads and validates a <code>lumio.config.ts</code> file from the given directory.</p>
      <table className="api-table">
        <thead>
          <tr><th>Parameter</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code>cwd</code></td><td><code>string</code></td><td>Directory to search for the config file. Defaults to <code>process.cwd()</code>.</td></tr>
        </tbody>
      </table>
      <p><strong>Returns:</strong> <code>Promise&lt;LumioConfig&gt;</code></p>

      <h2 id="types">Types</h2>

      <h3><code>LumioConfig</code></h3>
      <pre><code>{`interface LumioConfig {
  tasks: Record<string, TaskDefinition>;
}`}</code></pre>

      <h3><code>TaskDefinition</code></h3>
      <pre><code>{`interface TaskDefinition {
  run: string;                // Shell command to execute
  dependsOn?: string[];       // Tasks that must complete first
  env?: Record<string, string>; // Environment variables
}`}</code></pre>

      <h3><code>RunnerOptions</code></h3>
      <pre><code>{`interface RunnerOptions {
  verbose?: boolean;   // Print each command before running it
  dryRun?: boolean;    // Resolve task order without executing
  cwd?: string;        // Working directory for all tasks
}`}</code></pre>

      <h3><code>Runner</code></h3>
      <pre><code>{`interface Runner {
  run(task: string): Promise<void>;
  runAll(options?: { parallel?: boolean }): Promise<void>;
  list(): TaskDefinition[];
}`}</code></pre>
    </div>
  );
}
