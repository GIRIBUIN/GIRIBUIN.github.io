## Compressing older tokens and keeping recent ones in BF16

A language model reuses the keys and values of earlier tokens to calculate the next token. Longer contexts increase the amount of data to read.

The design seals full blocks in a 4-bit format and keeps recent tokens in BF16. It draws on [KIVI](https://proceedings.mlr.press/v235/liu24bz.html) for the choice of quantization axes. The attention kernel would reconstruct small tiles as it consumes them.

```mermaid
flowchart TB
  accTitle: Planned KVCompact model, cache, and decode integration
  accDescr: A static batch validates inputs and memory budgets before using a Transformers model and attention adapter. BF16 prefill builds a packed cache, and decode consumes its tiles directly.
  I["Static batch + input/budget checks"] --> M["Transformers Qwen2 model"]
  M --> A["Attention adapter"]
  A --> P["Existing BF16 prefill"]
  P --> C["Immutable 4-bit blocks + BF16 residual"]
  A --> D["Packed decode attention"]
  C --> D
  D --> O["Generation + memory/latency records"]
```

## Separating compression error from read cost

| Comparison | Question |
| --- | --- |
| BF16 reference vs. full reconstruction | How much does compression affect output quality? |
| Full vs. partial reconstruction of the same 4-bit data | Do peak memory and per-token latency fall once unpacking costs are included? |

I plan to measure prompt processing and token generation separately. If the baseline model cannot fit on a 12 GB GPU, a run with CPU offloading would need a separate comparison. Kernel implementation and GPU measurements are still pending.
