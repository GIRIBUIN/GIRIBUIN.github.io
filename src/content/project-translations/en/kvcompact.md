## What if reading a smaller cache expands it again?

A language model reads cached keys and values (KV) from earlier tokens to generate the next one. Even with 4-bit storage, reconstructing the full cache into a higher-precision buffer at every step could consume much of the expected memory and bandwidth savings.

My first step would be to trace when and how much the baseline actually reconstructs. Then I’d compare two ways of reading identical compressed bytes.

## Fix the storage format and vary how much is read

Drawing on [KIVI](https://proceedings.mlr.press/v235/liu24bz.html), the design uses different quantization axes for keys and values. Full historical blocks stay packed at 4 bits while recent tokens remain in BF16. A tiled implementation would unpack only the portion needed for the current attention calculation.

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

| Comparison | Question |
| --- | --- |
| Original BF16 vs. full reconstruction from 4 bits | How much does quantization change output quality? |
| Full vs. tiled reconstruction of the same 4-bit data | Do peak memory and latency per token drop after accounting for unpacking and metadata reads? |

The first comparison gives me a reference for distinguishing quantization error from a problem in the tiled implementation. I’d also measure prompt processing separately from single-token generation.

## The weights may already exceed the available memory

I chose Qwen2.5-7B-Instruct for its clear grouped-query attention structure and to hold the model and weights constant. My planning estimate for the BF16 weights alone is about 14.2 GiB. Even a smaller cache is unlikely to make the full weights fit on my 12 GB RTX 4070. This is a capacity estimate. I haven’t measured a model load.

## Criteria set before implementation

I’d first establish what can run locally. Offloading weights to the CPU changes transfer costs. If the original setup won’t fit, I’d run all comparisons on the same larger GPU. The project is still at the experiment design stage, with kernel implementation and GPU measurements pending.
