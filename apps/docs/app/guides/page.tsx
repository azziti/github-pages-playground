export default function GuidesPage() {
  return (
    <div>
      <h1>Guides</h1>

      <h2>Overview</h2>
      <p>
        Lumio is a lightweight task runner for defining and executing automated workflows.
        It lets you chain tasks, handle dependencies, and run steps in parallel or sequentially
        from a single configuration file.
      </p>
      <p>
        Lumio is designed to be embedded in any project regardless of language or framework.
        It has zero runtime dependencies and runs as a standalone CLI or as a Node.js library.
      </p>

      <h2>Installation</h2>
      <p>Install Lumio via npm:</p>
      <pre><code>npm install @lumio/runner</code></pre>
      <p>Or install the CLI globally:</p>
      <pre><code>npm install -g lumio</code></pre>
      <p>Node.js 18 or later is required.</p>

      <h2>Usage</h2>

      <h3>Configuration file</h3>
      <p>
        Create a <code>lumio.config.ts</code> at the root of your project:
      </p>
      <pre><code>{`import { defineConfig } from "@lumio/runner";

export default defineConfig({
  tasks: {
    lint: {
      run: "eslint .",
    },
    test: {
      run: "jest --coverage",
      dependsOn: ["lint"],
    },
    build: {
      run: "tsc",
      dependsOn: ["test"],
    },
  },
});`}</code></pre>

      <h3>Running tasks</h3>
      <p>Run a single task:</p>
      <pre><code>lumio run build</code></pre>
      <p>Run all tasks in dependency order:</p>
      <pre><code>lumio run --all</code></pre>
      <p>Run tasks in parallel where dependencies allow:</p>
      <pre><code>lumio run --all --parallel</code></pre>

      <h3>Programmatic usage</h3>
      <p>Use Lumio directly in your Node.js scripts:</p>
      <pre><code>{`import { createRunner } from "@lumio/runner";
import config from "./lumio.config";

const runner = createRunner(config);
await runner.run("build");`}</code></pre>
    </div>
  );
}
