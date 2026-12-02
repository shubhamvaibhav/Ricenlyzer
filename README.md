# Ricenlyzer

Rice crop image screening website built with Next.js 14 App Router, TypeScript, Tailwind CSS, and ONNX Runtime Node. It accepts JPG/PNG/WebP images up to 4 MB and runs inference on the server when a trained `model/best.onnx` file is installed.

## Local development

1. Install Node.js 20 or newer.
2. Run `npm install` then `npm run dev`.
3. Open `http://localhost:3000`.

Without `model/best.onnx`, the API returns a random demo class from the supported list. The UI labels every such result as a demo and states that the uploaded photo was not analyzed; never use demo output for crop decisions. Install trained model weights to switch automatically to image-based inference. The repository does not ship fabricated model weights. The knowledge entries in `lib/knowledge.ts` link to class-matched IRRI Rice Knowledge Bank / Rice Doctor fact sheets when available; classes without a direct match use conservative scouting advice and link to the broader IRRI resource. Review all advice for the target region before public launch.

## Dataset and training

Install Python dependencies with `pip install -r scripts/requirements.txt`, then run `python scripts/prepare_dataset.py`. This downloads only the stratified `train`, `validation`, and `test` splits, checks exact label names, and exports to `data/rice/{train,validation,test}/<class name>/` while preserving the split. The training script checks that all 21 class folders are present, uses ImageNet EfficientNet-B0, class-weighted loss, strong augmentations, validation macro-F1 early stopping, and exports `model/best.onnx`.

The preparation script maps the source labels to the exact configured class names and fails on any unrecognized label instead of guessing. It also writes a manifest. Do not use an augmented external dataset in validation or test.

## API

`POST /api/analyze` accepts multipart form data with an `image` field. It validates MIME type and size, decodes/resizes via Sharp, normalizes RGB pixels with ImageNet mean/std, and uses ONNX Runtime CPU inference. Response includes `className`, `confidence`, `description`, `management`, and field-assessment status. Confidence is model probability, not disease severity; severity cannot be inferred from image-level classification alone.

## Deployment

Deploy the Next.js app to a Node.js host that supports the ONNX Runtime native package and include `model/best.onnx` as a deployment artifact. Vercel serverless bundle limits may make a model binary unsuitable; deploy inference separately on Railway/Render or another persistent Node service if necessary. Limit request sizes, monitor inference latency, and review privacy/storage requirements before enabling image persistence (currently images are not stored).
