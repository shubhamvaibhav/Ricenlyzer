import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { InferenceSession, Tensor } from 'onnxruntime-node';
import { advice, classes } from './knowledge';

let sessionPromise: Promise<InferenceSession> | null = null;
const modelPath = path.join(process.cwd(), 'model', 'best.onnx');
const preprocessingPath = path.join(process.cwd(), 'model', 'preprocessing.json');
type Preprocessing = { size: number; mean: number[]; std: number[]; temperature?: number };

function getPreprocessing(): Preprocessing {
  const config = JSON.parse(fs.readFileSync(preprocessingPath, 'utf8')) as Preprocessing;
  if (config.size !== 224 || config.mean.length !== 3 || config.std.length !== 3 || config.std.some((value) => value <= 0)) {
    throw new Error('The model preprocessing configuration is invalid.');
  }
  return config;
}

export function isModelAvailable() {
  return fs.existsSync(modelPath);
}

async function getSession() {
  if (!isModelAvailable()) {
    throw new Error('The trained model is not installed yet. Add model/best.onnx after training to enable analysis.');
  }
  if (!sessionPromise) {
    sessionPromise = InferenceSession.create(modelPath, { executionProviders: ['cpu'] });
  }
  return sessionPromise;
}

async function preprocess(input: Buffer) {
  const oriented = sharp(input, { limitInputPixels: 25_000_000 }).rotate();
  const metadata = await oriented.metadata();
  if (!metadata.width || !metadata.height) throw new Error('Image dimensions could not be read.');

  // Match torchvision Resize(256) + CenterCrop(224), preserving aspect ratio.
  const swapsAxes = [5, 6, 7, 8].includes(metadata.orientation ?? 0);
  const sourceWidth = swapsAxes ? metadata.height : metadata.width;
  const sourceHeight = swapsAxes ? metadata.width : metadata.height;
  const scale = 256 / Math.min(sourceWidth, sourceHeight);
  const width = Math.max(224, Math.round(sourceWidth * scale));
  const height = Math.max(224, Math.round(sourceHeight * scale));
  const left = Math.floor((width - 224) / 2);
  const top = Math.floor((height - 224) / 2);
  return sharp(input, { limitInputPixels: 25_000_000 })
    .rotate()
    .resize(width, height, { fit: 'fill', kernel: 'cubic' })
    .extract({ left, top, width: 224, height: 224 })
    .removeAlpha()
    .toColourspace('srgb')
    .raw()
    .toBuffer();
}

export async function analyzeImage(input: Buffer) {
  const config = getPreprocessing();
  let pixels: Buffer;
  try {
    pixels = await preprocess(input);
  } catch {
    throw new Error('This image could not be decoded. Try another JPG, PNG, or WebP.');
  }

  const mean = config.mean;
  const std = config.std;
  const planeSize = 224 * 224;
  const chw = new Float32Array(3 * planeSize);
  for (let i = 0; i < planeSize; i++) {
    for (let channel = 0; channel < 3; channel++) {
      chw[channel * planeSize + i] = (pixels[i * 3 + channel] / 255 - mean[channel]) / std[channel];
    }
  }

  const session = await getSession();
  const inputName = session.inputNames[0];
  const outputs = await session.run({ [inputName]: new Tensor('float32', chw, [1, 3, 224, 224]) });
  const logits = outputs[session.outputNames[0]]?.data;
  if (!(logits instanceof Float32Array) || logits.length !== classes.length) {
    throw new Error('The model output does not match the configured 21 classes.');
  }

  const temperature = config.temperature && config.temperature > 0 ? config.temperature : 1;
  const calibratedLogits = Array.from(logits, (value) => value / temperature);
  const maxLogit = Math.max(...calibratedLogits);
  const probabilities = calibratedLogits.map((value) => Math.exp(value - maxLogit));
  const total = probabilities.reduce((sum, value) => sum + value, 0);
  if (!Number.isFinite(total) || total <= 0) throw new Error('The model returned invalid scores.');

  const index = probabilities.indexOf(Math.max(...probabilities));
  const className = classes[index];
  const item = advice[className];
  return {
    className,
    confidence: probabilities[index] / total,
    description: item.description,
    management: item.management,
    condition: className === 'Healthy' ? 'No obvious stress found' : 'Requires field assessment',
    source: item.source,
    sourceLabel: item.sourceLabel,
  };
}
