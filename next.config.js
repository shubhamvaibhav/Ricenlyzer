/** @type {import('next').NextConfig} */
module.exports = {
  poweredByHeader: false,
  experimental: {
    serverComponentsExternalPackages: ['onnxruntime-node'],
  },
};
