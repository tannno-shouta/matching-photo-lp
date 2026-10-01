import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // 親ディレクトリ (~/) にも package-lock.json があるため、Turbopack がそちらを
  // ワークスペースルートと誤検出する。その状態だと globals.css の変更が HMR に乗らず、
  // dev サーバーが古い CSS を配信し続ける（2026-10-01 に実際に踏んだ）。
  // プロジェクト自身をルートに固定して、ファイル監視をこの階層に閉じる。
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
