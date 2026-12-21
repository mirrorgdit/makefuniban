# Fastest Bulk IBAN Checksum Validator in Node

Pure Node.js IBAN validator for the make.fun bounty of the same name.

Reads one candidate IBAN per line (stdin, or `/input/<id>.in` files when present),
strips spaces, uppercases, and writes `<CC> VALID` / `<CC> INVALID`
(`XX INVALID` when fewer than two leading ASCII letters) per line.
Validity: length 15–34, format `^[A-Z]{2}\d{2}[A-Z0-9]+$`, ISO 13616 mod-97 == 1.

Run: `node main.mjs < sample.txt`
