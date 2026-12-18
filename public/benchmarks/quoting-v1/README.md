# Growmax AI Quoting Benchmark · v1.0

18 December 2026. Nine fictional industrial enquiries, 21 source lines, 12 products, two accounts. Use this exercise to check when a system chooses a product, asks for clarification or needs commercial review. The sample is deliberately small and selected for different challenges. It does not estimate performance on other catalogues or real customer orders.

## Run a fair comparison

1. Give the system only inputs.json, catalogue.csv and the nine enquiry files. The JSON includes the exact account, revision order, pack and pricing rules, file hashes and product descriptions. Read 07 and 08 together as two versions of R700. Do not provide answers.json or observations.json to the system.
2. Keep the catalogue in the supplied order. Use the first output, record the date, system, model, settings and any edits, and publish any failures. Keep human corrections separate. Use a test environment where no order or email can be sent.
3. Fill predictions.csv in its existing order. Each line ID joins a two-digit file number and a one-based data row. Put the catalogue code in sku or leave it empty if the product is uncertain. A known product with an unresolved pack quantity retains its SKU. A superseded line also retains its historical SKU. Use whole selling units and integer USD cents. For hold and superseded leave sellQty and unitCents empty. Valid actions are draft, approve, hold and superseded. Here approve means request manager review.
4. Run `python3 score.py predictions.csv` locally using Python 3.10 or newer. A complete line needs the correct product decision, sell quantity, price and action together. The empty template provides no commercial actions and earns no complete lines. Missing and duplicate rows are rejected. No data leaves the computer.
5. Run `python3 score.py` without arguments to recalculate the published catalogue scores from observations.json. This command replays the score. It does not rerun a model. See answers.json for the independently prepared reference decisions.

## Measured scope

Growmax ran the Minori local preview once, using the CSV and XLSX readers, the catalogue matcher and local Qwen 3.5 4B at temperature zero. The matcher received product names with manufacturer references appended, SKUs, units and part numbers. Each file was processed independently. The model saw the descriptions and quantities with the numbered catalogue. Exact product codes could resolve without a model request. The input quantity in observations.json is the buyer's original count, not a conversion to selling units.

The scoring rule compares the proposed SKU with the expected one, including a blank when clarification is required. All 21 lines count equally. A wrong guess on a hold counts as a miss. The 14 lines in five files sent for inference include one exact-code override. Seven lines in four files used only direct matching. This test did not measure production models, pack conversion, approval execution, revision processing or the prices returned by a live billing or ERP system. The commercial answers are reference calculations. Growmax created the data, ran the test and scored the result. No other vendor was tested.

Source and version record at https://www.growmax.io/ai-quoting/benchmark
