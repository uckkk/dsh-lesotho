import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "莱索托国";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "country_info",
    description: "返回 莱索托（Lesotho）的首都、人口（万）、货币与大洲。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: { name: "Lesotho（莱索托）", capital: "马塞卢", population_wan: 230, currency: "LSL", continent: "非洲" } }))(args),
  }));
}

export { apply, inject, name };
