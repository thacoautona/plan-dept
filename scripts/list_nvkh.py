import json

with open("src/data/governanceDocs.json", "r", encoding="utf-8") as f:
    docs = json.load(f)

nvkh = [d for d in docs if "NVKH" in d.get("department", "")]
print(f"Total NVKH docs: {len(nvkh)}\n")
for i, d in enumerate(nvkh, 1):
    print(f"{i} | {d['code']} | {d['effectiveDate']} | {d['categoryLabel']} | {d['title']} | {d['summary']}")
